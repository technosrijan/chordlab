ChordLab Ear Trainer — offline web app (v2: real piano & guitar recordings)

To use it offline on iPhone, host this whole folder (including samples/) on any HTTPS static host, then:
  1. Open the link in Safari
  2. Share -> Add to Home Screen
  3. Launch it from the home screen once while online (it caches the app and all recordings, ~1.3 MB)
After that it runs with no connection.

Updating an already-hosted copy: replace all files (keep the samples/ folder structure) and push.
sw.js already has CACHE = 'chordlab-v3', so phones fetch the new version the next time they open it online.
For any later change, bump that to v4, v5 ...

Sound credits
  Piano  — Salamander Grand Piano (Yamaha C5) by Alexander Holm. CC BY 3.0 — https://creativecommons.org/licenses/by/3.0/
  Guitar — Acoustic nylon guitar from the FluidR3 GM soundfont (Frank Wen), as rendered by
           gleitz/midi-js-soundfonts. CC BY 3.0.
  Pad and Keys are synthesized in the browser (Web Audio API).
