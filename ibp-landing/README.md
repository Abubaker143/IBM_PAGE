# IBP — International Business Powertalks (Scroll-Driven Landing Page)

A cinematic, scroll-driven landing page built following the **Cinematic AI Character Portfolio** pattern using the uploaded studio video and official IBP brand assets.

## Project Structure

```
ibp-landing/
├── index.html          # Main semantic structure & SVG golden wave frame
├── style.css           # Royal obsidian, midnight navy & gold studio theme
├── app.js              # Scroll-to-video scrubbing engine, lerp, Auto Tour, UI choreography
├── config.js           # Edit ALL text, tiers, WhatsApp links & timing windows here
├── build_film.bat      # Optional ffmpeg script to re-encode every frame as a keyframe (-g 1)
└── media/
    ├── film.mp4        # Studio walkthrough video (10.0s, muted scroll-driven)
    ├── ibp-logo.jpg    # Official IBP golden globe & microphone logo
    ├── host-studio.jpg # Studio poster frame
    ├── host-portrait.jpg # Sowbarniga Jayakumar executive portrait
    └── ibp-poster.jpg  # Official IBP poster (lightbox modal)
```

## Run Locally

```bash
npx serve ibp-landing
```

Then open the local URL in Chrome/Edge and test both Desktop (`1440×900`) and Mobile (`390×844`).

## Edit Content Without Touching Code

Open `config.js` and edit values inside `window.CONFIG` (text, tiers, pricing, ventures, WhatsApp number, prefilled messages, and segment timings).

## Optional Ultra-Snappy Scrubbing Upgrade

The uploaded `film.mp4` is already compact (2.2 MB, 640×360, 240 frames) and plays smoothly via Blob URL preloading. If you want **zero-latency instant scrubbing** on every frame, install ffmpeg (`winget install ffmpeg`) and run `build_film.bat` to encode every frame as an I-frame (`-g 1`).
