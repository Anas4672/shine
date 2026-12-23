# Shine Restaurant — Interactive 3D Demo Website

A mobile-first React + Vite + Three.js (`@react-three/fiber`) + GSAP ScrollTrigger demo website built for **Shine Restaurant**, a Tamil Nadu family restaurant.

## Quick Customization (1 File)
Edit `src/data/restaurantData.js` to change the restaurant name, phone/WhatsApp number, Instagram handle, address, opening hours, categories, Tamil & English dish names, ₹ prices, and dish images in minutes.

## Local Development
```bash
npm install
npm run dev
```

## Production Build
```bash
npm run build
npm run preview
```

## Deployment
Only the `dist/` build output should be published (never publish `.git`, `.env`, or `src/`).

- **Netlify**: Connect repo or drag-and-drop `dist/`. `netlify.toml` and `public/_headers` configure build, SPA routing, and security headers automatically.
- **Vercel**: Connect repo or run `vercel --prod`. `vercel.json` configures build, headers, and rewrites.
- **Cloudflare Pages**: Build command `npm run build`, output directory `dist`. `public/_headers` applies CSP, HSTS, and asset caching headers automatically.
