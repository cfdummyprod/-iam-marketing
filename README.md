# I am Marketing — website

A static site: plain HTML, CSS and JavaScript (GSAP + Lenis). No build step.

```bash
python3 -m http.server 8000   # then open http://localhost:8000
```

## Files

| File | What it is |
|---|---|
| `index.html` | Home: hero + proof strip, showreel (hidden until a video is set), work, numbers, services, trusted by, testimonials, about/team, how we start, contact form, footer |
| `project.html` | Case-study template (brief / work / result), filled from `js/content.js` via `project.html#<slug>` |
| `js/config.js` | **All settings:** email, WhatsApp, form endpoint, showreel video, social links |
| `js/content.js` | The six projects (cards + case studies) |
| `js/main.js` | Interactions and motion. Motion is switched off for `prefers-reduced-motion` |
| `css/style.css` | All styling. Type scale and colours are at the top under `:root` |

## TODO settings (`js/config.js`)

| Setting | Now | What happens while empty |
|---|---|---|
| `whatsapp` | `""` | WhatsApp buttons are hidden; the mobile bar shows "Email us" |
| `formEndpoint` | `""` | The form opens the visitor's email app with their message pre-filled |
| `showreel.video` | `""` | The showreel block is not shown (YouTube, Vimeo or .mp4 URLs work) |
| `email` | `contact@iammarketing.in` | — |
| `socials` | Instagram, Facebook, X, LinkedIn, YouTube set | An icon only shows when its URL is a real profile link |

## Placeholder images to replace

| File | Size | Used in |
|---|---|---|
| `assets/placeholders/work-<slug>.svg` (6 files) | 1600×1200 (4:3) | Work cards + case-study covers |
| `assets/placeholders/gallery-wide.svg` | 1600×800 | Case-study gallery, first image |
| `assets/placeholders/gallery-portrait-1.svg`, `-2.svg` | 1200×1500 | Case-study gallery |
| `assets/placeholders/team-portrait.svg` (×4) | 800×800 or larger, square | About / team |
| `assets/placeholders/showreel-poster.svg` | 1920×1080 | Showreel poster |
| Client logos (optional) | ~200×80, SVG | Trusted-by grid (instructions in an HTML comment there) |
| `assets/og-image.png` | 1200×630 | Social share image (final design; replace if you like) |

Drop real images in `assets/`, then change the paths in `js/content.js` (projects) or `index.html` (team).

## Still sample content

- Projects 2–6 in `js/content.js` (Northwind Coffee, Pulse Fitness, Atlas Finance, Maison Lune, Kiln & Co.) and the five testimonials are sample copy. Jan Suraaj, the numbers and the client names are real (from surjithkumar.live).
- Team names/roles are placeholders ("Name Surname").
- Check promises in the copy: "we reply within one working day", the three "How we start" steps.
