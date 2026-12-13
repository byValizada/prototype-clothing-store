# prototype-clothing-store

A one-screen product page for **byvalizada**: a cropped puffer jacket in five colours. The jackets stand on a slowly turning ring and the whole page takes the colour of the one in front. The interface is in Azerbaijani.

Live: https://byvalizada.github.io/prototype-clothing-store/

This is a prototype. The menu links, search, bag and order button do not lead anywhere yet.

## Video

A 20 second vertical promo (1080x1920, with sound). Click the cover to play it.

<a href="https://byvalizada.github.io/prototype-clothing-store/media/byvalizada-reel.mp4"><img src="public/media/byvalizada-reel-cover.jpg" width="240" alt="Play the byvalizada promo video"></a>

## Stack

React 19, TypeScript and Vite. Plain CSS, no UI or animation library.

## Run it

```bash
npm install
npm run dev
```

| Script | What it does |
|---|---|
| `npm run dev` | Development server |
| `npm run typecheck` | Type check only |
| `npm run build` | Type check and production build into `dist/` |
| `npm run preview` | Serve the production build locally |

Every push to `main` builds the page and publishes it to GitHub Pages.

## Where things are

| Path | What it is |
|---|---|
| `src/data/variants.ts` | Every colour: name, photo, page colours, prices. Start here to change the products. |
| `src/hooks/useOrbit.ts` | The ring: where each jacket stands and how it turns |
| `src/hooks/useAutoplay.ts` | Moves to the next colour every five seconds |
| `src/components/` | Navbar, story, ring, buy panel and bottom bar |
| `public/media/` | Promo video and its cover. The page itself does not load them. |
| `src/styles/style.css` | All styles, including the phone, tablet and landscape layouts |

## Behaviour

- Turn the ring with the arrow buttons, the swatches, the arrow keys, or by clicking a jacket at the back.
- Autoplay pauses while the pointer is over the page or the tab is in the background.
- Phones and tablets always show the whole page on one screen, without scrolling.
- With reduced motion switched on, the ring jumps instead of turning and autoplay is off.

## Images

The jacket photos are recoloured third-party sample images. Check their licence or replace them before commercial use.
