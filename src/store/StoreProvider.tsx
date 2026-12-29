'use client'

import { useEffect, useRef } from 'react'
import { Provider } from 'react-redux'
import { hydrate, store, STORAGE_KEY } from './shop'

export default function StoreProvider({ children }: { children: React.ReactNode }) {
  const booted = useRef(false)

  useEffect(() => {
    if (booted.current) return
    booted.current = true

    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      if (raw) {
        const saved = JSON.parse(raw)
        store.dispatch(
          hydrate({
            products: saved.products,
            cart: saved.cart,
            wishlist: saved.wishlist,
            orders: saved.orders,
          }),
        )
      } else {
        store.dispatch(hydrate({}))
      }
    } catch {
      store.dispatch(hydrate({}))
    }

    store.subscribe(() => {
      const s = store.getState().shop
      try {
        localStorage.setItem(
          STORAGE_KEY,
          JSON.stringify({
            products: s.products,
            cart: s.cart,
            wishlist: s.wishlist,
            orders: s.orders,
          }),
        )
      } catch {
        /* التخزين ممتلئ أو محظور — نتجاهل بهدوء */
      }
    })
  }, [])

  return <Provider store={store}>{children}</Provider>
}
