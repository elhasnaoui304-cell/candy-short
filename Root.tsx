import {Composition} from 'remotion';
import {Video} from './Video';
import {FPS, TOTAL_SECONDS} from './script';
export const Root = () => (
  <Composition id="CandyShort" component={Video} durationInFrames={FPS * TOTAL_SECONDS}
    fps={FPS} width={1080} height={1920} />
);
