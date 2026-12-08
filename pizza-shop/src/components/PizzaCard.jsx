import { useState } from 'react'
import { SIZES, formatPrice, priceFor } from '../data.js'

export default function PizzaCard({ pizza, onAdd }) {
  const [size, setSize] = useState('M')
  const [added, setAdded] = useState(false)

  const handleAdd = () => {
    onAdd(pizza, size)
    setAdded(true)
    setTimeout(() => setAdded(false), 900)
  }

  return (
    <article className="card">
      <div className="card-photo">
        <img src={pizza.imageUrl} alt={pizza.name} loading="lazy" />
        <span className={`tag tag-${pizza.category.toLowerCase()}`}>{pizza.category}</span>
      </div>

      <div className="card-body">
        <h3>{pizza.name}</h3>
        <p className="desc">{pizza.description}</p>

        <div className="sizes" role="radiogroup" aria-label={`Size for ${pizza.name}`}>
          {SIZES.map((s) => (
            <button
              key={s.id}
              role="radio"
              aria-checked={size === s.id}
              className={size === s.id ? 'size active' : 'size'}
              onClick={() => setSize(s.id)}
              title={s.label}
            >
              {s.id}
            </button>
          ))}
        </div>

        <div className="card-footer">
          <span className="price">{formatPrice(priceFor(pizza, size))}</span>
          <button className="btn" onClick={handleAdd}>
            {added ? 'Added ✓' : 'Add to cart'}
          </button>
        </div>
      </div>
    </article>
  )
}
