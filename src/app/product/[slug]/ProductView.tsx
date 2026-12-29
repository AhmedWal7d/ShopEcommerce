'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import type { Product } from '@/data/products'
import { addToCart, toggleWishlist, type RootState } from '@/store/shop'
import { egp } from '@/lib/format'
import Stars from '@/components/Stars'
import ProductCard from '@/components/ProductCard'

export default function ProductView({ product, related }: { product: Product; related: Product[] }) {
  const dispatch = useDispatch()
  const wished = useSelector((s: RootState) => s.shop.wishlist.includes(product.slug))
  const [image, setImage] = useState(0)
  const [size, setSize] = useState(product.sizes[0])
  const [color, setColor] = useState(product.colors[0]?.name ?? 'افتراضي')
  const [qty, setQty] = useState(1)
  const [added, setAdded] = useState(false)

  const soldOut = product.stock <= 0
  const catLabel = product.cat === 'women' ? 'نسائي' : 'رجالي'

  function add() {
    if (soldOut) return
    dispatch(addToCart({ slug: product.slug, size, color, qty }))
    setAdded(true)
    window.setTimeout(() => setAdded(false), 4000)
  }

  return (
    <div className="wrap py-6 sm:py-10">
      <nav className="flex flex-wrap items-center gap-1.5 text-[12.5px] text-muted" aria-label="مسار التنقل">
        <Link href="/" className="hover:text-ink">الرئيسية</Link>
        <span>/</span>
        <Link href="/shop" className="hover:text-ink">المتجر</Link>
        <span>/</span>
        <Link href={`/shop?cat=${product.cat}`} className="hover:text-ink">{catLabel}</Link>
        <span>/</span>
        <span className="text-ink">{product.name}</span>
      </nav>

      <div className="mt-5 grid gap-8 lg:grid-cols-[1.05fr_1fr] lg:gap-12">
        {/* المعرض */}
        <div>
          <div className="relative aspect-[4/5] overflow-hidden rounded-[12px] border border-line bg-sand">
            <Image
              src={product.images[image]}
              alt={product.name}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
          {product.images.length > 1 && (
            <div className="mt-3 flex gap-2 overflow-x-auto no-scrollbar">
              {product.images.map((src, i) => (
                <button
                  key={src}
                  onClick={() => setImage(i)}
                  aria-label={`صورة ${i + 1}`}
                  aria-current={i === image}
                  className={`relative h-20 w-16 shrink-0 overflow-hidden rounded-md border transition-colors ${
                    i === image ? 'border-accent' : 'border-line hover:border-muted'
                  }`}
                >
                  <Image src={src} alt="" fill sizes="64px" className="object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* التفاصيل */}
        <div>
          <p className="text-[12px] uppercase tracking-wide text-muted">{product.sub}</p>
          <h1 className="mt-2 text-[24px] leading-snug sm:text-[28px]">{product.name}</h1>

          <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-[13px] text-muted">
            <Stars value={product.rating} count={product.ratingCount} />
            <span>اشتراه {product.sold} عميل</span>
            <span className={product.stock > 0 ? 'text-accent' : 'text-sale'}>
              {product.stock > 0 ? (product.stock < 20 ? `آخر ${product.stock} قطع` : 'متوفر') : 'غير متوفر حاليًا'}
            </span>
          </div>

          <p className="mt-5 text-[26px] font-semibold">{egp(product.price)}</p>
          <p className="mt-1 text-[12.5px] text-muted">السعر شامل الضريبة — الدفع عند الاستلام</p>

          <p className="mt-5 text-[14.5px] leading-8 text-muted">{product.desc}</p>

          {/* اللون */}
          <div className="mt-6">
            <div className="flex items-center justify-between">
              <span className="text-[13px] font-medium">اللون</span>
              <span className="text-[12.5px] text-muted">{color}</span>
            </div>
            <div className="mt-2 flex flex-wrap gap-2">
              {product.colors.map((c) => (
                <button
                  key={c.name}
                  onClick={() => setColor(c.name)}
                  className={`flex items-center gap-2 rounded-full border px-3 py-1.5 text-[12.5px] transition-colors ${
                    color === c.name ? 'border-accent bg-accent-soft text-accent-ink' : 'border-line hover:border-muted'
                  }`}
                >
                  <span className="h-3.5 w-3.5 rounded-full border border-black/10" style={{ background: c.hex }} />
                  {c.name}
                </button>
              ))}
            </div>
          </div>

          {/* المقاس */}
          <div className="mt-5">
            <div className="flex items-center justify-between">
              <span className="text-[13px] font-medium">المقاس</span>
              <span className="text-[12.5px] text-muted">جدول المقاسات في الأسفل</span>
            </div>
            <div className="mt-2 flex flex-wrap gap-2">
              {product.sizes.map((s) => (
                <button
                  key={s}
                  onClick={() => setSize(s)}
                  className={`min-w-11 rounded-md border px-3 py-1.5 text-[13px] transition-colors ${
                    size === s ? 'border-ink bg-ink text-white' : 'border-line hover:border-ink'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          {/* الكمية والإضافة */}
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <div className="flex h-[46px] items-center rounded-lg border border-line bg-surface">
              <button
                onClick={() => setQty((v) => Math.max(1, v - 1))}
                className="grid h-full w-10 place-items-center text-muted hover:text-ink"
                aria-label="تقليل الكمية"
              >
                −
              </button>
              <span className="w-9 text-center text-[14px] font-medium">{qty}</span>
              <button
                onClick={() => setQty((v) => Math.min(10, v + 1))}
                className="grid h-full w-10 place-items-center text-muted hover:text-ink"
                aria-label="زيادة الكمية"
              >
                +
              </button>
            </div>

            <button onClick={add} disabled={soldOut} className="btn btn-primary h-[46px] flex-1 min-w-[180px]">
              {soldOut ? 'غير متوفر حاليًا' : added ? 'تمت الإضافة إلى السلة ✓' : 'أضف إلى السلة'}
            </button>

            <button
              onClick={() => dispatch(toggleWishlist(product.slug))}
              aria-label="إضافة للمفضلة"
              aria-pressed={wished}
              className={`grid h-[46px] w-[46px] place-items-center rounded-lg border transition-colors ${
                wished ? 'border-accent bg-accent-soft text-accent' : 'border-line hover:border-ink'
              }`}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill={wished ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.7">
                <path d="M12 20s-7-4.35-7-9.5A4.5 4.5 0 0 1 12 7a4.5 4.5 0 0 1 7 3.5C19 15.65 12 20 12 20Z" />
              </svg>
            </button>
          </div>

          {added && (
            <div className="mt-3 flex items-center justify-between gap-3 rounded-lg bg-accent-soft px-4 py-3 text-[13px] text-accent-ink">
              <span>تمت إضافة {qty} × {product.name} (مقاس {size}) إلى السلة.</span>
              <Link href="/cart" className="font-medium underline">
                عرض السلة
              </Link>
            </div>
          )}

          {/* معلومات التوصيل */}
          <ul className="mt-6 space-y-2.5 border-t border-line pt-5 text-[13px] text-muted">
            <li className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              توصيل ٢ — ٥ أيام عمل لكل محافظات مصر، والشحن مجاني للطلبات فوق ١٥٠٠ ج.م.
            </li>
            <li className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              استبدال أو إرجاع خلال ١٤ يومًا من الاستلام بشرط عدم الاستخدام.
            </li>
            <li className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              الدفع عند الاستلام نقدًا لمندوب الشحن.
            </li>
          </ul>

          {/* المواصفات */}
          <div className="mt-6 rounded-[10px] border border-line bg-surface">
            <h2 className="border-b border-line px-4 py-3 text-[14px] font-medium">المواصفات</h2>
            <dl className="divide-y divide-line text-[13.5px]">
              {product.specs.map(([k, v]) => (
                <div key={k} className="flex items-center justify-between gap-4 px-4 py-2.5">
                  <dt className="text-muted">{k}</dt>
                  <dd className="text-left">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-16">
          <h2 className="text-[20px] sm:text-[22px]">قد يعجبك أيضًا</h2>
          <div className="mt-5 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {related.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
