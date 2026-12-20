# CJY STUDIOS — Website

A free, static, dependency-free website for **CJY STUDIOS** — the one-person indie studio of CJY, making free games for Android & PC, plus practical applications. Visitors can browse every release in one library (games and applications, such as the Math & Additional Math Generator) and download Android builds as APK files.

No frameworks, no build step, no server, no tracking. Just HTML, CSS and a little vanilla JavaScript — so it can be hosted for **free** anywhere.

## Live site

**https://cjystudios.pages.dev/** — free hosting on Cloudflare Pages, connected to the GitHub repo and deployed automatically on every push to `main`.

- Source repository: **https://github.com/CJY5011/cjy-studios**
- Cloudflare Pages project: `cjystudios` (connected to GitHub, production branch `main`, no build command, build output directory `/`).
- Each push to `main` triggers a production deployment; pull requests and branches get preview URLs.
- Cloudflare Pages strips `.html` from URLs (`/games.html` → 308 → `/games`), so the canonical address is the clean form. `game.html` is served at `/game` and its JavaScript redirect to `product.html` still runs. `404.html` is picked up automatically.
- APK downloads can be hosted on GitHub Releases: set `downloadUrl` in `data.js` to the direct release asset URL and the site downloads it in place. **Grandma's Flowers V0.3** uses `https://github.com/CJY5011/Grandmas-Flowers-V0.1/releases/download/v0.3/GrandmasFlowers.apk`.
- To attach a custom domain later: Cloudflare dashboard → Workers & Pages → `cjystudios` → Custom domains → Set up a domain.
- After connecting Git integration, this project cannot be switched to Direct Upload; deploy changes by pushing to `main`.
- The earlier Netlify copy and its Netlify account were deleted on 2026-12-19.

---

## 1. Preview it right now

**Option A — double-click `index.html`.**
It opens in your browser and everything works except real APK downloads (which need a web server or a real host — see section 4).

**Option B — run the tiny local server (recommended):**

```bash
node tools/serve.js
# → http://localhost:4321
```

Requires Node.js (you already have v24). `tools/serve.js` is only for local preview — it is not needed in production.

---

## 2. What's in the site

| File | Page | What it's for |
|---|---|---|
| `index.html` | **Home** | Hero, highlights, "More than games" application spotlight, "Play in your browser" section (currently Grandma's Flowers V0.3 only), "Use apps in your browser" coming-soon section, "Two ways to play" section, "Support the studio" Touch 'n Go donation section |
| `games.html` | **Library** | Games and apps together: live search, type chips (Everything / Games / Apps) + category chips, sorting, grid/list view toggle, empty state |
| `product.html` | **Release detail** | Dynamic per release via `?id=math-additional-math-generator` (works for games and apps). Hero banner, screenshots + lightbox, tabs (Overview / What's new / Reviews from `data.js`), sticky download card with specs + SHA-256, related releases |
| `game.html` | Old URL redirect | Sends any old `game.html?id=…` links to `product.html` with the same query string |
| `install.html` | **Install APK guide** | 4-step guide for Android games and apps, PC note, FAQ accordion, requirements table |
| `about.html` | **About** | Story, values, timeline, maker (CJY), contact form, press kit |
| `privacy.html`, `terms.html` | Legal | Policies including browser game/application terms (`terms.html#browser-play`) — review before launch |
| `404.html` | Not found | Shown automatically by GitHub Pages / Netlify / Cloudflare |

```
CJY STUDIO/
├─ index.html, games.html, product.html, game.html (redirect), install.html, about.html,
│  privacy.html, terms.html, 404.html
├─ assets/
│  ├─ css/style.css      ← the whole design system (tokens + components + responsive)
│  ├─ js/data.js         ← ★ your release catalogue lives here (games + apps)
│  ├─ js/app.js          ← time-based theme (sunset/midnight), rendering, search/filter, modals, toasts
│  └─ img/               ← logo.png, logo-light.png, favicon.svg, app icons, og-cover.png
├─ play/
│  └─ grandmas-flowers/  ← browser-playable game files (index.html, style.css, data/, src/, assets/)
├─ favicon.ico
├─ apk/                  ← put your real .apk files here
└─ tools/                ← local preview server, footer sync / HTML checker, make-logo.ps1 (dev only)
```

---

## 3. Make it yours

### Add a game or app, or edit one
Open **`assets/js/data.js`** and edit the `GAMES` array (the name is kept for compatibility; it holds both games and apps). Every card, filter, related section and detail page updates automatically.

**Browser versions (games and applications):** the home page's "Play in your browser" section currently features **Grandma's Flowers V0.3** at `play/grandmas-flowers/` (`https://cjystudios.pages.dev/play/grandmas-flowers/`). It is the first and only browser-playable release for testing. The site is ready for future browser versions:
- For a **game**, add `playUrl: "play/<id>/"` to its `GAMES` entry — its library card and release page then show a **Play in browser** button automatically.
- For an **application**, add `useUrl: "tools/<id>/"` — its library card and release page show a **Use in browser** button automatically.
- Copy the web files into `play/<id>/` (games) or `tools/<id>/` (apps) and, if you want it featured on the home page, add a card to `#play` (games) or replace the coming-soon card in `#browser-apps` (apps).
- Browser use is covered by the "Playing games and using applications on this website" section in `terms.html` (`#browser-play`).

```js
{
  id: "my-app",                  // used in product.html?id=my-app (no spaces)
  title: "My App",
  type: "App",                   // "Game" or "App" — apps get an App badge and their own library filter
  tagline: "One-line hook shown on cards.",
  genre: "Education",            // category; also add it to the category chips in games.html if it's new
  tags: ["Offline", "Math"],
  version: "1.0.0",
  size: "28 MB",
  android: "6.0+",
  updated: "2026-12-19",         // YYYY-MM-DD
  rating: 4.8,
  downloads: "0",
  featured: true,                // shows on the home page
  isNew: true,                   // shows the green "New" badge
  c1: "#14b8a6", c2: "#0ea5e9",  // cover gradient colours
  glyph: "∑",                    // big symbol on the cover (or swap for an <img> yourself)
  downloadUrl: "https://github.com/CJY5011/cjy-studios/releases/download/v1.0.0/my-app-1.0.0.apk", // or "apk/my-app-1.0.0.apk"
  sha: "paste the real SHA-256 here",
  short: "Short summary used by the release page.",
  description: "Longer paragraph in the Overview tab.",
  offline: "One sentence about offline support, shown in the Overview tab.",
  features: ["Feature one", "Feature two"],
  changelog: [ { version: "1.0.0", date: "2026-12-19", notes: ["First release"] } ],
  reviews: [ { name: "A. User", initials: "AU", rating: 5, accent: "", text: "…", when: "1 week ago" } ],
}
```

### Attach real APK files (GitHub Releases or local `/apk`)
GitHub Releases is the recommended way to host APKs. Create a release in your GitHub repo, upload the signed `.apk` as a release asset, then point `downloadUrl` at the **direct asset URL**:

```
https://github.com/<owner>/<repo>/releases/download/<tag>/<file>.apk
```

The site downloads that URL in place (via a hidden link, no redirect to GitHub), shows an **Official release build** notice, and skips the demo fallback. You can also keep a small APK locally by dropping it into **`apk/`** and setting `downloadUrl` to `apk/<file>.apk`.

1. Create the release and upload the APK (e.g. `gh release create v1.0.0 my-app.apk --repo <owner>/<repo>`).
2. Set `downloadUrl` in `data.js` to the direct release asset URL, or to the local `/apk/` path.
3. Update `sha` with the real SHA-256 hash:
   - Windows: `certutil -hashfile my-app.apk SHA256`
   - macOS/Linux: `sha256sum my-app.apk`
   - GitHub releases also show the digest on the release asset if uploaded via `gh`.
4. Placeholder entries whose `downloadUrl` points to a missing local file still show the "Demo build" notice. Once a real file or release URL is reachable, the download starts right from the site.

### Change text, links, socials
Everything is plain HTML. Placeholders to replace before launch:
- Donation details on the home page - the Touch 'n Go account number `121563237174` is shown in `index.html` under `#support`, with a copy button. If the number changes, update both the visible number and its `#tngNumber` element.
- Email `hello@cjystudios.example` (about, privacy, terms)
- Social links in the footer now point to Instagram (`https://www.instagram.com/cjy5011/`) and X (`https://x.com/cjy5011`); update them in `index.html` and run `node tools/sync.js`
- Press kit button on `about.html`
- Stats on the about page (10 releases, 290K+ downloads, etc.)
- The Math & Additional Math Generator entry in `data.js` (version, size, rating, downloads, reviews, SHA-256, APK file) is a placeholder for your real app. **Grandma's Flowers V0.3** is live in the catalogue and downloads from its GitHub Release asset.

### Change colours / fonts
All design tokens are at the top of **`assets/css/style.css`** under `:root` (the **midnight** theme) and `[data-theme="sunset"]` (the **sunset** theme). Change `--accent` and `--mint` and the whole site follows. The monogram colour is `--logo` (`#F5F1E7` on midnight, `#5B1F0D` on sunset). The drifting background blobs and bubbles are coloured by `--blob-*` and `--bubble-*` in the same two blocks.

### Logo & brand assets
The CJY monogram (master artwork saved at `tools/logo-source.jpg`) is used as the header/footer lockup and for every icon:

| File | Use |
|---|---|
| `assets/img/logo.png` | Navy `#112038` monogram, transparent — light surfaces + the CSS mask source |
| `assets/img/logo-light.png` | Cream `#F5F1E7` monogram, transparent — dark surfaces, social cards |
| `favicon.ico`, `assets/img/favicon.svg` | Browser-tab icons (navy tile, cream monogram) |
| `assets/img/apple-touch-icon.png`, `icon-192.png`, `icon-512.png` | Home-screen / app icons |
| `assets/img/og-cover.png` | 1200×630 social-share image used by the Open Graph tags |

Header and footer markup for the lockup (same on every page):

```html
<a class="brand" href="index.html" aria-label="CJY STUDIOS home">
  <span class="brand-logo" aria-hidden="true"></span>
  <span class="brand-divider" aria-hidden="true"></span>
  <span class="brand-text">Studios</span>
</a>
```

`.brand-logo` is an empty span filled with `--logo` and masked by `logo.png`, so it recolours itself for the midnight/sunset themes. Below 560px the hairline and "STUDIOS" hide, leaving just the monogram.
If you replace the artwork, overwrite `tools/logo-source.jpg` and regenerate every asset with:

```powershell
powershell -ExecutionPolicy Bypass -File tools/make-logo.ps1
```

### Footer / consistency check
If you edit the footer in `index.html`, run this to copy it to every other page and verify the HTML is still balanced:

```bash
node tools/sync.js
```

---

## 4. Put it online for free

Any static host works. Pick one:

### GitHub Pages (optional)
1. Create a GitHub account and a new **public** repository, e.g. `cjy-studios`.
2. Upload everything in this folder (or `git init && git add . && git commit -m "site" && git push`).
3. Repo → **Settings → Pages → Build and deployment**: Source = *Deploy from a branch*, Branch = `main`, folder = `/ (root)`, Save.
4. In ~1 minute your site is at `https://<username>.github.io/cjy-studios/`.

> Note: GitHub blocks files over 100 MB per file and large repositories should stay under ~1 GB. APKs are usually fine, but if yours are big, host the APK files elsewhere (e.g. Cloudflare R2 / GitHub Releases) and paste those URLs into `downloadUrl`.

### Netlify Drop (fastest — drag & drop, no account needed to start)
1. Go to `app.netlify.com/drop`.
2. Drag this whole folder onto the page. Done — you get a live HTTPS URL instantly.
3. Free account lets you rename the site, add a custom domain and update by re-dragging.

### Cloudflare Pages / Vercel
- **Cloudflare Pages**: already live at `https://cjystudios.pages.dev/` and connected to GitHub. Every push to `main` deploys automatically. Build command: none. Output directory: `/`.
- **Vercel**: New Project → import the repo → Framework preset: *Other* → no build command → output `.`.

### Custom domain
Buy `cjystudios.com` (or similar) from any registrar, then add it in your host's domain settings and point the DNS records they show you. HTTPS is issued automatically on all three hosts above.

---

## 5. What is still a demo (needs wiring before launch)

| Feature | Current state | To make it real |
|---|---|---|
| APK download button | Grandma's Flowers downloads from its GitHub Release; the other catalogue entries still show a "Demo build" toast because their `/apk/*.apk` files don't exist yet | Upload real APKs or create GitHub Releases and update `data.js` |
| Donation section | Displays the Touch 'n Go account number `121563237174` with a copy button | Update the number in `index.html` under `#support` if it changes |
| Contact form | Shows a success toast, sends nothing | Use a free form service (Formspree, Buttondown, MailerLite) or a `mailto:` link |
| Press kit button | Placeholder link | Link to a PDF/ZIP |
| Legal pages | Generic starter text | Review/adapt for your one-person studio |
| Social links | Linked to Instagram and X | Update the URLs in `index.html` footer and sync |
| Screenshots | Generated gradients with labels | Replace the `.shot` placeholders with real `<img>` tags in `data.js`/`app.js` |

### Sample content written for the layout (replace with your real details)
These were invented so the pages look complete. They are **not** claims about CJY STUDIOS yet:

- **Release catalogue** in `assets/js/data.js` — 8 fictional games (Neon Drift, Pixel Vanguard, …) plus the Math & Additional Math Generator app, with placeholder versions, ratings, sizes, download counts, reviews and changelogs. **Grandma's Flowers V0.3** is a real entry whose `downloadUrl` points to its GitHub Release asset (`CJY5011/Grandmas-Flowers-V0.1`, tag `v0.3`). Keep the ones that are yours, edit or delete the rest.
- **Stats** — "10 releases", "290K+ downloads", "2019 building since" on the about page.
- **Timeline & maker** on `about.html` — the 2019–2026 milestones and the single CJY maker card.
- **Reviews** — shown on each release page come from the `reviews` array in `data.js`.
- **Contact email** — `hello@cjystudios.example` everywhere.

The copy describes CJY STUDIOS as a **one-person indie studio by CJY, making free games for Android & PC, plus practical applications** — edit any sentence in the HTML if you want different wording.

---

## 6. Design system at a glance

- **Time-of-day themes (local device time)**: **Sunset** (warm orange) from 06:00 to 18:59, switching automatically to **Midnight** (deep navy) from 19:00 to 05:59. The theme is re-checked every 30 seconds and when the tab regains focus. The header toggle previews the other theme for the current part of the day only; at the next day/night boundary the automatic theme takes over again.
- **Animated background**: four slow drifting blurred colour blobs and eight rising bubbles behind the content (`.page-glow`), tinted per theme with `--blob-*` / `--bubble-*` tokens. Motion is disabled automatically with `prefers-reduced-motion`.
- **Sunset palette** `#BF3F0D` burnt orange · `#B02A5E` rose · `#B45309` amber on `#FFF0DD` cream.
- **Midnight palette** `#7461F5` indigo-violet · `#2EE6B6` mint · `#FFC65C` starlight amber on `#070A1A` navy.
- **Fonts**: Space Grotesk (display), Inter (body), JetBrains Mono (code) via Google Fonts, with system fallbacks if offline.
- **Breakpoints**: 1080px (sidebar stacks), 900px (hero stacks), 720px (single column), 420px (compact).
- **Accessibility**: skip-free focus rings, ARIA labels on icon buttons, focus-trapped modals, keyboard-dismissable (Esc), respects `prefers-reduced-motion`.
- **Performance**: zero dependencies, inline SVG icons, CSS-drawn cover art, no images to optimise.

---

## 7. Suggested next steps

1. Open the site locally and click through every page.
2. Tell me what to adjust — colours, copy, page order, extra sections (e.g. a "Reviews" page, "Coming soon", a blog/news page, an app-request form, PC download links alongside APKs).
3. Add your real APKs + game and app info to `data.js`.
4. Deploy to GitHub Pages or Netlify Drop.
5. Replace the placeholder contacts, socials and forms.
