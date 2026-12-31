# etrotronic website

A responsive React and Vite website for the etrotronic digital product studio.

## Run locally

```sh
npm install
npm run dev
```

Run `npm run build` to create the production site in `dist/`. Use `npm run preview` to preview that build locally.

## Edit the website

- `src/data.js` contains contact details, services, client names and logos, and company highlights.
- `src/components/` contains the page sections and brand mark.
- `src/styles.css` contains the responsive layout and visual styles.
- `public/images/` contains the locally hosted stock imagery.
- `public/clients/` contains the existing client logos.
- `public/brand-mark.svg` is the browser icon.

The contact form opens the visitor’s email application with a prefilled message. Update the email, phone and Facebook values in `src/data.js` if the business contact details change.

## Image sources

Stock images are from Unsplash:

- [Circuit board](https://images.unsplash.com/photo-1518770660439-4636190af475) — `circuitry.jpg`
- [Development workspace](https://images.unsplash.com/photo-1555066931-4365d14bab8c) — `code.jpg`
- [Design workspace](https://images.unsplash.com/photo-1558655146-d09347e92766) — `design.jpg`
- [Office interior](https://images.unsplash.com/photo-1497366754035-f200968a6e72) — `studio.jpg`

## Hero illustration

The original isometric processor illustration is saved in `public/images/technology-core.svg`. Regenerate it with `python3 scripts/generate-technology-art.py`.
