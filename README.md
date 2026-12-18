# Craft, Amplified — Workshop

A local, interactive HTML presentation about ArtCraft, FilmCraft, AI-assisted editing and its limits. Written for video editors in the Philippines, with plain-English slides, familiar client-revision examples and optional Taglish presenter cues. Uses an unbranded outdoor-film exercise and an original concept storyboard.

## Open it locally

Double-click **index.html**. All visuals, scripts and styles are local; no build or installation is required. Official resource links need internet access.

For a local server, open this folder in VS Code, open its terminal and run:

```sh
npm start
```

Then open http://127.0.0.1:4173. Node.js is the only requirement; there are no packages to install. Stop the server with Ctrl+C. If the port is in use, set `PORT` to another number before starting.

## Present

- Click **Present**, or press **P**.
- **Left / Right**: previous / next chapter.
- **N**: show or hide presenter notes. Notes are on the same screen and are visible to anyone watching a screen share.
- **Esc**: exit presentation mode; when a dialog is open, it closes the dialog first.
- Desktop chapters fit one viewport, with gentle section snapping. The storyboard and interactive timeline have separate screens. Use your browser's fullscreen command if you want to hide browser chrome.
- Mobile, zoomed views, and exceptionally short windows keep natural scrolling so text remains accessible.
- **Pause motion** freezes the hero sculpture. System reduced-motion preferences are respected automatically.

## Deploy to Vercel

This is a static site; it needs no backend, environment variables or third-party packages.

1. In Vercel, choose **Add New → Project** and import this GitHub repository.
2. Keep the project root as the repository root. Vercel uses the included `vercel.json` settings: build command `npm run build` and output directory `dist`.
3. Deploy. Vercel will build the static files and provide a `*.vercel.app` URL. Future pushes to the connected branch can deploy automatically.

To check the production output locally, run:

```sh
npm run build
```

The deployment includes only the presentation, its required styles/scripts, storyboard artwork and workshop reference notes. Legacy preview images, unused media and the local preview server are not included.

## Edit in VS Code

- `index.html`: copy, chapters, source links, per-chapter presenter notes.
- `styles.css`: typography, black palette, responsive layouts, reveals.
- `desktop.css`: single-screen desktop chapter layouts and compact laptop adjustments.
- `icons.js` and `icons.css`: editable inline SVG artwork, icon reveals, hover and keyboard-focus effects.
- `script.js`: sculpture, tabs, timeline illustration, prompts, presentation controls, brief downloads.
- `assets/`: local icon and the original outdoor concept storyboard.
- `presenter-notes.md`: a portable run-of-show and rehearsal prompts.
- `demo-guide.md`: footage recommendations, agent/automation explanation and advanced Higgsfield shot preparation.
- `demo-kit/`: empty source/output folders and a blank shot log for your own footage.
- `server.js`: optional preview server, including video seeking support.
- `build.js` and `vercel.json`: create the static deployment output in `dist/`.

The page needs no external fonts, animation libraries, API keys, AI subscription or backend. The browser interactions do not call FilmCraft or an AI service. The timeline is explicitly a teaching illustration; run the real demo in your separately configured FilmCraft environment.

The outdoor storyboard is an original SVG planning visual, not actual generated footage. No media has been downloaded or generated for the proposed outdoor film. Legacy watch-reference files remain on disk but are no longer used by the presentation.

Product capabilities and limits were checked against the official sources on 17 December 2026. Repository documentation and packaged releases can differ; rehearse against your installed build. This work does not install or configure FilmCraft.

## Quick checks

```sh
npm run check
```

This checks JavaScript syntax. In a browser, also check the setup tabs, all five walkthrough steps, copy prompt, accordion panels, storyboard display, review checkboxes, presentation navigation and experiment download. Test narrow and wide browser windows.
