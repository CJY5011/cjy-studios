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
    rating: 0,
    downloads: "0",
    featured: true,
    isNew: true,
    c1: "#f472b6",
    c2: "#34d399",
    glyph: "✿",
    coverImage: "assets/img/grandmas-flowers-main.png",
    heroImage: "assets/img/grandmas-flowers/day-garden.png",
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
    screenshots: [
      { src: "assets/img/grandmas-flowers/day-garden.png", label: "The cottage garden in full bloom" },
      { src: "assets/img/grandmas-flowers/planting.png", label: "Planting seeds and growing sprouts" },
      { src: "assets/img/grandmas-flowers/granny-popup.png", label: "Grandma celebrates your first sunflower" },
      { src: "assets/img/grandmas-flowers/thirsty.png", label: "Grandma reminds you to water a thirsty sprout" },
      { src: "assets/img/grandmas-flowers/shop.png", label: "The seed shop" },
      { src: "assets/img/grandmas-flowers/inventory.png", label: "Flower inventory and hotbar" },
      { src: "assets/img/grandmas-flowers/night-garden.png", label: "The garden glows at night" },
      { src: "assets/img/grandmas-flowers/title.png", label: "Title screen" },
    ],
    reviews: [],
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
