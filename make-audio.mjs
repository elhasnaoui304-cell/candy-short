// Synthesizes march-style music + SFX as WAV files into /public. No dependencies.
import {writeFileSync, mkdirSync} from 'node:fs';
const SR = 22050;
const wav = (samples) => {
  const b = Buffer.alloc(44 + samples.length * 2);
  b.write('RIFF', 0); b.writeUInt32LE(36 + samples.length * 2, 4); b.write('WAVEfmt ', 8);
  b.writeUInt32LE(16, 16); b.writeUInt16LE(1, 20); b.writeUInt16LE(1, 22); b.writeUInt32LE(SR, 24);
  b.writeUInt32LE(SR * 2, 28); b.writeUInt16LE(2, 32); b.writeUInt16LE(16, 34); b.write('data', 36); b.writeUInt32LE(samples.length * 2, 40);
  samples.forEach((s, i) => b.writeInt16LE(Math.max(-1, Math.min(1, s)) * 32000, 44 + i * 2)); return b;
};
const gen = (sec, fn) => Array.from({length: Math.floor(sec * SR)}, (_, i) => fn(i / SR));
mkdirSync('public', {recursive: true});
// March: 120 bpm, oom-pah bass + brassy melody on a C-major riff
const notes = [261.6, 329.6, 392, 329.6, 293.7, 349.2, 392, 261.6];
writeFileSync('public/music.wav', wav(gen(64, (t) => {
  const beat = t * 2, b = beat % 1, n = notes[Math.floor(beat) % 8];
  const bass = Math.sin(2 * Math.PI * (Math.floor(beat) % 2 ? n * 0.75 : n / 2) * t) * Math.exp(-b * 6) * 0.5;
  const lead = Math.sign(Math.sin(2 * Math.PI * n * t)) * 0.12 * Math.exp(-b * 3);
  const snare = (Math.random() * 2 - 1) * Math.exp(-((t * 4) % 1) * 18) * 0.25;
  return bass + lead + snare;
})));
const sfx = {
  hum: gen(3, (t) => Math.sin(2 * Math.PI * 120 * t) * 0.3 * Math.min(1, t * 3)),
  splat: gen(0.6, (t) => (Math.random() * 2 - 1) * Math.exp(-t * 8) * 0.6),
  pop: gen(2.5, (t) => ((t * 8) % 1 < 0.02 ? (Math.random() * 2 - 1) : 0) * 0.7),
  boom: gen(1, (t) => Math.sin(2 * Math.PI * 70 * t * Math.exp(-t * 2)) * Math.exp(-t * 4) * 0.9),
  ding: gen(1.5, (t) => Math.sin(2 * Math.PI * 1568 * t) * Math.exp(-t * 3) * 0.6),
};
for (const [k, v] of Object.entries(sfx)) writeFileSync(`public/sfx-${k}.wav`, wav(v));
console.log('audio written to public/');
