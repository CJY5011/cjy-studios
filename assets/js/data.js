/* ============================================================================
   CJY STUDIOS — Release catalogue (games + apps)
   ----------------------------------------------------------------------------
   HOW TO ADD A GAME OR APP
   1. Copy any object below and edit the fields.
   2. For a local APK, put it in /apk (e.g. apk/my-game-1.0.0.apk) and set
      downloadUrl to that path. For a GitHub Release, set downloadUrl to the
      direct asset URL:
      https://github.com/<owner>/<repo>/releases/download/<tag>/<file>.apk
      Remote release URLs download in place without sending players to GitHub.
   3. Set featured: true to sort it towards the top of the library.
   4. Use type: "Game" or type: "App" — the library can filter by either.
   5. Add any new genre to the genre chips in games.html.
   BROWSER VERSIONS (optional)
   - Games: add playUrl (for example "play/my-game/") to enable a "Play in browser" button.
   - Apps:  add useUrl  (for example "tools/my-app/")  to enable a "Use in browser" button.
   Entries with these fields get browser buttons on their library card and release page.
   ========================================================================== */

const GAMES = [
  {
    id: "grandmas-flowers",
    title: "Grandma's Flowers",
    type: "Game",
    tagline: "A cozy pixel-art farming game about growing flowers, one quiet day at a time.",
    genre: "Cozy",
    tags: ["Farming", "Pixel art", "Relaxing", "Offline", "Music"],
    version: "0.3",
    size: "28.3 MB",
    android: "7.0+",
    updated: "2026-12-17",
    rating: 5.0,
    downloads: "0",
    featured: true,
    isNew: true,
    c1: "#f472b6",
    c2: "#34d399",
    glyph: "✿",
    downloadUrl: "https://github.com/CJY5011/Grandmas-Flowers-V0.1/releases/download/v0.3/GrandmasFlowers.apk",
    playUrl: "play/grandmas-flowers/",
    sha: "e17a3ef3012f9f7bb886cd6e8713db61b6158dd95045e3a20632a875859c5873",
    short:
      "A cozy pixel-art farming game: tend a quiet countryside garden, grow ten kinds of flowers and let the days pass at their own pace.",
    description:
      "Grandma's Flowers is a cozy pixel-art farming game set around a cottage garden. Till beds, plant seeds, water your sprouts and harvest blooms as the day moves through a real-time day/night cycle. Build up your coins in the seed shop, discover ten flower varieties and keep your garden growing even while the app is closed. Grandma drops by with hints, worries and first-bloom celebrations, and a gentle soundtrack plays while you tend the meadow.",
    offline:
      "The whole garden runs on your device with no connection needed. Plants keep growing while you're away and your farm saves automatically.",
    features: [
      "18-bed garden with ten flower varieties, from daisy to orchid",
      "Real-time day/night cycle that follows your local clock",
      "Seed shop, coins, inventory and a six-slot hotbar",
      "Grandma visits with hints, worries and first-bloom celebrations",
      "Ambient music, sound effects and English/Chinese language support",
      "Automatic saving with a backup save and offline play",
    ],
    changelog: [
      {
        version: "0.3",
        date: "2026-12-17",
        notes: [
          "Grandma's Flowers V0.3 Android release",
          "Ten flower varieties and an 18-bed garden",
          "Real-time growth, seed shop, coins and Grandma's visits",
        ],
      },
    ],
    reviews: [],
  },
  {
    id: "neon-drift",
    title: "Neon Drift",
    type: "Game",
    tagline: "Hyper-speed arcade racing through a synthwave city.",
    genre: "Racing",
    tags: ["Arcade", "Multiplayer", "Controller"],
    version: "2.4.1",
    size: "64 MB",
    android: "7.0+",
    updated: "2026-12-12",
    rating: 4.8,
    downloads: "42K",
    featured: true,
    isNew: true,
    c1: "#7c5cff",
    c2: "#00e0a4",
    glyph: "◈",
    downloadUrl: "apk/neon-drift-2.4.1.apk",
    sha: "9f2c41ab7e0d5c3b8a1f6e4d2c0b9a87",
    short:
      "Drift through a neon-soaked metropolis at 300 km/h. Chain boost combos, unlock 18 cars and race friends in real time.",
    description:
      "Neon Drift is a fast, forgiving arcade racer built for touch. Every corner rewards a perfect drift: hold the slide, charge the boost, and slingshot out of the turn. The full campaign spans 40 tracks across five districts of a rain-slicked synthwave city, and every car can be tuned without a single paywall.",
    offline: "The full campaign works with no connection. Online is only needed for multiplayer.",
    features: [
      "40 hand-built tracks across 5 districts",
      "18 unlockable cars with deep tuning",
      "Real-time 1v1 and 4-player ghost races",
      "Full offline career mode — no internet required",
      "60 FPS on mid-range devices",
    ],
    changelog: [
      {
        version: "2.4.1",
        date: "2026-12-12",
        notes: [
          "Fixed a rare crash when exiting a race during a boost",
          "Reduced install size by 11 MB",
          "Improved steering response on 90 Hz displays",
        ],
      },
      {
        version: "2.4.0",
        date: "2026-11-28",
        notes: ["New district: Kobalt Heights", "Added 3 cars", "Controller remapping"],
      },
      {
        version: "2.3.2",
        date: "2026-10-09",
        notes: ["Balance pass on boost economy", "Localisation: Portuguese, Turkish"],
      },
    ],
    reviews: [
      {
        name: "Mira K.",
        initials: "MK",
        rating: 5,
        accent: "",
        text: "Genuinely the best mobile racer I've played. No ads, no nonsense, and it runs perfectly on my three-year-old phone.",
        when: "2 days ago",
      },
      {
        name: "Jonas T.",
        initials: "JT",
        rating: 4,
        accent: "#00e0a4",
        text: "Controls took a race to click, then it was pure flow. Would love more tracks, but for free this is absurd value.",
        when: "1 week ago",
      },
    ],
  },
  {
    id: "math-additional-math-generator",
    title: "Math & Additional Math Generator",
    type: "App",
    tagline: "Endless Math and Additional Math practice, drawn from curricula around the world.",
    genre: "Education",
    tags: ["Math", "Additional Math", "Algebra", "Geometry", "Calculus", "Statistics", "Exam prep", "Offline"],
    version: "1.2.0",
    size: "28 MB",
    android: "6.0+",
    updated: "2026-12-18",
    rating: 4.9,
    downloads: "24K",
    featured: true,
    isNew: true,
    c1: "#14b8a6",
    c2: "#0ea5e9",
    glyph: "∑",
    downloadUrl: "apk/math-additional-math-generator-1.2.0.apk",
    sha: "4e8a1c6f9b2d7e0a3c5f8b1d4e7a0c92",
    short:
      "Generate fresh Math and Additional Math questions in seconds. Topics are modelled on curricula from around the world — from algebra and geometry to calculus and statistics.",
    description:
      "Math & Additional Math Generator is a study tool for students, teachers and parents. Choose a topic, a difficulty level and how many questions you want, and the app builds a printable practice paper with worked answers. The question bank is modelled on Math and Additional Math curricula from around the world, so you get a wide mix of styles — from routine drills to multi-step problem solving — and you never see the same paper twice.",
    offline: "The full question bank, worked answers and saved papers work with no connection at all.",
    features: [
      "Covers Math and Additional Math: algebra, geometry, trigonometry, calculus, statistics and more",
      "Questions modelled on curricula from around the world",
      "Choose topic, difficulty and paper length",
      "Worked answers for every question, revealed step by step",
      "Save papers as PDF and practise fully offline",
    ],
    changelog: [
      {
        version: "1.2.0",
        date: "2026-12-18",
        notes: [
          "New topic: vectors and transformations",
          "Worked answers can be revealed one step at a time",
          "Faster paper generation on older phones",
        ],
      },
      {
        version: "1.1.0",
        date: "2026-11-02",
        notes: ["Added Additional Math topics: calculus and statistics", "Save papers as PDF"],
      },
    ],
    reviews: [
      {
        name: "Aisha R.",
        initials: "AR",
        rating: 5,
        accent: "#00e0a4",
        text: "I use it every evening for Additional Math revision. The worked answers explain each step instead of just giving the final number.",
        when: "3 days ago",
      },
      {
        name: "Daniel O.",
        initials: "DO",
        rating: 5,
        accent: "",
        text: "As a tutor I generate a fresh paper for every student. The mix of question styles from different curricula is exactly what I needed.",
        when: "1 week ago",
      },
    ],
  },
  {
    id: "pixel-vanguard",
    title: "Pixel Vanguard",
    type: "Game",
    tagline: "A retro run-and-gun with modern boss fights.",
    genre: "Action",
    tags: ["Retro", "Singleplayer", "Gamepad"],
    version: "1.9.0",
    size: "38 MB",
    android: "6.0+",
    updated: "2026-11-30",
    rating: 4.6,
    downloads: "28K",
    featured: true,
    isNew: false,
    c1: "#ff5c8a",
    c2: "#ffb020",
    glyph: "▲",
    downloadUrl: "apk/pixel-vanguard-1.9.0.apk",
    sha: "3b7e19cd5a2f8e6b4d0c1a9f7e5b3d21",
    short:
      "Eight stages of pixel-perfect gunplay, hidden rooms and towering bosses. Built for thumbs, tuned for masochists.",
    description:
      "Pixel Vanguard is a love letter to 16-bit run-and-gun classics with a modern difficulty curve. Three playable operatives, each with a distinct weapon kit, take on the Vanguard Corps across eight hand-animated stages. Every boss has a readable pattern — no cheap hits, no energy timers.",
    offline: "The entire campaign, New Game+ and boss rush work with no connection.",
    features: [
      "8 stages with branching routes",
      "3 playable operatives with unique kits",
      "Hand-pixeled art, 60 FPS locked",
      "New Game+ and boss rush mode",
      "Cloud-free: all progress saved locally",
    ],
    changelog: [
      {
        version: "1.9.0",
        date: "2026-11-30",
        notes: ["New operative: Wrench", "Boss rush leaderboards", "Fixed audio crackle on some devices"],
      },
      {
        version: "1.8.3",
        date: "2026-10-21",
        notes: ["Hitbox tuning for stage 6", "Added colourblind palettes"],
      },
    ],
  },
  {
    id: "skyfall-tactics",
    title: "Skyfall Tactics",
    type: "Game",
    tagline: "Turn-based skirmishes above the clouds.",
    genre: "Strategy",
    tags: ["Turn-based", "Singleplayer", "Offline"],
    version: "3.1.0",
    size: "96 MB",
    android: "8.0+",
    updated: "2026-12-05",
    rating: 4.7,
    downloads: "19K",
    featured: false,
    isNew: false,
    c1: "#3fa9ff",
    c2: "#7c5cff",
    glyph: "❖",
    downloadUrl: "apk/skyfall-tactics-3.1.0.apk",
    sha: "c14d8a2f6e9b3c7d0a5f2e8b1c4d6a93",
    short:
      "Command a crew of sky-pirates in tight, 15-minute tactical battles. Every unit, every tile, every turn matters.",
    description:
      "Skyfall Tactics distils the tactics genre into battles you can finish on a commute. Deploy a squad of five, read the wind, and use elevation to your advantage. A 20-hour campaign, endless skirmish maps and a full roster of 24 units with cross-class abilities.",
    offline: "The campaign and endless skirmish battles are fully playable offline.",
    features: [
      "20-hour campaign, 24 recruitable units",
      "Endless skirmish generator",
      "Wind and elevation mechanics",
      "Undo-friendly interface built for touch",
      "No ads, no in-app purchases",
    ],
    changelog: [
      {
        version: "3.1.0",
        date: "2026-12-05",
        notes: ["New faction: The Ember Guild", "Skirmish difficulty sliders", "Save-slot expansion to 6"],
      },
    ],
  },
  {
    id: "hollow-depths",
    title: "Hollow Depths",
    type: "Game",
    tagline: "Descend. Die. Descend again.",
    genre: "Roguelike",
    tags: ["Dungeon", "Permadeath", "Offline"],
    version: "1.4.2",
    size: "72 MB",
    android: "7.0+",
    updated: "2026-11-18",
    rating: 4.5,
    downloads: "31K",
    featured: false,
    isNew: false,
    c1: "#00e0a4",
    c2: "#1f8f7a",
    glyph: "✦",
    downloadUrl: "apk/hollow-depths-1.4.2.apk",
    sha: "7a9c2e5b8d1f4a6c3e0b9d7f2a5c8e14",
    short:
      "A hand-crafted roguelike where every run rewrites the dungeon. 90 relics, 12 bosses, one very persistent lamp.",
    description:
      "Hollow Depths is a compact, deliberate roguelike. Runs last 20–30 minutes, death is permanent, and the dungeon layout is generated from hand-authored rooms so nothing feels random for the sake of it. Learn enemy tells, build broken relic combos, and push one floor deeper.",
    offline: "Every run, relic and daily seed works offline.",
    features: [
      "90 relics with stacking synergies",
      "12 bosses with telegraphed patterns",
      "Daily seeded runs",
      "Full offline play",
      "Runs in under 80 MB",
    ],
    changelog: [
      {
        version: "1.4.2",
        date: "2026-11-18",
        notes: ["Fixed relic duplication exploit", "Improved battery usage", "New room set for floor 3"],
      },
    ],
  },
  {
    id: "bubble-bloom",
    title: "Bubble Bloom",
    type: "Game",
    tagline: "A calm, colourful puzzle garden.",
    genre: "Puzzle",
    tags: ["Casual", "Relaxing", "Offline"],
    version: "5.0.3",
    size: "24 MB",
    android: "5.0+",
    updated: "2026-12-15",
    rating: 4.9,
    downloads: "88K",
    featured: false,
    isNew: true,
    c1: "#ff8fd0",
    c2: "#ffd166",
    glyph: "◉",
    downloadUrl: "apk/bubble-bloom-5.0.3.apk",
    sha: "e5b1c9a7d3f0e8b6c2a4d1f9e7b5c3a0",
    short:
      "Pop, chain and grow your garden across 400 gentle levels. Zero timers, zero pressure, zero ads.",
    description:
      "Bubble Bloom is designed to be the last thing you do before sleep. No timers, no lives, no ads — just 400 levels of satisfying chain puzzles, a garden that grows as you progress, and an ambient soundtrack by Lumen Fields.",
    offline: "All 400 levels work offline — no connection, no account.",
    features: [
      "400 levels + weekly puzzle drops",
      "No ads, no lives, no timers",
      "Original ambient soundtrack",
      "Colourblind-safe palette",
      "Works fully offline, 24 MB",
    ],
    changelog: [
      {
        version: "5.0.3",
        date: "2026-12-15",
        notes: ["50 new winter levels", "Performance fix on low-RAM devices"],
      },
    ],
  },
  {
    id: "iron-circuit",
    title: "Iron Circuit",
    type: "Game",
    tagline: "Build a mech. Break another.",
    genre: "Fighting",
    tags: ["PvP", "Mechs", "Online"],
    version: "2.0.0",
    size: "118 MB",
    android: "8.0+",
    updated: "2026-12-08",
    rating: 4.4,
    downloads: "15K",
    featured: false,
    isNew: true,
    c1: "#ff6b3d",
    c2: "#7c5cff",
    glyph: "⬢",
    downloadUrl: "apk/iron-circuit-2.0.0.apk",
    sha: "2d6f8b4a0c9e7d5f3b1a8c6e4d2f0b97",
    short:
      "Assemble a mech from 60 parts, then take it online. Frame-perfect combat with rollback netcode.",
    description:
      "Iron Circuit is a fighting game where the character is the build. Combine chassis, limbs, reactors and weapons into a mech that fits your style, then fight online with rollback netcode. Ranked seasons, local versus over Wi-Fi, and a training mode with frame data.",
    offline: "Training mode and local versus work offline. Ranked online play needs a connection.",
    features: [
      "60 modular mech parts",
      "Rollback netcode, cross-region matchmaking",
      "Ranked seasons and local versus",
      "Frame-data training mode",
      "Controller and touch support",
    ],
    changelog: [
      {
        version: "2.0.0",
        date: "2026-12-08",
        notes: ["Season 2: Overclock", "8 new parts", "Netcode stability improvements"],
      },
    ],
  },
  {
    id: "lumen-run",
    title: "Lumen Run",
    type: "Game",
    tagline: "One tap. One light. Endless night.",
    genre: "Arcade",
    tags: ["Endless", "One-tap", "Offline"],
    version: "1.2.6",
    size: "18 MB",
    android: "5.0+",
    updated: "2026-10-30",
    rating: 4.3,
    downloads: "57K",
    featured: false,
    isNew: false,
    c1: "#00d4ff",
    c2: "#7c5cff",
    glyph: "✧",
    downloadUrl: "apk/lumen-run-1.2.6.apk",
    sha: "b8e3f1a9c5d7b2e0f4a6c8d1b3e5f7a2",
    short:
      "A one-tap endless runner with a hand-drawn night sky. Simple to start, brutal to master.",
    description:
      "Lumen Run is a one-tap endless runner about a small light crossing an enormous night. Tap to jump, hold to glide, and collect stars to keep the dark away. Procedural but hand-tuned, with 30 unlockable skies.",
    offline: "Every sky and daily challenge works offline.",
    features: [
      "One-tap controls, 30 unlockable skies",
      "Hand-drawn parallax art",
      "Daily challenge runs",
      "18 MB — installs in seconds",
      "No ads",
    ],
    changelog: [
      {
        version: "1.2.6",
        date: "2026-10-30",
        notes: ["New sky pack: Aurora", "Fixed pause bug on Android 14"],
      },
    ],
  },
  {
    id: "cryptic-case",
    title: "Cryptic Case",
    type: "Game",
    tagline: "Five suspects. One truth. No hand-holding.",
    genre: "Mystery",
    tags: ["Detective", "Story", "Offline"],
    version: "1.0.4",
    size: "88 MB",
    android: "7.0+",
    updated: "2026-12-01",
    rating: 4.8,
    downloads: "12K",
    featured: false,
    isNew: true,
    c1: "#a78bfa",
    c2: "#f472b6",
    glyph: "✶",
    downloadUrl: "apk/cryptic-case-1.0.4.apk",
    sha: "f0c2e4a6b8d1f3a5c7e9b2d4f6a8c0e3",
    short:
      "A text-first detective game where the clues are real and the deductions are yours. Four cases, zero hints.",
    description:
      "Cryptic Case is a deduction game that trusts you. Read statements, cross-reference alibis, and name the culprit — the game never confirms a hunch until you commit. Four self-contained cases, each solvable in one sitting, each with a genuinely fair solution.",
    offline: "All four cases are fully playable offline, with no timers and no hints.",
    features: [
      "4 cases, fully solvable without hints",
      "Cross-reference notebook",
      "Fully voice-acted (English)",
      "No timers, no fail states",
      "All cases included, no purchases",
    ],
    changelog: [
      {
        version: "1.0.4",
        date: "2026-12-01",
        notes: ["Added case 4: The Quiet Floor", "Notebook search", "Accessibility text scaling"],
      },
    ],
  },
];

/* Categories are derived from the catalogue and listed alphabetically by the library chips */
const GENRES = [...new Set(GAMES.map((g) => g.genre))].sort();

/* Small helpers shared by every page */
const CJY = {
  byId: (id) => GAMES.find((g) => g.id === id),
  browserUrl: (g) => (g.type === "App" ? g.useUrl || "" : g.playUrl || ""),
  browserLabel: (g) => (g.type === "App" ? "Use in browser" : "Play in browser"),
  formatDate(iso) {
    const d = new Date(iso + "T00:00:00");
    return d.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
  },
};
