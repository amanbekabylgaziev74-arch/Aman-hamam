# Aman Pizza 🍕

A pizza shop website built with React + Vite.

## Features
- Menu with category filter (Classic, Meat, Veggie, Spicy) and search
- Size selection (S / M / L) with price per size
- Cart drawer with quantities, saved in `localStorage`
- Free delivery threshold and simple checkout form

## Run it
```bash
cd pizza-shop
npm install
npm run dev
```

Build for production with `npm run build`.

## Connect MockAPI
The menu is loaded with **axios** through the `useMockApi` hook.

1. Create a free project at [mockapi.io](https://mockapi.io).
2. Add a resource `pizzas` and paste the data from `public/mock/pizzas.json` (each pizza has an `imageUrl` photo).
3. Add a resource `orders` (any schema; checkout POSTs here).
4. Copy `.env.example` to `.env` and set `VITE_API_URL` to your project URL.
5. Restart `npm run dev`.

Without a `.env`, the app reads `public/mock/pizzas.json` and pretends to send orders, so it works out of the box.

## Structure
```
public/mock/
  pizzas.json          menu data (offline mock + MockAPI seed)
src/
  App.jsx              page layout, filters, cart state
  api.js               axios instance + createOrder()
  data.js              sizes, categories, price helpers
  images.js            site photos (Unsplash)
  hooks/
    useMockApi.js      GET a resource with loading / error / reload
    useDebounce.js     waits for typing to pause before searching
  components/
    PizzaCard.jsx      one menu item
    Cart.jsx           cart drawer + checkout
  index.css            styles
```
