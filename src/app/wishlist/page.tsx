'use client'

import Link from 'next/link'
import { useSelector } from 'react-redux'
import { type RootState } from '@/store/shop'
import { useHydrated } from '@/lib/useHydrated'
import ProductCard from '@/components/ProductCard'
import EmptyState from '@/components/EmptyState'

export default function WishlistPage() {
  const hydrated = useHydrated()
  const { wishlist, products } = useSelector((s: RootState) => s.shop)
  const items = products.filter((p) => wishlist.includes(p.slug))

  if (!hydrated) {
    return <div className="wrap py-16 text-center text-[14px] text-muted">جارٍ تحميل المفضلة…</div>
  }

  return (
    <div className="wrap py-8 sm:py-10">
      <div className="flex items-end justify-between gap-4">
        <div>
          <h1 className="text-[26px] sm:text-[30px]">المفضلة</h1>
          <p className="mt-2 text-[14px] text-muted">{items.length} قطعة محفوظة</p>
        </div>
        {items.length > 0 && (
          <Link href="/shop" className="text-[13px] text-accent hover:underline">
            متابعة التسوق ←
          </Link>
        )}
      </div>

      {items.length === 0 ? (
        <div className="mt-6">
          <EmptyState
            icon="heart"
            title="لم تحفظ أي قطعة بعد"
            text="اضغط على القلب في أي منتج لتحفظه هنا وترجع له لاحقًا."
            action="تصفّح المتجر"
            href="/shop"
          />
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {items.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      )}
    </div>
  )
}
