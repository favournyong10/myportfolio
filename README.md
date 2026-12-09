# Favour Nyong — Social Media Portfolio

A React + Vite single-page portfolio. Editorial / luxury style.

## Run it
```bash
npm install
npm run dev
```
Then open the local URL it prints (usually http://localhost:5173).

## Build for hosting
```bash
npm run build      # outputs to /dist
npm run preview    # preview the production build
```
The `/dist` folder is a static site you can drop on Netlify, Vercel or GitHub Pages.

## Add your images / edit text
- All text lives in `src/data.js` — edit names, captions, brand copy there.
- Drop photos into `public/work/` and point to them in `src/data.js`
  (e.g. set `img: "work/tifeshub-reel.jpg"`).
- For the hero photo: add `public/work/portrait.jpg`, then in `src/App.jsx`
  (Hero section) uncomment the `<img src="work/portrait.jpg" ... />` line.

## Sections
Cover · About · Services & Skills · Brands · Case Studies (Tife's Hub,
Gifts n Boxes) · Content Portfolio · Analytics · Process · Tools · Contact
