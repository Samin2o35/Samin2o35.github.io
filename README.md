# Portfolio site — setup and update guide

A static site: `index.html`, `style.css`, `main.js`, and **`data.js`, the only file you edit**.
It's hosted free on GitHub Pages at **https://samin2o35.github.io**.

---

## Part 1 — Put it online (about 15 minutes)

1. On GitHub, create a new **public** repository named exactly **`Samin2o35.github.io`**.
   Tick "Add a README file".
2. Open the repo → **Add file → Upload files**. Drag in everything from this folder
   (`index.html`, `style.css`, `main.js`, `data.js`, the `resume` and `media` folders,
   and this README). Commit.
3. Repo → **Settings → Pages**. Under "Build and deployment", Source: **Deploy from a branch**,
   Branch: **main**, folder **/(root)**. Save.
4. Wait 1–2 minutes, then open **https://samin2o35.github.io**.

To check it before uploading, just double-click `index.html` on your computer.

---

## Part 2 — Add your images and GIFs

Every project looks for two files in `media/<slug>/` (the slug is in `data.js`):

| File | What | Size |
|---|---|---|
| `cover.png` | a still image | 1280×720 (16:9) or similar, under 500 KB |
| `play.gif` | a short looping gameplay clip | 3–6 s, ~800 px wide, under 5 MB |

The GIF is used if it exists, otherwise the cover, otherwise a coloured placeholder.
So the site already works with no images, and gets better as you add them.

Example: Hands of Fate → `media/hands-of-fate/cover.png` and `media/hands-of-fate/play.gif`.

**Fastest source for covers:** download the cover image from each of your itch.io pages.

**Making a GIF:** record with Xbox Game Bar (Win+Alt+R) or OBS, then
`ffmpeg -i clip.mp4 -vf "fps=15,scale=800:-1:flags=lanczos" play.gif`, or use ScreenToGif.

**Client work:** the GIFs for the 11 featured client projects are ready, in the separate
`client-media.zip`. They are deliberately **not** in this site package. When Abdullah has
OK'd showing them in writing:
1. Unzip `client-media.zip` and copy its `media` folder's contents into this repo's `media` folder.
2. In `data.js`, change `showClientMedia: false` to `showClientMedia: true`.
3. Commit and push.

Until then the coloured placeholders show instead. Don't upload the client GIFs to the
repo early: a public repo makes every file in it public, even ones the page doesn't show.

---

## Part 3 — Add or change a project

1. Open `data.js`.
2. Copy an existing project block (from `{` to `},`) and change the fields.
   The comment at the top of the file explains every field.
3. Upload the new `data.js` to the repo (Add file → Upload files, same name replaces it).
4. The site updates in a minute or two.


### Before/after slider

Hands of Fate has a `compare` block in `data.js`. It gives the card a second page ("The December
redesign") with a slider and one button per screen.
Its pictures are in `hof-before-after/img/`, two per screen (`plan_before.webp`, `plan_after.webp`).
Any original game can have one: copy the `compare` block and point `folder` at its pictures.

The `hof-before-after` folder is also a page of its own, at
https://samin2o35.github.io/hof-before-after/ (the itch.io devlog links to it). Keep its name.

---

## Part 4 — Client builds and the password

This site is public, so it **never shows the itch.io password or links to the
restricted client builds**. Instead, the "Systems" section says builds are available privately.

Put the restricted links and the password only in the **portfolio description you
submit to each school** (RIT asks for one). Before you do:

1. **Change the password from `123`** to something longer.
2. Open a few client pages in a private browser window and check the builds actually
   play. The Google / AdWords network builds can show a blank screen outside an ad network.

---

## Part 5 — Connect it everywhere

- **CV header:** add `samin2o35.github.io`.
- **itch.io profile:** add it as a link.
- **GitHub profile README:** add a "Portfolio" link at the bottom.
- **LinkedIn:** Featured section → add link.
- **Applications:** it's the portfolio link for RIT, and CMU's required "portfolio as a website".
