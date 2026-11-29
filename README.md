# Faction 42 — website

Static site in `site/`. No build step.

```bash
python3 -m http.server 4242 --directory site
```

## Structure
- `site/index.html` — all sections (hero, problem, method, the work, packages, process, why us, Greenlight, how to start, founding seats, FAQ, CTA)
- `site/css/style.css` — design system: film-stock off-white, deep black, signal amber; Archivo condensed / Inter Tight / JetBrains Mono / Instrument Serif
- `site/js/scenes.js` — hand-built animated cinematic frames (desert, rain, product, blinds, theater) + the "Ember" Brand World mascot
- `site/js/main.js` — film-leader preloader, Lenis smooth scroll, GSAP scroll animations, scroll timecode HUD, aspect-ratio demo, Brand World switcher, lazy video loops, YouTube lightbox
- `site/media/` — 6-second muted loops (H.264) + posters cut from the Faction 42 YouTube channel

## Adding or swapping a film
1. Download: `yt-dlp -f "bv*[vcodec^=avc1][height<=720]+ba[ext=m4a]" --merge-output-format mp4 -o "_raw/%(id)s.%(ext)s" -- <VIDEO_ID>`
2. Cut loop + poster: `cd _raw && ./process.sh`
3. Add an element with `data-yt="<VIDEO_ID>"` and a `<video class="vid" data-src="media/<ID>.mp4" poster="media/<ID>.jpg" muted loop playsinline>` inside it.

`_raw/` holds the full downloads (~92 MB) and is not needed for deployment.

## Prop clips (not Faction 42 work)
`site/media/props/` holds 8 decorative loops taken from public example outputs on fal.ai model pages (sources in `site/media/props/SOURCES.txt`). They fill the demo frames (menu, mission, Hero Film ratio demo, Founder Studio posts, process, Greenlight hero) via `data-video="media/props/<name>"` on a `data-scene` element. Remove the attribute to fall back to the drawn scene.

## Before launch
- Replace the fal prop clips with your own generations, or confirm fal's terms allow reuse.
- Replace placeholder emails `hello@faction42.studio` / `greenlight@faction42.studio`, and the footer social links (`#`).
- View counts are from the channel on 29 Nov 2026 — update as they grow.
