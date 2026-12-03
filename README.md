# I am Marketing — Coming soon page (`coming-soon` branch)

A single "Coming soon" page to put live while the full website is finished.
The full site lives on the `main` branch.

## What's in this branch

| File | What it is |
|---|---|
| `index.html` | The coming-soon page |
| `css/coming-soon.css` | Its styles (brand yellow `--yellow`, black `--ink`) |
| `js/coming-soon.js` | Animations, copy-email button, optional countdown, clock |
| `vendor/gsap.min.js` | GSAP 3.13 for the animations |
| `fonts/`, `assets/` | Fonts and the logo |

## Settings (top of `js/coming-soon.js`)

```js
const CONFIG = {
  launch: ""   // e.g. "2027-01-15T10:00:00+05:30" shows a countdown; "" hides it
};
```

Contact email: `contact@iammarketing.in`. Social links: Instagram, Facebook, X, LinkedIn and YouTube (in `index.html`).

## Putting it live

The page is plain HTML, so any static host works. Deploy **this branch**:

- **GitHub Pages:** Settings → Pages → Deploy from a branch → `coming-soon` / root.
- **Netlify / Vercel / Cloudflare Pages:** connect the repository and set the production branch to `coming-soon`. No build command, publish directory `/`.
- **cPanel / FTP:** download this branch as a ZIP and upload the files to `public_html`.

When the full site is ready, switch the deployed branch to `main`.

## Run it locally

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.
