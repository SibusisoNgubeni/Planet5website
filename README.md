# Planet5

Planet 5: custom furniture, kitchen cabinets, wardrobes, tiling, renovations and home audio in Rustenburg and the North West. React SPA.

## Stack
- React + Vite
- react-router-dom (client-side routing)
- zustand (global cart state)
- framer-motion (page/element animation)
- react-hook-form (quote wizard validation)
- Tailwind CSS

## Architecture

Each layer has one job. Pages don't hold business logic — they compose hooks
and small presentational components.

```
src/
  App.jsx                     routes + shell
  main.jsx                    entry point, router provider
  index.css                   Tailwind + custom utilities

  data/                       static mock data (would be replaced by a real API)
    products.js
    categories.js               services, finishes, SEO descriptions
    seo.js                      site URL and service areas

  services/                   data-access layer — the only place that "fetches"
    productService.js           fetchProducts, filterProducts
    quoteService.js             submitQuoteRequest

  validation/                 form rules, decoupled from any component
    quoteValidation.js         react-hook-form rule objects, step field map

  store/
    cartStore.js               zustand store — state only, no derived values

  hooks/                      stateful logic, reusable across components
    useCart.js                  cart selectors/derived values (count)
    useCatalogFilter.js         category + search filtering
    useProductSelection.js      finish/size/qty/gallery state + add-to-cart
    useQuoteWizardSteps.js      step navigation for the wizard
    useFileAttachments.js       file picker state
    useQuoteSubmit.js           wraps quoteService, exposes status/reference
    useSeo.js                   per-route title, description, canonical, JSON-LD
    useScrollToTop.js           scroll-to-top on route change
    useTransparentOnHome.js     nav transparency behavior

  components/                 presentational only — props in, UI out
    layout/                     Nav, Footer
    cart/                       CartDrawer, CartLineItem
    catalog/                    ProductCard, CategoryFilterBar
    product/                    ImageGallery, FinishSelector, SizeSelector, QuantityStepper
    quote/                      StepIndicator, QuoteConfirmation
      steps/                     ProjectStep, DimensionsStep, ContactStep, ReviewStep
    shared/                      CategoryChips, DimensionReadout (reused across features)

  pages/                       route-level composition only
    Home.jsx
    Catalog.jsx
    ProductDetail.jsx
    QuoteForm.jsx
```

**Why it's split this way:** `data` never talks to the UI directly — it goes
through `services`, so swapping mock data for a real API only touches those
two files. `hooks` hold all state and side effects; `components` are pure
props-in/UI-out and don't know where their data comes from. `pages` just wire
a hook to a handful of components. `validation` is standalone so form rules
can be tested or reused without rendering anything.

## Content to update before launch
- `src/data/seo.js`, `index.html`, `public/sitemap.xml`, `public/robots.txt`: replace `www.planet5.co.za` with the real domain.
- `src/data/products.js`: swap the placeholder picsum photos for real project photos.
- Add phone, WhatsApp and street address to the footer and the JSON-LD in `index.html`.
- The site shows no prices: products have no price field and the cart is a quote list.

## Run it
```bash
npm install
npm run dev
```

Build for production:
```bash
npm run build
```
