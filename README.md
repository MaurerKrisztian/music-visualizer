# Canvasbeats: music visualizer for any genre

Demo: https://maurerkrisztian.github.io/music-visualizer/

A browser music visualizer for **any genre and for podcasts**: hard dance (hardstyle, rawstyle, hardcore, uptempo, frenchcore), EDM and techno, lo-fi and ambient, pop, rock, hip-hop, jazz, classical, and spoken word. Drop in a track, pick a look, and export a YouTube-ready video. Everything runs locally in the browser.

## Features

- **Sample tracks in eleven styles** to try it out (Audio tab): hardstyle, lo-fi, house, rock, metal, funk, synthwave, hip-hop, jazz, piano (no kick drum) and ambient. The hardstyle demo (150 BPM, with a build-up and drop) is original and free to use; the others are 70-second excerpts of Creative Commons tracks by Kevin MacLeod. Loading one fills in the artist and title and shows the credit, with a button that copies it for a video description (see [Music credits](#music-credits)).
- **Track analysis** (Web Worker): kick detection, BPM and beat grid, downbeats, build-ups and drops, plus an intensity curve. Music without a kick drum (piano, guitar, strings, vocals) is detected and the visuals pulse on its note onsets instead. Double-click the timeline to add or remove a drop by hand.
- **WebGL2 engine** with:
  - 24 backgrounds in four groups:
    - your picture: cover art with blur, kick zoom, drift and kaleidoscope
    - scenes: festival stage, neon city skyline, aurora over mountains, night sky with shooting stars, sunset ocean, dreamy clouds, rainy window, and a lo-fi room (rain on the window, a cat whose tail sways to the beat, steaming coffee, a lamp that breathes with the bass, a stereo with a live equaliser, fairy lights, and your cover art as a poster on the wall)
    - energetic: neon tunnel, hyperspace, lasers, hex shockwave, retro grid, kaleidoscope, plasma, digital rain, sunburst
    - soft and minimal: nebula, bokeh lights, silk lines, floating shapes, soft gradient, void
  - 20 spectrum styles:
    - around the centre: radial bars, radial wave, sci-fi HUD, liquid orb, flower/mandala, arc bars, level rings, circular scope
    - horizontal: bars (optionally smoothed into soft hills), centre bars (audiogram), LED meter, dot matrix, thin line, mountain wave
    - voice and waveform: voice ribbons, a scrolling waveform like a voice memo, oscilloscope
    - over time and in 3D: ridgelines, spectrogram, 3D terrain
    - radial styles can send echo rings out on kicks
  - centre logo as a circle, a square cover or a spinning vinyl record (it back-spins on drops), with shock rings
  - 14 particle types: warp, embers, dust, sparks, orbit, confetti cannons, a 3D point sphere that bulges with the spectrum, snow, rain, bubbles, fireflies, petals, hearts and music notes that pop off the ring on kicks; an optional burst on every drop
  - lasers, god rays, lightning on drops, fire with pyro jets, smoke, warm film light leaks, and festival crowd silhouettes that jump on the kicks
  - camera and post effects:
    - bloom, anamorphic lens flares
    - shake, zoom punch, kick zoom blur, shockwave ripple
    - beat-synced camera cuts, living camera drift, a camera roll into each drop, dreamy breakdown blur
    - glitch, chromatic aberration, strobe, trails
    - VHS tape, old film (sepia, dust and scratches), pixelate (8-bit) and film grain
- **Live mode**: react to whatever the computer plays (YouTube, Spotify, games) by sharing the screen or a tab with its sound in Chrome / Edge, or to the microphone (also on phones). Every new sample is analysed in 5 ms steps: kicks or note onsets show up within a frame, the tempo locks on after a few seconds and drops are recognised when the beat comes back. Live mode is for watching; videos are made from a loaded track.
- **Section-aware dynamics**: calm breakdowns, tension that builds into the drop, and maximum impact on the drop. An optional **drop scene** switches the background (and palette) the moment the kicks come back.
- **51 presets** in seven groups. The gallery thumbnails are rendered from your own track, and resting the mouse on a look plays it live in its card (press and hold on phones), in sync with the music when the track is playing.
- **My looks**: save the current look (colours, scene, spectrum, effects, text style) to your own gallery group in this browser, with a thumbnail.
- **Colours from cover art**: one click picks a matching palette from your cover or background image.
  - **Hard dance:** Euphoric, Rawstyle, Uptempo Terror, Frenchcore, Gabber, Mainstage Pyro, Hyperspace
  - **Electronic and club:** Layered Halo, Synthwave, Techno Ridges, Deep House Lounge, Digital Rain, 8-Bit Arcade
  - **Chill, lo-fi and ambient:** Liquid Nebula, Lo-fi Rain, Lo-fi Room, Northern Lights, Starry Night, Sunset Ocean, Mandala, Snowy Night, Dreamy Clouds
  - **Pop, rock, hip-hop and more:** Artwork Pulse, Vinyl Spin, Acoustic Glow, Jazz Lounge, Night City, Rock Stage, Metal Storm, Pop Party, Love Song, Classical Gold, Island Sunburst
  - **Podcast and voice:** Podcast, Voice Memo, Storyteller
  - **Popular styles** from music channels and visualizer apps, plus **simple**, calm looks such as Clean Bars, Audiogram, Hi-Fi LED, Spectrogram and Arc
- **Branding**: kinetic typography (letters bounce on kicks, wave, jitter, flicker like neon or explode on drops), an intro title card that types itself in, artist/title text with 30 fonts, from clean sans, serif and script to pixel and gothic (or upload your own), lyrics/subtitles from .lrc/.srt files, a corner watermark logo, and a separate drop palette.
- **Frame-accurate export**:
  - formats: MP4 (H.264 + AAC) or WebM (VP9 + Opus)
  - sizes: 720p to 4K, 30 or 60 fps, plus 9:16 Shorts/TikTok, square and 4:5
  - one-click drop clip, or drag the range on the timeline
  - optional streaming straight to disk
  - full-resolution PNG snapshot for thumbnails
  - falls back to real-time recording when WebCodecs is missing
- Fullscreen watch mode (F), autosave, undo/redo, and `.canvasbeats` project files with embedded images and fonts. Drag and drop for audio, images, fonts and projects.

## Develop

```bash
npm install
npm run dev      # http://localhost:5173
npm test         # analysis unit tests (synthetic hardstyle / uptempo / terror / 4-4 tracks)
npm run build
```

`/dev/engine.html` renders frames of the demo track for screenshot checks.
`scripts/make-demo.py` regenerates the bundled hardstyle demo (numpy + ffmpeg). `scripts/fetch-cc-samples.py` downloads the Creative Commons tracks from incompetech.com and cuts the excerpts (ffmpeg).

Every push to `main` is linted, tested, built and deployed to GitHub Pages by `.github/workflows/deploy.yml`.

See [docs/PLAN.md](docs/PLAN.md) for the architecture, current status and roadmap.

## Music credits

The lo-fi, house, rock, metal, funk, synthwave, hip-hop, jazz, piano and ambient samples are by Kevin MacLeod ([incompetech.com](https://incompetech.com)), licensed under [Creative Commons: By Attribution 4.0](https://creativecommons.org/licenses/by/4.0/). Changes: a 70-second excerpt of each track with a fade-out, loudness evened out, re-encoded to 128 kbps MP3.

| Sample | Track |
| --- | --- |
| Lo-fi | "Study And Relax" Kevin MacLeod (incompetech.com) |
| House | "Brain Dance" Kevin MacLeod (incompetech.com) |
| Rock | "Exhilarate" Kevin MacLeod (incompetech.com) |
| Metal | "Metalmania" Kevin MacLeod (incompetech.com) |
| Funk | "Funky Chunk" Kevin MacLeod (incompetech.com) |
| Synthwave | "Newer Wave" Kevin MacLeod (incompetech.com) |
| Hip-hop | "Vicious" Kevin MacLeod (incompetech.com) |
| Jazz | "Deuces" Kevin MacLeod (incompetech.com) |
| Piano | "Facile" Kevin MacLeod (incompetech.com) |
| Ambient | "Orion 300XB" Kevin MacLeod (incompetech.com) |
