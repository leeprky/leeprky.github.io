# leeprky.github.io

Central **Project Dashboard** for Lee S. Parkinson (`@leeprky`), rebuilt from scratch as a clean static site for GitHub Pages.

## Featured Projects

- **Portfolio** (`./portfolio/`) — Clean starter canvas for Electrical & Electronic Engineering and software work.
- **Drunk Uno** (`https://leeprky.github.io/drunk-uno/`) — The Ultimate Uno Drinking Game & Live Party Scoreboard Web App ([source](https://github.com/leeprky/drunk-uno)).
- **MicroFit** (`https://leeprky.github.io/MicroFit/`) — Material 3 Expressive strength, adaptive macro & nutrition tracker for Android + Wear OS ([source](https://github.com/leeprky/MicroFit)).

## Structure

- `index.html` — Project dashboard & launcher
- `portfolio/index.html` — Starter portfolio subpage
- `css/styles.css` — Modern layered CSS with `light-dark()` color scheme tokens
- `js/main.js` — Theme override toggle and category filter controls
- `favicon.svg` — Site icon
- `.nojekyll` — Direct static serving on GitHub Pages

## Local Preview

Serve the repository root with any static HTTP server:

```sh
python3 -m http.server 8080
```

Then open `http://localhost:8080/`.
