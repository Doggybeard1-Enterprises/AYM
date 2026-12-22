# AYM — All Your Music

A lightweight, mobile-first music companion for exploring the feelings, memories, and meanings that songs can bring up. It runs as a static HTML/CSS/JavaScript app and can be opened in a browser or hosted inside an Android WebView.

## Run it locally

From the repository root, start the static server:

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Open `http://127.0.0.1:8000` in a browser. You can also open `index.html` directly. No build step or dependencies are required.

To use another port, replace `8000` in both the server command and the browser/WebView URL. The app itself does not pin a port or IP address. To access the server from another device on your network, bind it to `0.0.0.0` and use the development computer's LAN IP, for example `http://192.168.1.20:8000`. For the standard Android Studio emulator, `http://10.0.2.2:8000` reaches the host computer when the server is running there. Alternatively, run `adb reverse tcp:8000 tcp:8000` and use `http://127.0.0.1:8000` from the device/emulator.

This repository contains the WebView-ready web app, not a native Android wrapper. In a separate Android project, update the URL passed to `WebView.loadUrl(...)` to your hosted address or local asset URL. If opening platform links in new tabs, configure a `WebChromeClient` or handle external links in the host app.

## API keys, URLs, and platform settings

No API keys, tokens, or backend credentials are used or required. Music searches go directly to public platform search pages; there are no fixed IP addresses or server ports to update in the source.

- **Music platform search URLs:** edit the `musicPlatforms` array in `app.js`. Each entry pairs a platform name with a function that builds its search URL. Keep `encodeURIComponent(query)` so song and artist names are encoded safely. The list and displayed platform count are generated from this array.
- **Song listening link:** the deep-dive uses `buildPlatformSearchUrl("YouTube Music", ...)` in `openDetail()` in `app.js`. It uses the same URL definition as the landing-page platform search.
- **Artist commentary search:** `openDetail()` also builds a Google search URL for artist interviews. Replace its `https://www.google.com/search` base if you prefer another search provider.
- **Development IP/port:** these are supplied when starting the local server and when setting the Android WebView URL; neither is hard-coded into the app. For deployment, configure your static host's domain and serving path in the hosting or Android project, not in the platform search entries.

Platform links open the selected service, and a query is only shared when a listener follows a link.

## Build an Android APK

The GitHub Actions workflow at `.github/workflows/build-android-apk.yml` wraps the public website in a small Android WebView app. It requires an HTTPS home-page URL because this repository does not have a configured live website address.

After the workflow is available on the repository's default branch, open **Actions → Build Android APK → Run workflow**, enter the site's HTTPS home URL (for example, `https://example.com/`), and start the run. When it succeeds, download `all-your-music-apk` from the run's **Artifacts** section. The artifact is a debug-signed APK for testing and sideloading, not a Play Store release.

The native WebView wrapper is under `android/`. Its Gradle build requires `-PhomeUrl=https://your-site.example/`; the workflow passes this from the manual run input. The build rejects non-HTTPS URLs and URLs containing embedded credentials. The app enables JavaScript and browser storage for this web app, keeps same-host navigation inside the WebView, and sends external HTTPS links to the Android handler/browser.

## What’s here

- Discover songs by how you want music to meet you: calm, understanding, energy, or release.
- Explore and search song meanings, lyrical themes, and reflective listening prompts.
- Open a deep-dive for a boiled-down reading, themes, and a link to search for the artist's own commentary.
- Search Spotify, Apple Music, YouTube Music, YouTube, Amazon Music, Deezer, TIDAL, SoundCloud, Bandcamp, Audiomack, Qobuz, Pandora, and iHeart from the landing page.
- Save songs, add personal entries, and keep a note on this device using browser storage.
- Responsive layout, keyboard focus states, and reduced-motion support for mobile and desktop.

Song meanings are interpretive readings, not definitive or verified statements of artist intent. Lyrics are discussed through themes without reproducing them. Interpretations are a starting point for personal reflection, not diagnosis or professional care. The app does not stream copyrighted recordings.
