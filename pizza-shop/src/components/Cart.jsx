import { useState } from 'react'
import { DELIVERY_FEE, FREE_DELIVERY_FROM, SIZES, formatPrice } from '../data.js'
import { createOrder } from '../api.js'
import { IMAGES } from '../images.js'

export default function Cart({ open, items, onClose, onChangeQty, onClear }) {
  const [step, setStep] = useState('cart') // cart | checkout | done
  const [form, setForm] = useState({ name: '', phone: '', address: '' })
  const [sending, setSending] = useState(false)
  const [sendError, setSendError] = useState(null)
  const [orderId, setOrderId] = useState(null)

  const subtotal = items.reduce((sum, i) => sum + i.price * i.qty, 0)
  const delivery = subtotal === 0 || subtotal >= FREE_DELIVERY_FROM ? 0 : DELIVERY_FEE
  const total = subtotal + delivery

  const close = () => {
    if (step === 'done') setStep('cart')
    onClose()
  }

  // POST the order to MockAPI, then show the thank-you screen.
  const placeOrder = async (e) => {
    e.preventDefault()
    setSending(true)
    setSendError(null)
    try {
      const saved = await createOrder({
        customer: form,
        items: items.map(({ name, size, price, qty }) => ({ name, size, price, qty })),
        total,
        createdAt: new Date().toISOString(),
      })
      setOrderId(saved.id)
      setStep('done')
      onClear()
    } catch (err) {
      setSendError(err.message || 'Could not send your order')
    } finally {
      setSending(false)
    }
  }

  return (
    <>
      <div className={open ? 'overlay show' : 'overlay'} onClick={close} />
      <aside className={open ? 'drawer open' : 'drawer'} aria-hidden={!open}>
        <header className="drawer-head">
          <h2>{step === 'checkout' ? 'Checkout' : 'Your order'}</h2>
          <button className="icon-btn" onClick={close} aria-label="Close cart">✕</button>
        </header>

        {step === 'done' && (
          <div className="done">
            <img className="done-photo" src={IMAGES.thankYou} alt="" />
            <h3>Thank you, {form.name || 'friend'}!</h3>
            {orderId && <p className="muted">Order #{orderId}</p>}
            <p>Your pizza is in the oven. Estimated delivery: 30–40 minutes.</p>
            <button className="btn" onClick={close}>Back to menu</button>
          </div>
        )}

        {step === 'cart' && (
          <>
            {items.length === 0 ? (
              <p className="empty">Your cart is empty. Pick something tasty!</p>
            ) : (
              <ul className="cart-list">
                {items.map((i) => (
                  <li key={i.key} className="cart-item">
                    {i.imageUrl ? (
                      <img className="thumb" src={i.imageUrl} alt="" />
                    ) : (
                      <span className="thumb" />
                    )}
                    <div>
                      <strong>{i.name}</strong>
                      <span className="muted">{SIZES.find((s) => s.id === i.size).label}</span>
                    </div>
                    <div className="qty">
                      <button onClick={() => onChangeQty(i.key, -1)} aria-label="Remove one">−</button>
                      <span>{i.qty}</span>
                      <button onClick={() => onChangeQty(i.key, 1)} aria-label="Add one">+</button>
                    </div>
                    <span className="line-price">{formatPrice(i.price * i.qty)}</span>
                  </li>
                ))}
              </ul>
            )}
          </>
        )}

        {step === 'checkout' && (
          <form id="checkout" className="checkout" onSubmit={placeOrder}>
            <label>
              Name
              <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
            </label>
            <label>
              Phone
              <input required type="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
            </label>
            <label>
              Delivery address
              <textarea required rows="3" value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} />
            </label>
            <p className="muted">Payment: cash or card to the courier.</p>
            {sendError && <p className="hint">{sendError}. Please try again.</p>}
          </form>
        )}

        {step !== 'done' && items.length > 0 && (
          <footer className="drawer-foot">
            <div className="row"><span>Subtotal</span><span>{formatPrice(subtotal)}</span></div>
            <div className="row">
              <span>Delivery</span>
              <span>{delivery === 0 ? 'Free' : formatPrice(delivery)}</span>
            </div>
            {delivery > 0 && (
              <p className="hint">Add {formatPrice(FREE_DELIVERY_FROM - subtotal)} more for free delivery</p>
            )}
            <div className="row total"><span>Total</span><span>{formatPrice(total)}</span></div>
            {step === 'cart' ? (
              <button className="btn wide" onClick={() => setStep('checkout')}>Checkout</button>
            ) : (
              <div className="row gap">
                <button className="btn ghost" type="button" onClick={() => setStep('cart')}>Back</button>
                <button className="btn wide" type="submit" form="checkout" disabled={sending}>
                  {sending ? 'Sending…' : 'Place order'}
                </button>
              </div>
            )}
          </footer>
        )}
      </aside>
    </>
  )
}
