# Javad's Portfolio

Single-screen RTL portfolio inspired by the uploaded Coupino blueprint design, recolored in cobalt blue. No theme switching, previous face assets, build step or framework runtime.

## Configure
Edit `config.json` to set Telegram, email and GitHub links. The supplied values are placeholders. Edit the introduction in `index.html` if needed. Estedad is loaded from Google Fonts; system/Tahoma fallback is available offline.

## Preview
Run `python -m http.server 8000` in this folder and open `http://localhost:8000`. The JSON loader needs HTTP, so directly opening the HTML with file:// may leave contact links disabled.

## GitHub Pages
Replace the old website files (including the old `faces/` directory, shell.css and face switcher) with the contents of this package at the repository root. Keep your `.git` directory and any needed `CNAME` file. In repository Settings > Pages select Deploy from a branch, `main`, `/ (root)`. Commit and push. The `.nojekyll` file is included. All paths are relative and support project Pages URLs.

Design uses regular CSS and JavaScript. There are no analytics or external scripts. The only external request is the optional Google Fonts stylesheet/font. On short mobile screens the decorative lower strip is hidden to keep contact links visible without scrolling.
