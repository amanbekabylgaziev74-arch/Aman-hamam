import { useEffect, useMemo, useState } from 'react'
import PizzaCard from './components/PizzaCard.jsx'
import Cart from './components/Cart.jsx'
import { CheckerIcon, FlameIcon, LeafIcon, ScooterIcon, SliceIcon } from './components/Icons.jsx'
import useMockApi from './hooks/useMockApi.js'
import useDebounce from './hooks/useDebounce.js'
import { CATEGORIES, priceFor } from './data.js'
import { IMAGES } from './images.js'

const FEATURES = [
  { title: 'Stone oven', text: 'Baked at 400°C for a crisp, airy crust.', image: IMAGES.oven, Icon: FlameIcon },
  { title: 'Fast delivery', text: 'Hot at your door in 30 minutes. Free over $30.', image: IMAGES.delivery, Icon: ScooterIcon },
  { title: 'Fresh daily', text: 'Dough and sauce made in-house every morning.', image: IMAGES.fresh, Icon: LeafIcon },
]

const STORAGE_KEY = 'pizza-shop-cart'

export default function App() {
  const [category, setCategory] = useState('All')
  const [query, setQuery] = useState('')
  const [cartOpen, setCartOpen] = useState(false)
  const [cart, setCart] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY)) ?? []
    } catch {
      return []
    }
  })

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cart))
  }, [cart])

  // Wait until typing pauses before asking the server.
  const search = useDebounce(query.trim())

  // Ask MockAPI for pizzas. It filters on the server, e.g. GET /pizzas?category=Meat&name=pep
  const {
    data: pizzas,
    loading,
    error,
    reload,
  } = useMockApi('pizzas', {
    ...(category !== 'All' && { category }),
    ...(search && { name: search }),
  })

  // Filter again on our side: a no-op with MockAPI, and needed for the offline JSON file.
  const visible = useMemo(
    () =>
      pizzas.filter(
        (p) =>
          (category === 'All' || p.category === category) &&
          p.name.toLowerCase().includes(search.toLowerCase()),
      ),
    [pizzas, category, search],
  )

  const count = cart.reduce((n, i) => n + i.qty, 0)

  const addToCart = (pizza, size) => {
    const key = `${pizza.id}-${size}`
    setCart((prev) => {
      const existing = prev.find((i) => i.key === key)
      if (existing) return prev.map((i) => (i.key === key ? { ...i, qty: i.qty + 1 } : i))
      return [...prev, { key, name: pizza.name, imageUrl: pizza.imageUrl, size, price: priceFor(pizza, size), qty: 1 }]
    })
  }

  const changeQty = (key, delta) =>
    setCart((prev) =>
      prev.map((i) => (i.key === key ? { ...i, qty: i.qty + delta } : i)).filter((i) => i.qty > 0),
    )

  return (
    <>
      {/* ---------- Top bar ---------- */}
      <header className="topbar">
        <a href="#" className="logo">
          <span className="logo-badge"><SliceIcon size={26} /></span>
          Aman Pizza
        </a>
        <nav>
          <a href="#menu">Menu</a>
          <a href="#about">About</a>
          <button className="cart-btn" onClick={() => setCartOpen(true)}>
            Cart {count > 0 && <span className="badge">{count}</span>}
          </button>
        </nav>
      </header>

      {/* ---------- Hero: big title + round pizza on a checkerboard ---------- */}
      <section className="hero">
        <div className="hero-checker left" aria-hidden="true" />
        <div className="hero-checker right" aria-hidden="true" />

        <p className="eyebrow">Fresh from the oven</p>
        <h1 className="hero-title">Aman Pizza</h1>

        <div className="hero-stage">
          {/* Text running around the pizza, drawn on an SVG circle */}
          <svg className="ring-text" viewBox="0 0 200 200" aria-hidden="true">
            <defs>
              <path id="ring" d="M100,100 m-88,0 a88,88 0 1,1 176,0 a88,88 0 1,1 -176,0" />
            </defs>
            <text>
              <textPath href="#ring">
                PIZZA KITCHEN • HOT &amp; FRESH • PIZZA KITCHEN • HOT &amp; FRESH •
              </textPath>
            </text>
          </svg>

          <div className="hero-pizza">
            <img src={IMAGES.heroPizza} alt="A whole pepperoni pizza" />
          </div>

          <div className="sticker sticker-a">
            <FlameIcon size={34} />
            <span>Stone<br />baked</span>
          </div>
          <div className="sticker sticker-b">
            <span className="big">30</span>
            <span>min<br />delivery</span>
          </div>
        </div>

        <a href="#menu" className="btn btn-dark big">Order now</a>
      </section>

      <div className="checker-strip" aria-hidden="true" />

      {/* ---------- Menu ---------- */}
      <main id="menu" className="menu-section">
        <div className="container">
          <div className="section-head">
            <h2 className="display">The menu</h2>
            <p>Hand-stretched, stone-baked, topped generously. Pick your size and dig in.</p>
          </div>

          <div className="toolbar">
            <div className="chips">
              {CATEGORIES.map((c) => (
                <button
                  key={c}
                  className={c === category ? 'chip active' : 'chip'}
                  onClick={() => setCategory(c)}
                >
                  {c}
                </button>
              ))}
            </div>
            <input
              className="search"
              type="search"
              placeholder="Search pizza…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>

          {error ? (
            <div className="empty">
              <p>Couldn't load the menu: {error}</p>
              <button className="btn" onClick={reload}>Try again</button>
            </div>
          ) : loading ? (
            <div className="grid">
              {Array.from({ length: 4 }, (_, i) => (
                <div key={i} className="card skeleton" aria-hidden="true" />
              ))}
            </div>
          ) : visible.length === 0 ? (
            <p className="empty">No pizzas match your search.</p>
          ) : (
            <div className="grid">
              {visible.map((p) => (
                <PizzaCard key={p.id} pizza={p} onAdd={addToCart} />
              ))}
            </div>
          )}
        </div>
      </main>

      {/* ---------- Big statement with little icons in the text ---------- */}
      <section className="statement">
        <div className="container">
          <p>
            {/* nowrap keeps each icon on the same line as the word next to it */}
            We bake for hungry <span className="nowrap">neighbours <SliceIcon size={44} /></span> who want{' '}
            <span className="nowrap"><CheckerIcon size={30} /> real pizza,</span> made{' '}
            <span className="nowrap">fresh <FlameIcon size={44} /></span> every single{' '}
            <span className="nowrap">day <LeafIcon size={44} /></span>
          </p>
        </div>
      </section>

      {/* ---------- Why us: sticker cards on a pizza photo ---------- */}
      <section id="about" className="features" style={{ backgroundImage: `url(${IMAGES.closeUp})` }}>
        <div className="container">
          <h2 className="display light">Every slice, <u>made right</u></h2>
          <div className="feature-grid">
            {FEATURES.map(({ title, text, image, Icon }) => (
              <div key={title} className="feature">
                <img src={image} alt={title} loading="lazy" />
                <div className="feature-body">
                  <span className="feature-icon"><Icon size={34} /></span>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="checker-strip dark" aria-hidden="true" />

      <footer className="footer">
        <div className="footer-logo">Aman Pizza</div>
        <p>Open daily 10:00–23:00 · © {new Date().getFullYear()}</p>
      </footer>

      <Cart
        open={cartOpen}
        items={cart}
        onClose={() => setCartOpen(false)}
        onChangeQty={changeQty}
        onClear={() => setCart([])}
      />
    </>
  )
}
