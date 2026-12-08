// Shop settings. The pizzas themselves now come from the API
// (MockAPI, or public/mock/pizzas.json when no API URL is set).
export const SIZES = [
  { id: 'S', label: 'Small 25cm', factor: 0.8 },
  { id: 'M', label: 'Medium 30cm', factor: 1 },
  { id: 'L', label: 'Large 35cm', factor: 1.3 },
]

export const CATEGORIES = ['All', 'Classic', 'Meat', 'Veggie', 'Spicy']

export const DELIVERY_FEE = 2.5
export const FREE_DELIVERY_FROM = 30

export const formatPrice = (n) => `$${n.toFixed(2)}`

// `pizza.price` is the medium price; other sizes are scaled from it.
export const priceFor = (pizza, sizeId) => {
  const size = SIZES.find((s) => s.id === sizeId)
  return Math.round(pizza.price * size.factor * 2) / 2
}
