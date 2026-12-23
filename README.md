# ShineBoldBeauty website

React + Vite multi-page beauty storefront based on the ShineBoldBeauty Brand Presentation.

## Brand direction

- Core offer: lashes and luxurious wigs
- Brand promise: “Client First, Beauty Always.”
- Voice: feminine, confident, friendly, elegant, welcoming, and empowering
- Palette: brown `#2C190F`, pink `#FADADD`, cream `#FEF4E7`, and white
- Type: Noto Serif Display for headlines and Google Sans Flex for body copy
- Photography: inclusive, elegant beauty portraits with editorial crops

## Project structure

```text
public/assets/       Local brand files, fonts, icons, and photography
src/App.jsx          Routes and shared site layout
src/main.jsx         React entry point
src/pages/           Home, shop, lashes, wigs, story, contact, account pages
src/components/
  layout/            Header and footer
  sections/          Hero, collection cards, and brand story
  ui/                Reusable interface pieces
src/data/            Collection content and image helper
src/styles/          Site-wide design and responsive rules
```

Run `npm install`, then `npm run dev` to start the local website. Lashes and Wigs have multi-image galleries with category-specific lash and wig stock photography for visual inspiration. These photos are not ShineBoldBeauty inventory; replace them with approved brand campaign and product images before production. No catalog names, prices, product options, contact details, final logo artwork, or commerce integrations were supplied, so the pages do not invent them. See [BRAND_ASSETS_NEEDED.md](./BRAND_ASSETS_NEEDED.md) for image credits, the photo brief, and remaining store requirements.
