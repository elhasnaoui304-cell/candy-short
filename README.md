# The Candy Bar That Cooked (Remotion + three.js, 1080x1920, ~63s)

1. `npm install`
2. `npm run audio`   -> synthesizes public/music.wav and public/sfx-*.wav
3. Put your voice-over at `public/narration.mp3` (lines are in src/script.ts, one per beat; beats start at the `t` seconds)
4. `npm run dev` to preview, `npm run render` to export out/candy-short.mp4

Edit `src/script.ts` to change lines, timing, camera moves and sky colours.

Captions are bilingual: English (`line`) on top, Arabic (`ar`) below in yellow. Edit both in src/script.ts.
For the Arabic font to look right, add `@remotion/google-fonts` ("Noto Sans Arabic") or install the font locally; otherwise Arial/Tahoma is used.
