# CJY STUDIOS — Website

A free, static, dependency-free website for **CJY STUDIOS** — the one-person indie studio of CJY, making free games for Android & PC, plus practical applications. Visitors can browse every release in one library (games and applications, such as the Math & Additional Math Generator) and download Android builds as APK files.

No frameworks, no build step, no server, no tracking. Just HTML, CSS and a little vanilla JavaScript — so it can be hosted for **free** anywhere.

## Live site

**https://cjystudios.pages.dev/** — free hosting on Cloudflare Pages with automatic GitHub deployments, HTTPS included.

- Source repository: **https://github.com/CJY5011/cjy-studios**
- Every push to `main` triggers a Cloudflare Pages production deployment from the repo root (no build command; output directory `/`).
- Cloudflare Pages strips `.html` from URLs (`/games.html` → 308 → `/games`), so the canonical address is the clean form. `game.html` is served at `/game` and its JavaScript redirect to `product.html` still runs. `404.html` is picked up automatically.
- APK downloads can be hosted on GitHub Releases: set `downloadUrl` in `data.js` to the direct release asset URL and the site downloads it in place. **Grandma's Flowers V0.3** uses `https://github.com/CJY5011/Grandmas-Flowers-V0.1/releases/download/v0.3/GrandmasFlowers.apk`.
- The earlier Netlify copy and its Netlify account were deleted on 2026-12-19.

### Manual fallback deploy to Cloudflare Pages (Wrangler)

Automatic deployments are connected to GitHub. If you ever need to upload a build directly instead, run this from the project folder in PowerShell (`npx.cmd` avoids the PowerShell script-execution policy blocking `npx`):

### Re-deploy to Cloudflare Pages (Wrangler)

Run from the project folder in PowerShell. `npx.cmd` avoids the PowerShell script-execution policy blocking `npx`:

```powershell
# 1. Build a clean upload folder (site files only — no .git, tools or README)
$stage = Join-Path $env:TEMP "cjy-pages-upload"
if (Test-Path $stage) { Remove-Item $stage -Recurse -Force }
New-Item -ItemType Directory -Force -Path $stage, "$stage\assets", "$stage\apk" | Out-Null
Copy-Item *.html, favicon.ico, .nojekyll, _redirects -Destination $stage
Copy-Item assets\* -Destination "$stage\assets" -Recurse
Copy-Item apk\README.txt -Destination "$stage\apk"

# 2. Deploy to the existing Cloudflare Pages project "cjystudios"
$env:WRANGLER_HIDE_BANNER = "true"
npx.cmd --yes wrangler pages deploy $stage --project-name cjystudios --branch main
```

- First-time setup on a new machine: `npx.cmd --yes wrangler login`, then `npx.cmd --yes wrangler pages project create cjystudios --production-branch main` (or create the project once in the Cloudflare dashboard). Credentials live in `%APPDATA%\xdg.config\.wrangler\config\default.toml`; `.wrangler/` in this folder is only a local cache (ignored by Git).
- Wrangler uploads the project's `main` branch to production, so the deploy lands on **https://cjystudios.pages.dev/**; each deploy also gets an immutable preview URL like `https://<hash>.cjystudios.pages.dev`.
- Cloudflare Pages strips `.html` from URLs (`/games.html` → 308 → `/games`), so the canonical address is the clean form. `game.html` is served at `/game` and its JavaScript redirect to `product.html` still runs. `404.html` is picked up automatically.
- To attach a custom domain later: Cloudflare dashboard → Workers & Pages → `cjystudios` → Custom domains → Set up a domain.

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
| `index.html` | **Home** | Hero, highlights, "More than games" application spotlight, "Two ways to play" section (browser play vs APK install), "Support the studio" donation section |
| `games.html` | **Library** | Games and apps together: live search, type chips (Everything / Games / Apps) + category chips, sorting, grid/list view toggle, empty state |
| `product.html` | **Release detail** | Dynamic per release via `?id=math-additional-math-generator` (works for games and apps). Hero banner, screenshots + lightbox, tabs (Overview / What's new / Reviews from `data.js`), sticky download card with specs + SHA-256, related releases |
| `game.html` | Old URL redirect | Sends any old `game.html?id=…` links to `product.html` with the same query string |
| `install.html` | **Install APK guide** | 4-step guide for Android games and apps, PC note, FAQ accordion, requirements table |
| `about.html` | **About** | Story, values, timeline, maker (CJY), contact form, press kit |
| `privacy.html`, `terms.html` | Legal | Starter policies you should review before launch |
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
├─ favicon.ico
├─ apk/                  ← put your real .apk files here
└─ tools/                ← local preview server, footer sync / HTML checker, make-logo.ps1 (dev only)
```

---

## 3. Make it yours

### Add a game or app, or edit one
Open **`assets/js/data.js`** and edit the `GAMES` array (the name is kept for compatibility; it holds both games and apps). Every card, filter, related section and detail page updates automatically.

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
- Donation button on the home page — set `SUPPORT_URL` at the top of `assets/js/data.js` to your Buy Me a Coffee page URL. While it is empty the button shows a "coming soon" notice.
- Email `hello@cjystudios.example` (about, privacy, terms)
- Social links `href="#"` in `index.html` footer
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

### GitHub Pages (recommended, free, HTTPS, custom domain)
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
- **Cloudflare Pages**: already live at `https://cjystudios.pages.dev/` — see the Wrangler re-deploy commands at the top. In the dashboard: Workers & Pages → Create → Pages → *Direct Upload* (or connect Git). Build command: none. Output directory: `/`.
- **Vercel**: New Project → import the repo → Framework preset: *Other* → no build command → output `.`.

### Custom domain
Buy `cjystudios.com` (or similar) from any registrar, then add it in your host's domain settings and point the DNS records they show you. HTTPS is issued automatically on all three hosts above.

---

## 5. What is still a demo (needs wiring before launch)

| Feature | Current state | To make it real |
|---|---|---|
| APK download button | Grandma's Flowers downloads from its GitHub Release; the other catalogue entries still show a "Demo build" toast because their `/apk/*.apk` files don't exist yet | Upload real APKs or create GitHub Releases and update `data.js` |
| Donation button | Shows a "coming soon" notice because `SUPPORT_URL` in `data.js` is empty | Create a Buy Me a Coffee page and paste its URL into `SUPPORT_URL` |
| Contact form | Shows a success toast, sends nothing | Use a free form service (Formspree, Buttondown, MailerLite) or a `mailto:` link |
| Press kit button | Placeholder link | Link to a PDF/ZIP |
| Legal pages | Generic starter text | Review/adapt for your one-person studio |
| Social links | `#` | Paste your real URLs |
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
