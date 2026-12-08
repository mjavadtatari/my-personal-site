# Javad's Portfolio

One static website, multiple visual faces. Three faces are included: Neon, Renaissance (Florence), and Bernabéu (Madrid). The next-face button cycles through the registered faces and wraps around. A direct URL ending in `#neon`, `#renaissance`, or `#bernabeu` opens the corresponding face. The same three contact links are used everywhere.

## Configure once

Edit `config.json` and change only the three values under `contacts`:

```json
"contacts": {
  "telegram": "https://t.me/your_username",
  "email": "your.email@example.com",
  "github": "https://github.com/your_username"
}
```

The email value can also be a `mailto:` link. Use full HTTPS URLs for Telegram and GitHub. These values are public on a static website. `defaultFace` selects the design shown on a visit without a hash.

## Deploy to GitHub Pages

Extract the ZIP contents into your repository root (including `.nojekyll`). Commit and push, then select Settings > Pages > Deploy from a branch > main > / (root). There is no npm installation or build step. Relative URLs support both personal sites and project sites in a repository subdirectory.

For a local preview, run `python -m http.server 8000` in this folder and open `http://localhost:8000`. Opening `index.html` directly via `file://` may not work because the browser restricts JSON and HTML fetch requests.

## Add another face

1. Create `faces/my-new-face/view.html` and `faces/my-new-face/style.css` (copy an existing face as a starting point).
2. Put artwork in that face's `assets/` folder and reference it from CSS using relative paths, e.g. `url('./assets/art.webp')`.
3. Use a `<main class="scene">` wrapper. In the template, use anchors with `data-contact="telegram"`, `data-contact="email"`, and `data-contact="github"`. The app assigns the correct URLs automatically. Avoid adding hardcoded contact URLs.
4. Append `{"id":"my-new-face","name":"My New Face","themeColor":"#102030"}` to the `faces` array in `config.json`. IDs must be unique and contain only lowercase letters, digits and hyphens. The app automatically updates the counter and cycling order. No JavaScript changes are needed.

## Files

- `index.html`: shared shell and browser title (`Javad's Portfolio`)
- `config.json`: contact links, default face and face registry
- `app.js`: loader, link binding and next-face navigation
- `shell.css`: shared styles and next-face button
- `faces/`: individual face templates, styles and assets

Estedad is loaded from online font sources; a system font is used if those are unavailable. The Renaissance and Bernabéu artwork is included locally. Bernabéu is an original AI-generated stadium illustration, not a photograph or live match feed. For screens of unusually small height, the layout prioritizes the no-scroll design.
