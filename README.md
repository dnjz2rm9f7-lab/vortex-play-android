# Vortex Play — Capacitor Android App

Vortex Play, Shubham's romantic shuffle radio, as a real Android app.
Built from the live Vercel version — same 225 songs, same Midnight City
look, same moods. Nothing was pushed to GitHub and the live site was
not changed to make this.

## What is inside

- `www/` — the website itself, bundled locally: `index.html` (225 songs),
  `manifest.webmanifest` (PWA), `sw.js` (service worker), app icons.
  The app opens from these local files — no `server.url`, so it does
  not depend on the live site to open.
- `capacitor.config.ts` — app id `com.vortexplay.app`, name "Vortex Play",
  web dir `www`.
- `android/` — Capacitor Android shell (app id, permissions, foreground
  service for background audio). Run `npx cap sync android` after any
  change to `www/` or the config — it regenerates the Android project.
- `.github/workflows/android-build.yml` — free cloud build (see below).
- Plugins (in `package.json`):
  - `@capgo/capacitor-media-session` 8.1.12 — lock-screen / notification
    controls + foreground service for the web player.
  - `@capgo/capacitor-native-audio` 8.6.2 — native audio player for
    direct audio URLs.
  - Capacitor 8.7.1. Versions are pinned to 8.x on purpose: the latest
    Capgo plugins (9.x) need Capacitor 9, so they would not work with
    Capacitor 8.

## Build on a PC (with Android Studio)

```bash
npm install
npx cap sync android
npm run open:android   # opens Android Studio
# in Android Studio: Run ▶, or Build > Build App Bundle(s) / APK(s)
```

Or from the command line:

```bash
npm run build:android  # builds app-debug.apk
```

## Build FREE without a laptop (GitHub Actions) — best for iPad

1. Push this folder to a GitHub repo (do NOT push `node_modules/` or
   any `.keystore` — `.gitignore` already blocks them).
   `android/` is the real Capacitor-generated shell, including
   `gradlew` and the Gradle wrapper, so the cloud build can run.
2. Go to the repo on GitHub → **Actions** → **Android build** → Run it.
3. When it finishes (green tick), download the APK from the
   **Artifacts** section at the bottom of that run:
   `vortex-play-debug-apk` (install on your phone) and
   `vortex-play-release-aab` (only for Google Play, see below).
   Note: the release AAB step is best-effort — there is no signing
   key in this repo, so it may be skipped while the debug APK still
   uploads fine.
4. This is free — GitHub gives free Actions minutes for public repos.

## Install the APK on an Android phone

1. Download `app-debug.apk` to the phone.
2. Tap it → allow "Install unknown apps" for your browser / Files app
   if Android asks.
3. Open Vortex Play from the app drawer. Internet is still needed —
   songs stream from YouTube / Apple.

## Play Store note

Publishing on Google Play costs **$25 one-time** for a Google Play
developer account — that is Google's fee, not this project's. Play
Store also needs the **AAB** file (`app-release.aab`), not the APK,
and a signed release build (signing key — keep it private, never
commit it). If you only share the APK directly with friends, the
cost is **₹0**.

## HONEST limits — please read this

- **The songs still play in the WebView.** The player in `index.html`
  is the YouTube IFrame player (full-length songs) with Apple
  30-second previews as fallback. Wrapping the site in Capacitor
  does **not** change how the songs are played.
- **Media-session plugin:** adds lock-screen / notification controls
  (song name, artist, play / pause / next / previous) and runs a
  foreground service so Android is less likely to pause the WebView
  when you minimise or lock the phone. Minimise / lock *should* keep
  playing with this setup — but it is not a 100% guarantee, because
  the actual audio still comes from the YouTube embed inside the
  WebView, and Android / battery settings can still pause it.
- **Native-audio plugin:** plays **direct audio URLs only** (mp3 / m4a
  links like the Apple preview URLs). It does **not** magically make
  YouTube play natively in the background — YouTube video IDs are not
  direct audio URLs. So the native-audio plugin is included for
  future use (e.g. if songs are ever served as direct audio files),
  not as a fix for YouTube background playback.
- **Fully closing the app stops the music.** If you swipe the app away
  from recent apps or Force Stop it, playback stops — same as Spotify
  and every other music app when force-stopped.
- **Not verified here:** no real Android build was run on this machine
  (no Android SDK here), and background playback was not tested on a
  real phone. The GitHub Actions build is the first real test — if it
  goes green, install the APK and test minimise / lock on your phone.
- **iPhone:** an APK does not work on iPhone. iOS would need a
  separate Capacitor iOS build from a Mac ($99/year Apple Developer
  account for the App Store).

## Files

| File | What it is |
| --- | --- |
| `www/index.html` | The Vortex Play site (copied from the Vercel deploy) |
| `www/manifest.webmanifest` | PWA manifest — name, colours, icons |
| `www/sw.js` | Service worker — caches the shell, never caches songs |
| `www/icons/icon-192.png`, `icon-512.png` | App icons — Midnight City + Ocean Breeze art (moon, swirl rings, white play-V, no text) |
| `www/icons/icon-512-maskable.png` | Maskable icon — same art centred with safe padding for Android adaptive icons |
| `capacitor.config.ts` | App id, name, web dir |
| `android/` | Android shell + manifest with background-audio permissions |
| `.github/workflows/android-build.yml` | Free cloud APK/AAB build |

Icons are final art made for this project — Midnight City night sky,
Ocean Breeze waves, crescent moon, violet-pink swirl rings and a white
play-V, with no text (text gets clipped by Android's adaptive icon
mask). The maskable icon keeps the art inside the central safe zone.
To change them later, replace the files in `www/icons/` keeping the
same file names and sizes.
