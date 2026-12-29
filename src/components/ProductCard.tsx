'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import type { Product } from '@/data/products'
import { addToCart, toggleWishlist, type RootState } from '@/store/shop'
import { egp } from '@/lib/format'
import Stars from './Stars'

export default function ProductCard({ product }: { product: Product }) {
  const dispatch = useDispatch()
  const wished = useSelector((s: RootState) => s.shop.wishlist.includes(product.slug))
  const [added, setAdded] = useState(false)

  const soldOut = product.stock <= 0

  function quickAdd() {
    if (soldOut) return
    dispatch(
      addToCart({
        slug: product.slug,
        size: product.sizes[0],
        color: product.colors[0]?.name ?? 'افتراضي',
        qty: 1,
      }),
    )
    setAdded(true)
    window.setTimeout(() => setAdded(false), 1600)
  }

  return (
    <article className="lift group relative flex flex-col overflow-hidden rounded-[10px] border border-line bg-surface">
      <Link href={`/product/${product.slug}`} className="relative block aspect-[3/4] overflow-hidden bg-sand">
        <Image
          src={product.images[0]}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
        {product.images[1] && (
          <Image
            src={product.images[1]}
            alt=""
            fill
            sizes="(max-width: 640px) 50vw, 25vw"
            className="object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          />
        )}
        <div className="absolute inset-x-0 top-0 flex items-start justify-between p-3">
          <span className="flex flex-col items-start gap-1">
            {soldOut && (
              <span className="rounded bg-white/90 px-2 py-0.5 text-[11px] font-medium text-ink">غير متوفر</span>
            )}
          </span>
        </div>
      </Link>

      <button
        onClick={() => dispatch(toggleWishlist(product.slug))}
        aria-label={wished ? 'إزالة من المفضلة' : 'إضافة للمفضلة'}
        aria-pressed={wished}
        className="absolute left-3 top-3 grid h-8 w-8 place-items-center rounded-full bg-white/90 text-ink shadow-sm transition-colors hover:bg-white"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill={wished ? '#3e5b49' : 'none'} stroke={wished ? '#3e5b49' : 'currentColor'} strokeWidth="1.7">
          <path d="M12 20s-7-4.35-7-9.5A4.5 4.5 0 0 1 12 7a4.5 4.5 0 0 1 7 3.5C19 15.65 12 20 12 20Z" />
        </svg>
      </button>

      <div className="flex flex-1 flex-col p-3.5">
        <p className="text-[11px] font-medium uppercase tracking-wide text-muted">{product.sub}</p>
        <h3 className="mt-1 line-clamp-2 text-[14px] font-medium leading-6">
          <Link href={`/product/${product.slug}`} className="hover:text-accent">
            {product.name}
          </Link>
        </h3>
        <div className="mt-1.5">
          <Stars value={product.rating} count={product.ratingCount} />
        </div>

        <div className="mt-3 flex items-end justify-between gap-2">
          <p className="text-[15px] font-semibold">{egp(product.price)}</p>
          <button
            onClick={quickAdd}
            disabled={soldOut}
            className="rounded-md border border-line px-2.5 py-1.5 text-[12px] font-medium transition-colors hover:border-ink hover:bg-ink hover:text-white disabled:cursor-not-allowed disabled:opacity-50"
          >
            {added ? 'تمت الإضافة ✓' : soldOut ? 'نفدت الكمية' : 'أضف للسلة'}
          </button>
        </div>
      </div>
    </article>
  )
}
