# Jagadesh — Portfolio

Personal portfolio of **Rangam Jagadesh**: software engineer and Generative AI learner.
Built on the open-source [Peach Portfolio](https://github.com/lohithadamisetti123/Peach-Portfolio) template by Lohitha Damisetti (MIT).

React 19 · Vite · GSAP · Lenis

## Run it

```bash
cd jagadesh-portfolio
npm install
npm run dev        # http://localhost:5173
```

Production build:

```bash
npm run build      # outputs to dist/
npm run preview
```

## Where things live

| What | Where |
|---|---|
| All text, projects, links, skills, certificates | `src/data.js` |
| Colours and fonts | `:root` at the top of `src/styles/global.css` |
| Round avatar | `public/img/faces/jagadesh.jpg` |
| Hero cut-out (suit photo) | `public/img/stickers/lg/f000.webp` and `sm/f000.webp` |
| Contact cut-out (white shirt photo) | `public/img/stickers/lg/f001.webp` and `sm/f001.webp` |
| About stack and Journey polaroids (p01–p10 plus the first two portraits) | `public/img/photos/` |
| Round photos (loader `p09`, road walker `p10`) | `public/img/faces/` |

## Projects and links

Each project in `src/data.js` has optional `repo` (GitHub) and `live` (deployed demo) fields.
A button only appears when its link is set, so there are never dead links.

To add the TripMate AI repo, open `src/data.js`, find the `TripMate AI` entry and add:

```js
repo: 'https://github.com/RANGAM-JAGADESH/<your-repo-name>',
```

## Deploy

**Vercel / Netlify:** import the GitHub repo. Framework: Vite · Build command: `npm run build` · Output: `dist`.
After deploying, set `og:image` in `index.html` to the full URL of `img/photos/portrait-formal.jpg` so link previews show your photo.

## Privacy

Your phone number is intentionally not in this site. Keep it out of `src/data.js` and out of any résumé PDF you put in `public/`.

## License

MIT for the code (see `LICENSE`, original copyright Lohitha Damisetti). Photos in `public/img` are Jagadesh's own.
