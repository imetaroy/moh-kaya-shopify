# 🇸🇬 Moh Kaya Shopify Storefront Showcase & Section

Welcome to the custom, high-converting interactive frontend designed for **Moh Kaya** (`mohkaya.com`). This project contains:
1. **Interactive Showcase & Spreader Game (Local Preview)**: A premium, stand-alone, animated landing page showcasing the brand story, verified reviews, ingredients spotlight, and a click-and-drag "Perfect Toast" spreader simulator that rewards users with a promo code.
2. **Production-Ready Shopify Custom Section (`moh-kaya-showcase.liquid`)**: An Online Store 2.0 compatible, theme-ready Liquid file. You can drag and drop this section directly into your Shopify theme, configure colors, headings, and select three Shopify products to build an AJAX-enabled interactive "Mix and Match Bundle Builder".

---

## 📂 Project Directory Structure

```
moh-kaya-shopify/
├── index.html                         # Local interactive preview
├── index.css                          # Central CSS variable tokens, luxury layouts, animations
├── app.js                             # Interactive features (spreader game, bundle builders, reveals)
├── assets/                            # Ultra-premium AI generated food assets (no placeholders)
│   ├── moh_kaya_classic.png           # Emerald Pandan Kaya Jam Jar
│   ├── moh_kaya_golden.png            # Toasted Caramel Kaya Jam Jar
│   └── moh_kaya_toast_spread.png      # High-end shokupan toast visual
└── sections/
    └── moh-kaya-showcase.liquid       # Drop-in Shopify Liquid theme section with full editor schema
```

---

## ⚡ Quick Start: Local Interactive Preview

To run the interactive desktop/mobile showcase and test the "Toast Spreader" game locally:

### Option 1: Double-click `index.html`
Simply navigate to `/Users/prasant/.gemini/antigravity/scratch/moh-kaya-shopify` and double-click `index.html` to open it in your browser.

### Option 2: Run a Local Dev Server (Recommended)
Running a local server ensures smooth loading of local assets and proper API simulations.

In your terminal, navigate to the project directory and spin up a lightweight server:
```bash
# Using Python (standard on macOS)
python3 -m http.server 8000

# Using Node.js (if installed)
npx http-server
```
Open **`http://localhost:8000`** in your web browser to enjoy the gorgeous experience!

---

## 🛒 Shopify Deployment Instructions

To deploy the customizable showcase bundle builder on your live Shopify store (compatible with Shopify Online Store 2.0 themes like *Dawn*):

### Step 1: Upload the Section File
1. In your Shopify Admin, go to **Online Store > Themes**.
2. Click the three dots `...` next to your active theme and select **Edit Code**.
3. Under the **Sections** folder on the left pane, click **Add a new section**.
4. Name the section: `moh-kaya-showcase` (ensure it saves as `moh-kaya-showcase.liquid`).
5. Open `/Users/prasant/.gemini/antigravity/scratch/moh-kaya-shopify/sections/moh-kaya-showcase.liquid` in a text editor.
6. Copy the entire contents of that file and paste it into the new Shopify section file. Click **Save**.

### Step 2: Configure inside the Shopify Theme Editor (Customizer)
1. Go back to your Shopify Theme page and click **Customize**.
2. Navigate to the page where you'd like to place the block (e.g., Home Page, Custom Landing Page).
3. On the left panel, click **Add section** and search for **"Moh Kaya Showcase"**.
4. Select the section to open its settings pane on the right:
   - **Colors**: Customize the Emerald, Caramel, Cream, and Sage color tokens to match your store branding.
   - **Hero Text**: Set your custom high-converting headers, descriptions, and badges.
   - **Slot Products**: Map the three slot selectors to your actual Shopify products (*Moh Kaya Classic Pandan*, *Moh Kaya Golden Caramel*, and *Moh Kaya Fleur de Sel*).
5. Click **Save** in the top right corner!

### Step 3: AJAX Cart Compatibility
The section has a built-in AJAX Cart connector that submits selections to `/cart/add.js`. It automatically triggers a standard Shopify event `cart:updated`. Modern themes like Dawn will immediately refresh the sliding drawer to show the newly added items!

---

## ✨ Features Implemented
* **Luxury Design System**: Built with harmonic Southeast Asian colors, serif headings (`Playfair Display`), clean geometric elements, and glassmorphism.
* **Smooth Micro-Animations**: Employs an `IntersectionObserver` to trigger fade-ins as users scroll, plus parallax hovering.
* **Toast Spreader Simulator**: A dynamic, responsive Canvas widget that tracks pointer movements, lets customers spread their Kaya Jam, drag a block of butter onto the toast, and reveals the discount code `KAYALOVE10`.
* **Dynamic Bundle calculations**: Real-time pricing calculations showing custom discount badges (20% for 3 jars) in the bundle cart selector before sending items to the cart.
