# Sasha — Aerospace Engineering Portfolio

A dark, star-themed portfolio site in plain HTML, CSS and JavaScript. No build step and nothing to install.

## Files

| File | What it does |
|---|---|
| `index.html` | All the page content: text, projects, links, videos and photos |
| `style.css` | Colors, fonts and layout. The theme colors are at the top in `:root` |
| `script.js` | The twinkling starfield and the click-to-enlarge photo viewer |
| `assets/` | Your videos and images |

## Run it on your computer

Double-click `index.html` to open it in your browser. After you save an edit, refresh the page to see it.

Optional: if you use VS Code, the **Live Server** extension reloads the page automatically each time you save.

## Make edits

- **Text:** search `index.html` for `[` to find every placeholder, and for `EDIT` to find links you still need to fill in.
- **Add a photo:** copy the image into `assets/`, then replace a `<div class="placeholder">…</div>` with:
  ```html
  <img src="assets/my-photo.jpg" alt="Short description of the photo">
  ```
- **Add a video:** put an `.mp4` file in `assets/` and use:
  ```html
  <video controls playsinline preload="metadata" poster="assets/my-thumb.jpg">
    <source src="assets/my-video.mp4" type="video/mp4">
  </video>
  ```
  Use MP4 (H.264) instead of `.mov`, because `.mov` files don't play in every browser. GitHub rejects any single file over **100 MB**. For long videos, upload them to YouTube and paste YouTube's embed code (Share → Embed) in place of the `<video>` tag.
- **Add a project card:** copy an entire `<article class="card"> … </article>` block and edit it.
- **Change the accent color:** edit `--accent` in `style.css`.
- **More or fewer stars:** edit `STAR_DENSITY` at the top of `script.js`.

## Publish with GitHub Pages (free)

**In the browser (no Git needed):**
1. Sign in at github.com, then click **+ → New repository**.
   - To have the site live at `https://YOUR-USERNAME.github.io`, name the repository `YOUR-USERNAME.github.io`.
   - With any other name, such as `portfolio`, the site is live at `https://YOUR-USERNAME.github.io/portfolio`.
2. Make the repository **Public** and click **Create repository**.
3. Click **uploading an existing file** and drag in `index.html`, `style.css`, `script.js`, `README.md` and the `assets` folder. Then click **Commit changes**.
4. Open **Settings → Pages**. Under *Build and deployment*, set Source to **Deploy from a branch**, Branch to **main**, folder **/ (root)**, then click **Save**.
5. Wait a minute or two and refresh the page. Your link appears at the top of the Pages settings.

**With Git (terminal):**
```bash
cd sasha-portfolio
git init
git add .
git commit -m "First version of my portfolio"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPO.git
git push -u origin main
```
Then do step 4 above.

**Update the site later:** edit the files, then upload them again (or run `git add . && git commit -m "Update" && git push`). The live site updates within a minute or two.
