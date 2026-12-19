CJY STUDIOS — APK drop folder
=============================

Put your signed Android APK files in THIS folder, then point each game's
"downloadUrl" in assets/js/data.js at the file name.

Examples
--------
  apk/neon-drift-2.4.1.apk   ->  downloadUrl: "apk/neon-drift-2.4.1.apk"
  apk/my-game-1.0.0.apk      ->  downloadUrl: "apk/my-game-1.0.0.apk"

Checklist for every build
-------------------------
[ ] Signed release APK (not a debug build)
[ ] File name matches downloadUrl exactly (lowercase, hyphens, no spaces)
[ ] "version", "size" and "android" fields in data.js match the build
[ ] SHA-256 hash added to the "sha" field:
      Windows : certutil -hashfile apk\my-game-1.0.0.apk SHA256
      macOS   : shasum -a 256 apk/my-game-1.0.0.apk
      Linux   : sha256sum apk/my-game-1.0.0.apk
[ ] Tested on a real device: download -> allow unknown source -> install -> play

Hosting note
------------
GitHub Pages serves .apk files as downloads but rejects files over 100 MB.
If a build is larger, upload it to GitHub Releases / Cloudflare R2 and paste
the full https:// URL into "downloadUrl" instead.
