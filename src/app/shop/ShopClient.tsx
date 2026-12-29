'use client'

import { useMemo, useState } from 'react'
import { useSelector } from 'react-redux'
import { products as seed, subs, type Product } from '@/data/products'
import { type RootState } from '@/store/shop'
import { useHydrated } from '@/lib/useHydrated'
import ProductCard from '@/components/ProductCard'
import EmptyState from '@/components/EmptyState'

type Sort = 'featured' | 'price-asc' | 'price-desc' | 'rating' | 'new'

const sortLabels: Record<Sort, string> = {
  featured: 'الأنسب',
  'price-asc': 'الأقل سعرًا',
  'price-desc': 'الأعلى سعرًا',
  rating: 'الأعلى تقييمًا',
  new: 'الأحدث',
}

export default function ShopClient({
  initialQuery,
  initialCat,
  initialSub,
  initialSort,
}: {
  initialQuery: string
  initialCat: string
  initialSub: string
  initialSort: string
}) {
  const hydrated = useHydrated()
  const stored = useSelector((s: RootState) => s.shop.products)
  const list: Product[] = hydrated ? stored : seed

  const [q, setQ] = useState(initialQuery)
  const [cat, setCat] = useState(initialCat === 'women' || initialCat === 'men' ? initialCat : 'all')
  const [sub, setSub] = useState(initialSub || 'all')
  const [sort, setSort] = useState<Sort>((initialSort as Sort) in sortLabels ? (initialSort as Sort) : 'featured')

  const subOptions = useMemo(() => {
    const pool = cat === 'all' ? list : list.filter((p) => p.cat === cat)
    return Array.from(new Set(pool.map((p) => p.sub)))
  }, [cat, list])

  const filtered = useMemo(() => {
    const term = q.trim()
    let out = list.filter((p) => {
      if (cat !== 'all' && p.cat !== cat) return false
      if (sub !== 'all' && p.sub !== sub) return false
      if (!term) return true
      const haystack = `${p.name} ${p.short} ${p.sub} ${p.desc}`.toLowerCase()
      return term
        .toLowerCase()
        .split(/\s+/)
        .every((w) => haystack.includes(w))
    })

    switch (sort) {
      case 'price-asc':
        out = out.sort((a, b) => a.price - b.price)
        break
      case 'price-desc':
        out = out.sort((a, b) => b.price - a.price)
        break
      case 'rating':
        out = out.sort((a, b) => b.rating - a.rating || b.ratingCount - a.ratingCount)
        break
      case 'new':
        out = out.sort((a, b) => b.createdAt.localeCompare(a.createdAt))
        break
      default:
        out = out.sort((a, b) => b.sold - a.sold)
    }
    return out
  }, [list, q, cat, sub, sort])

  const hasFilters = q.trim() !== '' || cat !== 'all' || sub !== 'all' || sort !== 'featured'

  function reset() {
    setQ('')
    setCat('all')
    setSub('all')
    setSort('featured')
  }

  return (
    <div className="wrap py-8 sm:py-10">
      <header>
        <h1 className="text-[26px] sm:text-[30px]">المتجر</h1>
        <p className="mt-2 text-[14px] text-muted">
          {filtered.length} قطعة متاحة من إجمالي {list.length}
        </p>
      </header>

      <div className="mt-6 rounded-[12px] border border-line bg-surface p-3 sm:p-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <label className="relative flex-1">
            <span className="pointer-events-none absolute inset-y-0 right-3 grid place-items-center text-muted">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-3.5-3.5" strokeLinecap="round" />
              </svg>
            </span>
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="ابحث بالاسم أو النوع… مثال: بلوفر"
              className="field pr-9"
              aria-label="بحث"
            />
          </label>

          <div className="flex items-center gap-2">
            <label className="text-[13px] text-muted" htmlFor="sort">
              ترتيب
            </label>
            <select
              id="sort"
              value={sort}
              onChange={(e) => setSort(e.target.value as Sort)}
              className="field h-[42px] w-auto min-w-[11rem] py-0 pl-2 text-[14px]"
            >
              {(Object.keys(sortLabels) as Sort[]).map((s) => (
                <option key={s} value={s}>
                  {sortLabels[s]}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-line pt-3">
          {[
            { id: 'all', label: 'الكل' },
            { id: 'women', label: 'نسائي' },
            { id: 'men', label: 'رجالي' },
          ].map((c) => (
            <button
              key={c.id}
              onClick={() => {
                setCat(c.id)
                setSub('all')
              }}
              className={`rounded-full px-3.5 py-1.5 text-[13px] transition-colors ${
                cat === c.id ? 'bg-ink text-white' : 'bg-sand text-ink hover:bg-line'
              }`}
            >
              {c.label}
            </button>
          ))}

          <span className="mx-1 h-4 w-px bg-line" />

          {['all', ...subOptions].map((s) => (
            <button
              key={s}
              onClick={() => setSub(s)}
              className={`rounded-full px-3.5 py-1.5 text-[13px] transition-colors ${
                sub === s ? 'bg-accent-soft text-accent-ink' : 'bg-sand text-muted hover:text-ink'
              }`}
            >
              {s === 'all' ? 'كل الأنواع' : s}
            </button>
          ))}

          {hasFilters && (
            <button onClick={reset} className="ms-auto text-[13px] text-muted underline hover:text-ink">
              مسح الفلاتر
            </button>
          )}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="mt-8">
          <EmptyState
            icon="search"
            title="لا توجد نتائج مطابقة"
            text="جرّب كلمة أبسط أو امسح الفلاتر لرؤية كل المنتجات المتاحة."
            action="مسح الفلاتر"
            href="/shop"
          />
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {filtered.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      )}
    </div>
  )
}
