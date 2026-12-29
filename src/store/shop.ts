'use client'

import { configureStore, createSlice, PayloadAction } from '@reduxjs/toolkit'
import { products as seed, type Product } from '@/data/products'

export const SHIPPING_FEE = 60
export const FREE_SHIPPING_FROM = 1500
export const STORAGE_KEY = 'naseej-store-v1'

export type CartLine = { slug: string; size: string; color: string; qty: number }

export type OrderStatus = 'new' | 'processing' | 'shipped' | 'delivered' | 'canceled'

export type OrderItem = {
  slug: string
  name: string
  price: number
  qty: number
  size: string
  color: string
  image: string
}

export type Customer = {
  name: string
  phone: string
  city: string
  address: string
  notes?: string
}

export type Order = {
  id: string
  createdAt: string
  customer: Customer
  items: OrderItem[]
  subtotal: number
  shipping: number
  total: number
  payment: 'cod'
  status: OrderStatus
}

export type ShopState = {
  products: Product[]
  cart: CartLine[]
  wishlist: string[]
  orders: Order[]
  hydrated: boolean
}

const initialState: ShopState = {
  products: seed,
  cart: [],
  wishlist: [],
  orders: [],
  hydrated: false,
}

const sameLine = (l: CartLine, p: { slug: string; size: string; color: string }) =>
  l.slug === p.slug && l.size === p.size && l.color === p.color

const shopSlice = createSlice({
  name: 'shop',
  initialState,
  reducers: {
    hydrate(state, action: PayloadAction<Partial<ShopState>>) {
      const p = action.payload
      if (Array.isArray(p.products) && p.products.length) state.products = p.products
      if (Array.isArray(p.cart)) state.cart = p.cart
      if (Array.isArray(p.wishlist)) state.wishlist = p.wishlist
      if (Array.isArray(p.orders)) state.orders = p.orders
      state.hydrated = true
    },
    addToCart(state, action: PayloadAction<CartLine>) {
      const line = action.payload
      const found = state.cart.find((l) => sameLine(l, line))
      if (found) {
        found.qty = Math.min(99, found.qty + line.qty)
      } else {
        state.cart.push({ ...line, qty: Math.min(99, Math.max(1, line.qty)) })
      }
    },
    setQty(state, action: PayloadAction<CartLine>) {
      const line = action.payload
      const found = state.cart.find((l) => sameLine(l, line))
      if (!found) return
      if (line.qty <= 0) {
        state.cart = state.cart.filter((l) => !sameLine(l, line))
      } else {
        found.qty = Math.min(99, line.qty)
      }
    },
    removeLine(state, action: PayloadAction<Omit<CartLine, 'qty'>>) {
      state.cart = state.cart.filter((l) => !sameLine(l, action.payload))
    },
    clearCart(state) {
      state.cart = []
    },
    toggleWishlist(state, action: PayloadAction<string>) {
      const slug = action.payload
      state.wishlist = state.wishlist.includes(slug)
        ? state.wishlist.filter((s) => s !== slug)
        : [...state.wishlist, slug]
    },
    addOrder(state, action: PayloadAction<Order>) {
      state.orders.unshift(action.payload)
      state.cart = []
    },
    setOrderStatus(state, action: PayloadAction<{ id: string; status: OrderStatus }>) {
      const order = state.orders.find((o) => o.id === action.payload.id)
      if (order) order.status = action.payload.status
    },
    upsertProduct(state, action: PayloadAction<Product>) {
      const idx = state.products.findIndex((p) => p.slug === action.payload.slug)
      if (idx >= 0) state.products[idx] = action.payload
      else state.products.unshift(action.payload)
    },
    deleteProduct(state, action: PayloadAction<string>) {
      state.products = state.products.filter((p) => p.slug !== action.payload)
      state.cart = state.cart.filter((l) => l.slug !== action.payload)
      state.wishlist = state.wishlist.filter((s) => s !== action.payload)
    },
    resetDemo(state) {
      state.products = seed
      state.cart = []
      state.wishlist = []
      state.orders = []
    },
  },
})

export const {
  hydrate,
  addToCart,
  setQty,
  removeLine,
  clearCart,
  toggleWishlist,
  addOrder,
  setOrderStatus,
  upsertProduct,
  deleteProduct,
  resetDemo,
} = shopSlice.actions

export const store = configureStore({
  reducer: { shop: shopSlice.reducer },
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch

/* ---------- محددات مساعدة ---------- */
export const selectShop = (s: RootState) => s.shop

export function cartDetails(state: ShopState) {
  const lines = state.cart
    .map((l) => {
      const product = state.products.find((p) => p.slug === l.slug)
      return product ? { line: l, product, total: product.price * l.qty } : null
    })
    .filter((x): x is { line: CartLine; product: Product; total: number } => x !== null)
  const subtotal = lines.reduce((sum, l) => sum + l.total, 0)
  const count = lines.reduce((sum, l) => sum + l.line.qty, 0)
  const shipping = subtotal === 0 || subtotal >= FREE_SHIPPING_FROM ? 0 : SHIPPING_FEE
  return { lines, subtotal, shipping, total: subtotal + shipping, count }
}

export const ORDER_STATUS_LABEL: Record<OrderStatus, string> = {
  new: 'جديد',
  processing: 'قيد التجهيز',
  shipped: 'تم الشحن',
  delivered: 'تم التوصيل',
  canceled: 'ملغي',
}
