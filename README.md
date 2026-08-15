# Augur & Oak

Custom furniture, fitted cabinets, and home theater audio — React SPA.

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
    categories.js

  services/                   data-access layer — the only place that "fetches"
    productService.js           fetchProducts, filterProducts
    quoteService.js             submitQuoteRequest

  validation/                 form rules, decoupled from any component
    quoteValidation.js         react-hook-form rule objects, step field map

  store/
    cartStore.js               zustand store — state only, no derived values

  hooks/                      stateful logic, reusable across components
    useCart.js                  cart selectors/derived values (count, subtotal)
    useCatalogFilter.js         category + search filtering
    useProductSelection.js      finish/size/qty/gallery state + add-to-cart
    useQuoteWizardSteps.js      step navigation for the wizard
    useFileAttachments.js       file picker state
    useQuoteSubmit.js           wraps quoteService, exposes status/reference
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

## Run it
```bash
npm install
npm run dev
```

Build for production:
```bash
npm run build
```
