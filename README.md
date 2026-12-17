# leeprky.github.io

Personal engineering & software portfolio for **Lee S. Parkinson (`@leeprky`)**, built on [DavidHDev/rbp-portfolio](https://github.com/DavidHDev/rbp-portfolio) (Next.js 16, TypeScript, Tailwind CSS v4, WebGL flow shaders, Motion, Lenis smooth scroll, and Matter.js) and exported statically to GitHub Pages.

## Routes

- `/` — Home: Hero with WebGL morphing engineering monogram/gear-train plate, selected builds (**MicroFit**, **Drunk Uno**, **256:1 Incline-Climbing Tricycle**, **UI & SCSS Themes**), and shader-backed contact card.
- `/projects/` — Full showcase of hardware, Android/Wear OS, web, and Linux/Wayland repositories.
- `/about/` — Full CV background: interactive Matter.js engineering/software stack, expandable work experience timeline, education & courses, skills, awards, and certificates.

## Development & Static Export

```bash
npm install
npm run dev
```

To generate the static export in `./out`:

```bash
npm run build
```

Pushes to `main` build `./out` and deploy to `https://leeprky.github.io/` via `.github/workflows/deploy.yml`.
