import {AbsoluteFill, Audio, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig, Easing} from 'remotion';
import {ThreeCanvas} from '@remotion/three';
import {useMemo} from 'react';
import * as THREE from 'three';
import {BEATS, Beat, FPS} from './script';

const INK = '#111';

// Black "ink" outline: back-face hull, slightly scaled.
const Inked = ({children, geo, color, pos = [0, 0, 0], scale = 1.0}: any) => (
  <group position={pos} scale={scale}>
    <mesh geometry={geo}><meshToonMaterial color={color} /></mesh>
    <mesh geometry={geo} scale={1.06}><meshBasicMaterial color={INK} side={THREE.BackSide} /></mesh>
    {children}
  </group>
);

// Flat bean-head "card" character: a 2D canvas texture on a plane that always faces the camera.
const Character = ({pos, color, label, wobble}: {pos: [number, number, number]; color: string; label: string; wobble: number}) => {
  const tex = useMemo(() => {
    const c = document.createElement('canvas'); c.width = 256; c.height = 384;
    const g = c.getContext('2d')!;
    g.lineWidth = 10; g.strokeStyle = INK; g.fillStyle = color;
    g.beginPath(); g.ellipse(128, 130, 90, 110, 0, 0, Math.PI * 2); g.fill(); g.stroke(); // bean head
    g.fillStyle = '#fff';
    [95, 160].forEach((x) => { g.beginPath(); g.arc(x, 120, 22, 0, Math.PI * 2); g.fill(); g.stroke(); });
    g.fillStyle = INK; [100, 165].forEach((x) => { g.beginPath(); g.arc(x, 124, 8, 0, Math.PI * 2); g.fill(); });
    g.fillStyle = color; g.fillRect(70, 245, 116, 110); g.strokeRect(70, 245, 116, 110); // body
    g.fillStyle = INK; g.font = 'bold 28px sans-serif'; g.textAlign = 'center'; g.fillText(label, 128, 310);
    const t = new THREE.CanvasTexture(c); return t;
  }, [color, label]);
  return (
    <sprite position={pos} scale={[2, 3, 1]} rotation={[0, 0, Math.sin(wobble) * 0.06] as any}>
      <spriteMaterial map={tex} transparent />
    </sprite>
  );
};

const Props = ({beat, local}: {beat: Beat; local: number}) => {
  const box = useMemo(() => new THREE.BoxGeometry(1, 1, 1), []);
  const sph = useMemo(() => new THREE.SphereGeometry(0.5, 24, 24), []);
  const cyl = useMemo(() => new THREE.CylinderGeometry(0.5, 0.5, 1, 24), []);
  switch (beat.prop) {
    case 'town':
      return <>{[-4, -1.5, 2, 5].map((x, i) => (
        <Inked key={i} geo={box} color={['#ff6f91', '#ffd166', '#06d6a0', '#4cc9f0'][i]} pos={[x, 1 + (i % 2), -3 - i]} scale={[2, 2 + (i % 2) * 2, 2] as any} />))}
        <Character pos={[0, 1.4, 0]} color="#ffe0bd" label="PERCY" wobble={local * 6} /></>;
    case 'magnetron':
      return <><Inked geo={cyl} color="#8d99ae" pos={[2, 1, 0]} scale={[1.4, 1.2, 1.4] as any} />
        <Character pos={[-1, 1.4, 0]} color="#ffe0bd" label="PERCY" wobble={local * 5} /></>;
    case 'pocket':
      return <><Character pos={[0, 1.4, 0]} color="#ffe0bd" label="PERCY" wobble={local * 8} />
        <Inked geo={box} color="#7b4a2b" pos={[0.4, 0.5 + Math.sin(local * 10) * 0.05, 0.6]} scale={[0.6, 0.25, 0.1] as any} /></>;
    case 'popcorn':
      return <>{Array.from({length: 24}).map((_, i) => {
        const p = (local * 1.4 + i * 0.37) % 1; const a = i * 2.4;
        return <Inked key={i} geo={sph} color="#fff3b0" pos={[Math.cos(a) * 2.5 * p, 0.5 + 4 * p * (1 - p) * 4, Math.sin(a) * 1.5]} scale={0.3 as any} />;
      })}<Character pos={[0, 1.4, -1]} color="#ffe0bd" label="PERCY" wobble={local * 6} /></>;
    case 'egg':
      return <><Inked geo={sph} color="#fffaf0" pos={[0, 1.5, 0]} scale={[0.8 * (1 + Math.max(0, local - 0.55) * 8), 1 * (1 + Math.max(0, local - 0.55) * 8), 0.8] as any} />
        <Character pos={[-2.2, 1.4, 0]} color="#c8b6ff" label="COWORKER" wobble={local * 12} /></>;
    case 'oven':
      return <><Inked geo={box} color="#e5e5e5" pos={[0, 2.6, 0]} scale={[2.6, 5.2, 2.2] as any} />
        <Character pos={[3, 1.4, 1]} color="#ffe0bd" label="PERCY" wobble={local * 4} /></>;
    case 'sandwich':
      return <><Character pos={[0, 1.4, 0]} color="#ffe0bd" label="PERCY" wobble={local * 6} />
        <Inked geo={box} color="#f4a261" pos={[1.2, 0.6, 0.8]} scale={[0.9, 0.3, 0.5] as any} /></>;
  }
};

const Scene = ({beat, local}: {beat: Beat; local: number}) => {
  const cam = beat.cam;
  const e = Easing.inOut(Easing.cubic)(Math.min(1, Math.max(0, local)));
  const p = [0, 1, 2].map((i) => cam[0][i] + (cam[1][i] - cam[0][i]) * e);
  return (
    <>
      <color attach="background" args={[beat.sky]} />
      <fog attach="fog" args={[beat.sky, 14, 40]} />
      <perspectiveCamera position={p as any} />
      <CameraRig pos={p as [number, number, number]} />
      <ambientLight intensity={1.1} /><directionalLight position={[5, 8, 5]} intensity={1.4} />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}><planeGeometry args={[80, 80]} /><meshToonMaterial color="#7bd389" /></mesh>
      <Props beat={beat} local={local} />
    </>
  );
};

import {useThree} from '@react-three/fiber';
const CameraRig = ({pos}: {pos: [number, number, number]}) => {
  const {camera} = useThree();
  camera.position.set(...pos); camera.lookAt(0, 1.4, 0);
  return null;
};

export const Video = () => {
  const frame = useCurrentFrame();
  const {width, height} = useVideoConfig();
  const t = frame / FPS;
  const beat = BEATS.slice().reverse().find((b) => t >= b.t) ?? BEATS[0];
  const local = (t - beat.t) / beat.d;
  const capOpacity = interpolate(local, [0, 0.08, 0.92, 1], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <AbsoluteFill style={{background: '#000'}}>
      <ThreeCanvas width={width} height={height} camera={{fov: 50, position: [0, 3, 12]}}>
        <Scene beat={beat} local={local} />
      </ThreeCanvas>
      <AbsoluteFill style={{justifyContent: 'flex-end', alignItems: 'center', padding: 70, paddingBottom: 220}}>
        <div style={{opacity: capOpacity, display: 'flex', flexDirection: 'column', gap: 24, alignItems: 'center'}}>
          <div style={{fontFamily: 'Arial Black, Arial, sans-serif', fontSize: 54, lineHeight: 1.15, textAlign: 'center',
            color: '#fff', WebkitTextStroke: '10px #111', paintOrder: 'stroke fill'}}>{beat.line}</div>
          <div dir="rtl" lang="ar" style={{fontFamily: '"Noto Sans Arabic", Arial, Tahoma, sans-serif', fontWeight: 800, fontSize: 56, lineHeight: 1.3, textAlign: 'center',
            color: '#ffe066', WebkitTextStroke: '10px #111', paintOrder: 'stroke fill'}}>{beat.ar}</div>
        </div>
      </AbsoluteFill>
      <Audio src={staticFile('music.wav')} volume={0.35} />
      <Audio src={staticFile('narration.mp3')} />
      {BEATS.filter((b) => b.sfx).map((b) => (
        <Sequence key={b.t} from={Math.round((b.t + 0.3) * FPS)}><Audio src={staticFile(`sfx-${b.sfx}.wav`)} /></Sequence>))}
    </AbsoluteFill>
  );
};
