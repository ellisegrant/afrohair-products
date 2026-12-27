# AfroRoots Hair Products

Website for AfroRoots Hair Products — built with React, Vite, and Tailwind CSS.

## Running locally

```bash
npm install
npm run dev
```

Opens at `http://localhost:5173` with hot reload.

## Before going live, edit these

- **WhatsApp number** — `src/utils/whatsapp.js`, the `WHATSAPP_NUMBER` constant.
- **Products and prices** — `src/data/products.js`. To swap a product photo, drop the image in `src/assets/products/` and update its `import` at the top of the file.
- **Testimonials** — `src/components/Testimonials.jsx` (replace placeholders with real reviews as you collect them).
- **Footer contact details** — `src/components/Footer.jsx` (email, social links).
- **Social preview image** — `index.html` (`<meta property="og:title">` section has a TODO for adding a real logo/product photo).

## Build for production

```bash
npm run build
```

Outputs static files to `dist/`, deployable to any static host (Vercel, Netlify, GitHub Pages, etc.).

## Project structure

```
src/
  components/        One file per page section
  data/               Editable content (products)
  assets/products/    Product photos
  utils/              WhatsApp link helper
  index.css           Tailwind import + brand colors/fonts (theme tokens)
```
