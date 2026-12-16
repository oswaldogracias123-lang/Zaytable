# Zaytable

3D QR digital menus for restaurants in India. Guests scan a branded table card and the menu opens in their browser, with dishes they can turn in 3D, a veg filter, and **Taste Bud**, a dish matcher that picks dishes from five taste sliders.

Built with the MERN stack: **MongoDB · Express · React (Vite + TypeScript) · Node**, plus React Three Fiber for 3D, Framer Motion and Lenis for motion, and Tailwind CSS.

## Structure

```
client/   React site (Vite). 3D scenes in src/three, sections in src/components
server/   Express API (menus, Taste Bud, enquiries) with Mongoose models
api/      Vercel serverless entry that runs the Express app
shared/   Demo menu data and Taste Bud matching, used by client and server
```

## Run locally

```bash
npm run install:all
cp server/.env.example server/.env   # set MONGODB_URI, or leave it out to use built-in demo data
npm run dev                           # API on :5050, site on :5173
```

## API

| Method | Path | What it does |
| --- | --- | --- |
| GET | `/api/menus` | List demo restaurants |
| GET | `/api/menus/:slug` | One full menu |
| POST | `/api/tastebud` | `{ spice, sweet, tangy, rich, fresh, vegOnly }` → top 3 dishes |
| POST | `/api/enquiries` | Save a demo request |
| GET | `/api/health` | Status and database mode |

Without `MONGODB_URI` the API serves the built-in menus and keeps enquiries in memory.

## Deploy on Vercel

Import this repo on Vercel; `vercel.json` sets the build. Add `MONGODB_URI` (for example a MongoDB Atlas connection string) under Project → Settings → Environment Variables so enquiries are saved.

## Credits

3D dishes: photo-scanned food from Sketchfab (via Objaverse), CC BY 4.0, credited in the site footer and `shared/menus.js`. Models are meshopt-compressed with WebP textures; menu stills live in `client/public/thumbs`.
