# Dor by Sanjana (`@_dor.in_`) — Website

A clean, zero-fee static e-commerce & brand story website for **Dor by Sanjana** (Silchar, Assam), styled directly from the `@_dor.in_` dusty mauve, warm cream, and soft coral-pink logo palette.

## Pages Included
- `index.html` — Home with 3-slide Hero Carousel (Slide 1 highlights Sanjana's portrait, animated studio badge & journey), Categories, Shop-by-Filter (Search, Category, Price, Occasion, Sort), Product Grid with prices & wishlist, Story teaser, and Customer Reviews.
- `about.html` — Dedicated **Sanjana's Story** page in her own voice (*23 years old, MBA student, passion turned business*).
- `profile.html` — **Customer Profile** (saved shipping address, preferred colours, wishlist, and order history stored in browser `localStorage`).
- `contact.html` — **Contact & Custom Orders** (Instagram, Threads, WhatsApp, and custom order form).
- Slide-out **Your Bag** drawer on every page with quantity controls, personalization notes, Pan-India shipping calculation, WhatsApp checkout, and one-click Copy & DM for Instagram.

## Customizing Before Publishing
1. **Update Contact Details (`js/config.js`):** Replace `whatsappNumber`, `whatsappDisplay`, and `email` with Sanjana's real details.
2. **Update Prices or Products (`js/data.js`):** Sample launch prices in INR (`₹`) are pre-filled; edit any price, description, or add new items in `window.DOR_PRODUCTS`.
3. **Swap Sanjana's Real Photo or GIF (`js/config.js`):** Drop her photo or `.gif` into `assets/` and update `founderPortrait`.

## Hosting for Free (₹0/month)
Because this is pure HTML, CSS, and JavaScript with no backend fees:
- **Netlify Drop:** Drag and drop the `dor-by-sanjana` folder onto `app.netlify.com/drop` for an instant free live link.
- **GitHub Pages / Cloudflare Pages / Vercel:** Push this folder to a repository and enable static hosting at zero cost.
