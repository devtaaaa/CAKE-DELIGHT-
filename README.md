# CAKE-DELIGHT-

**CAKE DELIGHT** — A production-quality, mobile-first Next.js e-commerce website for a 100% eggless, homemade bakery in Haridwar, Uttarakhand, India.

## Features
- **3D Layered Hero Experience** featuring the brand's transparent baker portrait, floating 3D cake, cream swirls, cake crumbs, golden particles, and warm bakery kitchen backdrop.
- **12-Occasion Celebration Slider** & **Smart 6-Filter Cake Discovery** (`/shop`).
- **35+ Flavour Catalogue** across Classic, Premium, Indian Special, and Seasonal groups with owner-toggleable availability.
- **Full Product Customization Engine** (`/product/[slug]`): Weight (`1–5 LB`), Tiers (`Single / Two / Three Tier`), Flavours, Custom Message & Name, Colours, Decoration Styles, Themes, Photo Reference preview, Celebration Add-ons, Delivery Info, and Live Price Calculation.
- **Persistent Cart & WhatsApp Order Checkout** (`/cart`): LocalStorage persistence, edit-in-place customization, and URL-encoded `https://wa.me/...` order summaries.
- **15 Full App Router Pages**: `/`, `/shop`, `/birthday-cakes`, `/anniversary-cakes`, `/wedding-cakes`, `/designer-cakes`, `/custom-cakes`, `/product/[slug]`, `/cart`, `/about`, `/contact`, `/faq`, `/delivery`, `/privacy-policy`, `/terms`.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the website.

## Owner Configuration
- **WhatsApp Number & Instagram Handle**: Update `src/data/siteConfig.ts`.
- **Pricing, Weights, Tiers & Add-ons**: Update `src/data/pricing.ts`.
- **Flavours & Availability**: Update `src/data/flavours.ts`.
- **Products Catalog**: Update `src/data/products.ts`.
