# Sachin Jeans & Furniture — Multi-Category Retail Showroom Website

A complete, responsive, multi-page retail showroom web application built with React, TypeScript, Vite, and Tailwind CSS. Designed for portability so the business owner can host it on any free static hosting account and attach a custom domain.

---

## 1. Central Business Configuration (No Code Edits Required)

All showroom contact details are managed centrally in **`public/business-config.json`** (loaded automatically at runtime) with TypeScript defaults in **`src/config/businessConfig.ts`**:

- **Contact Phone Number (`phoneDisplay`)**: `+91 62680 57508`
- **WhatsApp Number (`whatsappNumber`)**: `916268057508`
- **Address (`addressLine1`, `addressLine2`)**: `Gol Bazar, Devarhat` (`गोल बाजार, देवरहट`)
- **Google Maps Query (`mapQuery`)**: `Gol Bazar, Devarhat`
- **Email (`email`)**: Blank by default (email blocks remain hidden until a real email address is configured; `.example` addresses are rejected)
- **Opening Hours (`weekdaysHours`, `sundayHours`)**: Blank by default until actual showroom hours are added

### Editing Business Details Without Changing Website Code
1. Click **Adjust Contact, WhatsApp & Address** on the Home or Contact Us page (or **Store Contact Settings** in the footer).
2. Update any field (Business Name, Tagline, Phone, WhatsApp, Email, Address, Opening Hours, or Map Query).
3. Click **Save Showroom Details** for immediate live updates, or click **Download JSON** and upload the downloaded `business-config.json` into your hosted `public/` (or root `dist/`) folder.

---

## 2. Replacing Product Images & Updating the Catalogue

All 7 departments and sample product entries live in **`src/data/catalogue.ts`**.

### To update or add products:
1. Open `src/data/catalogue.ts`.
2. Locate the `SAMPLE_PRODUCTS` array.
3. For each item:
   - Set a unique `id`
   - Update `name` to the actual product name
   - Update `brand` to the real brand / manufacturer name
   - Choose `categoryId` (`'mens-fashion'`, `'womens-fashion'`, `'watches'`, `'perfumes'`, `'accessories'`, `'furniture'`, or `'electronics'`)
   - Match `subcategory` to one of the department's `subcategories`
   - Optionally add `price: '₹2,499'` (leave omitted if price should be shared on enquiry)
   - Update `description` and `specifications` (especially model numbers for Electronics, dimensions/materials for Furniture)
   - Set `isSample: false`

### To replace product images:
1. Place real product photos (`.jpg` or `.webp`, ideally `4:3` ratio, compressed under 300 KB) inside `public/products/` (e.g., `public/products/sofa-model-a.jpg`) or `src/assets/images/`.
2. Reference them in `src/data/catalogue.ts` (e.g. `image: '/products/sofa-model-a.jpg'`).
3. The brand logo is stored at `public/assets/aistudio/Screenshot_2026_1113_115602_2a6be01e.png` and referenced in `src/data/media.ts`.

---

## 3. Deployment Instructions (Free Hosting + Custom Domain)

This project builds into static files (`npm run build` → `dist/`) and requires **no paid servers or databases**.

### Option A: GitHub Pages (Free, Automated via GitHub Actions)
1. Create a new GitHub repository and push all project files (including `.github/workflows/deploy.yml`, `public/`, and `src/`).
2. In your GitHub repository, go to **Settings → Pages**.
3. Under **Build and deployment → Source**, select **GitHub Actions**.
4. Every push to the `main` branch automatically runs type-checking, unit tests, builds `dist/` with the repository base path, copies `index.html` to `404.html` for SPA routing, and deploys live.
5. **Custom Domain**: Add your domain in **Settings → Pages → Custom domain** and add a `public/CNAME` file containing your domain name (the workflow automatically switches `VITE_BASE_PATH` to `/`).

### Option B: Vercel (Free Tier)
1. Push this repository to a GitHub account owned by the client.
2. Log in at [vercel.com](https://vercel.com) with GitHub and click **Add New → Project**.
3. Select the repository. Vercel auto-detects Vite (`Build Command: npm run build`, `Output Directory: dist`). `vercel.json` is already included for clean routing across all 10 pages.
4. Click **Deploy**.
5. **Custom Domain**: Open **Project Settings → Domains**, enter your purchased domain (e.g., `sachinjeansfurniture.com`), and add the DNS `A` / `CNAME` records shown by Vercel at your domain registrar.

### Option C: Netlify (Free Tier)
1. Connect the GitHub repository on [netlify.com](https://app.netlify.com).
2. Build command: `npm run build` | Publish directory: `dist` (`public/_redirects` is already included for SPA routing).
3. Add your custom domain under **Domain Management** and enable free automatic HTTPS.

### Option D: Cloudflare Pages (Free Tier)
1. Connect the GitHub repository in Cloudflare Dashboard → **Workers & Pages**.
2. Build command: `npm run build` | Build output directory: `dist`.

---

## 4. SEO Basics Implemented

- Semantic HTML5 landmarks (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`).
- Dynamic `<title>` and `<meta name="description">` updates when navigating across all 10 pages.
- OpenGraph (`og:title`, `og:description`, `og:type`) and Twitter Card tags in `index.html`.
- Schema.org `DepartmentStore` JSON-LD structured data in `index.html` (update the JSON-LD phone and address in `index.html` when publishing real store details).
- Descriptive `alt` attributes on all images.

---

## 5. Testing Checklist

- [ ] Verify all 10 pages load cleanly (`/`, `/about`, `/mens-fashion`, `/womens-fashion`, `/watches`, `/perfumes`, `/accessories`, `/furniture`, `/electronics`, `/contact`).
- [ ] Test subcategory filter buttons and search input on category pages.
- [ ] Click **Enquire on WhatsApp** on a product card and verify the pre-filled message reads:
  `Hello, I am interested in [Product Name] at Sachin Jeans & Furniture. Please share the price and availability.`
- [ ] Test **Adjust Contact, WhatsApp & Address** on `/contact` and confirm phone, WhatsApp links, address, and map update immediately.
- [ ] Check mobile menu drawer and layout at `390px` mobile width, tablet, and `1440px` desktop width with zero horizontal overflow.
- [ ] Run `npm run lint` and `npm run build` cleanly before deploying.
