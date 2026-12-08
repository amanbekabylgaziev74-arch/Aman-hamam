import { useCallback, useEffect, useState } from 'react'
import axios from 'axios'
import { api, resourceUrl, USING_MOCKAPI } from '../api.js'

// Loads a list from MockAPI with axios.
// Usage: const { data, loading, error, reload } = useMockApi('pizzas', { category: 'Meat' })
export default function useMockApi(resource, params = {}) {
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [reloadKey, setReloadKey] = useState(0)

  // Objects are new on every render, so compare params as text instead.
  const paramsKey = JSON.stringify(params)

  useEffect(() => {
    // Lets us cancel this request if params change before it finishes.
    const controller = new AbortController()
    setLoading(true)
    setError(null)

    api
      .get(resourceUrl(resource), {
        // Static JSON files can't filter, so only send params to MockAPI.
        params: USING_MOCKAPI ? JSON.parse(paramsKey) : undefined,
        signal: controller.signal,
      })
      .then((res) => setData(res.data))
      .catch((err) => {
        if (axios.isCancel(err)) return
        // MockAPI answers 404 when a filter matches nothing: treat as empty.
        if (USING_MOCKAPI && err.response?.status === 404) {
          setData([])
          return
        }
        setError(err.message || 'Something went wrong')
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false)
      })

    return () => controller.abort()
  }, [resource, paramsKey, reloadKey])

  const reload = useCallback(() => setReloadKey((k) => k + 1), [])

  return { data, loading, error, reload }
}
