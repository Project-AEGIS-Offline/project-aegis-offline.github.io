# Project AEGIS landing page

Landing page for Project AEGIS (Aid, Emergency Guides, & Information System), an offline emergency reference. It is a static site with no build step, no framework, and no external fonts, scripts, or network calls.

Live site: https://project-aegis-offline.github.io/

## Files

| File | Purpose |
| --- | --- |
| `index.html` | Page content and structure: sections, navigation, download links, and SHA256 values. |
| `quick-card.html` | Standalone printable one-page quick-reference card linked from the download section. |
| `styles.css` | All styles: layout, responsive rules, and print rules. |
| `script.js` | Progressive enhancements: scroll reveal, active nav link, and copy SHA256 buttons. Without JavaScript, all content stays visible. |
| `assets/favicon.svg` | Site icon. |
| `README.md` | This file. |

## Preview locally

From the repository root, start a local static server:

```sh
python3 -m http.server 8000
```

Then open http://localhost:8000 in a browser. You can also open `index.html` directly from disk.

## Deploy

GitHub Pages serves this repository from the `main` branch. Commit your changes and push to `main`:

```sh
git push origin main
```

The live site updates at https://project-aegis-offline.github.io/ after GitHub Pages publishes the new commit.
