# I am Marketing — website

A static site: plain HTML, CSS and JavaScript (GSAP + Lenis). No build step.

```bash
python3 -m http.server 8000   # then open http://localhost:8000
```

## Files

| File | What it is |
|---|---|
| `index.html` | Home: hero, showreel (hidden until a video is set), work, numbers, services, trusted by, testimonials, about, how we start, contact form, footer |
| `project.html` | Case-study template (brief / work / result), filled from `js/content.js` via `project.html#<slug>` |
| `js/config.js` | **All settings:** email, WhatsApp, Google Sheet endpoint, showreel video, social links |
| `js/content.js` | The four case studies (cards + case-study pages): Jan Suraaj, Casagrand, Coverfox, Quiclo |
| `js/main.js` | Interactions and motion. Motion is switched off for `prefers-reduced-motion` |
| `css/style.css` | All styling. Type scale and colours are at the top under `:root` |

## TODO settings (`js/config.js`)

| Setting | Now | What happens while empty |
|---|---|---|
| `whatsapp` | `""` | WhatsApp buttons are hidden; the mobile bar shows "Email us" |
| `sheetsEndpoint` | `""` | The form can't send and asks visitors to email instead. See "Contact form → Google Sheet" below |
| `showreel.video` | `""` | The showreel block is not shown (YouTube, Vimeo or .mp4 URLs work) |
| `email` | `contact@iammarketing.in` | — |
| `socials` | Instagram, Facebook, X, LinkedIn, YouTube set | An icon only shows when its URL is a real profile link |

## Contact form → Google Sheet

Each enquiry is saved as a new row: Sr. No., date & time (IST), name, company, email or phone, monthly budget, goal and the page it came from.

1. Open the leads sheet → **Extensions → Apps Script**.
2. Delete what's in `Code.gs`, paste all of `integrations/google-sheets.gs`, and save.
3. **Deploy → New deployment** → type **Web app** → Execute as **Me**, Who has access **Anyone** → Deploy, and allow access when Google asks.
4. Copy the **Web app URL** (ends in `/exec`) into `sheetsEndpoint` in `js/config.js`.

The header row is created on the first enquiry. If you edit the script later, use **Deploy → Manage deployments → Edit → New version** so the URL stays the same.

## Placeholder images to replace

| File | Size | Used in |
|---|---|---|
| `assets/placeholders/showreel-poster.svg` | 1920×1080 | Showreel poster |
| `assets/og-image.png` | 1200×630 | Social share image (final design; replace if you like) |

Case-study covers, creatives and charts are in `assets/work/<slug>/` (covers are 1600×1200). Client logos are in `assets/clients/`.

## Still sample content

- The five testimonials are sample copy. The case studies come from the I AM Marketing case-study decks; the numbers section is from surjithkumar.live.
- Check promises in the copy: "we reply within one working day", the three "How we start" steps.
