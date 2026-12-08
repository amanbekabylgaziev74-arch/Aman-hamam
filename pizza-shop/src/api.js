import axios from 'axios'

// Your MockAPI project URL, e.g. https://abc123.mockapi.io/api/v1
// Set it in a .env file (see .env.example). If it's missing, the app
// reads the JSON files in public/mock/ instead, so it still works offline.
export const API_URL = import.meta.env.VITE_API_URL
export const USING_MOCKAPI = Boolean(API_URL)

// One shared axios instance: every request uses this base URL and timeout.
export const api = axios.create({
  baseURL: API_URL || '/mock',
  timeout: 8000,
})

// MockAPI:  GET /pizzas         Local:  GET /mock/pizzas.json
export const resourceUrl = (resource) =>
  USING_MOCKAPI ? `/${resource}` : `/${resource}.json`

// Send a finished order. MockAPI stores it in the "orders" resource.
export async function createOrder(order) {
  if (!USING_MOCKAPI) {
    // No server to save to: pretend, after a short wait.
    await new Promise((r) => setTimeout(r, 600))
    return { id: String(Date.now()), ...order }
  }
  const { data } = await api.post('/orders', order)
  return data
}
