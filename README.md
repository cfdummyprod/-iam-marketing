# I am Marketing — website

A static site: plain HTML, CSS and JavaScript. No build step needed.

## Run it locally

Open a terminal in this folder and start any static server:

```bash
python3 -m http.server 8000
```

Then visit http://localhost:8000.

## Files

| File | What it is |
|---|---|
| `index.html` | Home page: preloader, hero, marquee, about, work, services, numbers, clients, testimonials, call to action, footer |
| `project.html` | Case-study template. Fills itself from `js/content.js` using `project.html#<slug>` |
| `css/style.css` | All styling. Brand yellow `--yellow` and black `--ink` are at the top under `:root`. Each section is white (`data-theme="white"`), yellow (`data-theme="light"`) or black (`data-theme="dark"`) |
| `js/content.js` | The six projects: names, copy, results. Edit here to change the work list and case studies |
| `js/main.js` | Every animation and interaction. Timings live in the `M` object at the top |
| `vendor/` | GSAP 3.13 (ScrollTrigger, SplitText, Flip, CustomEase, Draggable, Inertia) and Lenis, stored locally |
| `fonts/` | Unbounded (headlines), Zilla Slab (serif accents), Inter (body text), stored locally |
| `assets/logo.png`, `assets/logo.svg` | The logo (PNG original and a traced SVG; the SVG paths are also inlined in both pages) |

## Adding or changing a project

Copy one object in `js/content.js`, give it a unique `slug`, and change the text. Project images are currently
placeholder art (styles `a1` to `a6`). To use a real photo, replace the `.w-art__inner` contents in
`renderWork()` / `renderProject()` in `js/main.js` with an `<img>` that uses `object-fit: cover`.

## Contact details

Email `contact@iammarketing.in`; social links (Instagram, Facebook, X, LinkedIn, YouTube) are in the footer and mobile menu of `index.html` and `project.html`.

## Still sample content

- Numbers and the "Trusted by" brands come from surjithkumar.live. Testimonials and the six work projects in `js/content.js` are still sample copy
- The showreel card is an animated gradient. Swap `.reel` for a muted, looping `<video>`
