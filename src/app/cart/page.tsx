'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useDispatch, useSelector } from 'react-redux'
import { cartDetails, FREE_SHIPPING_FROM, removeLine, setQty, type RootState } from '@/store/shop'
import { egp } from '@/lib/format'
import { useHydrated } from '@/lib/useHydrated'
import EmptyState from '@/components/EmptyState'

export default function CartPage() {
  const hydrated = useHydrated()
  const shop = useSelector((s: RootState) => s.shop)
  const dispatch = useDispatch()
  const { lines, subtotal, shipping, total, count } = cartDetails(shop)

  if (!hydrated) {
    return <div className="wrap py-16 text-center text-[14px] text-muted">جارٍ تحميل السلة…</div>
  }

  return (
    <div className="wrap py-8 sm:py-10">
      <h1 className="text-[26px] sm:text-[30px]">سلة المشتريات</h1>
      <p className="mt-2 text-[14px] text-muted">
        {count > 0 ? `${count} قطعة في السلة` : 'لا توجد قطع في السلة بعد'}
      </p>

      {lines.length === 0 ? (
        <div className="mt-6">
          <EmptyState
            icon="bag"
            title="سلتك فارغة"
            text="ابدأ من قسم المتجر واختر قطعة، وستظهر هنا مع المقاس واللون الذي اخترته."
            action="تسوّق الآن"
            href="/shop"
          />
        </div>
      ) : (
        <div className="mt-6 grid gap-6 lg:grid-cols-[1.6fr_1fr] lg:items-start">
          <div className="space-y-3">
            {lines.map(({ line, product, total: lineTotal }) => (
              <article
                key={`${line.slug}-${line.size}-${line.color}`}
                className="flex gap-3 rounded-[10px] border border-line bg-surface p-3 sm:gap-4 sm:p-4"
              >
                <Link
                  href={`/product/${product.slug}`}
                  className="relative h-24 w-20 shrink-0 overflow-hidden rounded-md bg-sand sm:h-28 sm:w-24"
                >
                  <Image src={product.images[0]} alt={product.name} fill sizes="96px" className="object-cover" />
                </Link>

                <div className="flex min-w-0 flex-1 flex-col">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <Link href={`/product/${product.slug}`} className="line-clamp-2 text-[14px] font-medium hover:text-accent">
                        {product.name}
                      </Link>
                      <p className="mt-1 text-[12.5px] text-muted">
                        المقاس {line.size} · {line.color}
                      </p>
                    </div>
                    <button
                      onClick={() => dispatch(removeLine({ slug: line.slug, size: line.size, color: line.color }))}
                      className="text-[12.5px] text-muted underline hover:text-sale"
                    >
                      إزالة
                    </button>
                  </div>

                  <div className="mt-auto flex items-end justify-between gap-3 pt-3">
                    <div className="flex h-9 items-center rounded-md border border-line">
                      <button
                        onClick={() =>
                          dispatch(setQty({ slug: line.slug, size: line.size, color: line.color, qty: line.qty - 1 }))
                        }
                        className="grid h-full w-8 place-items-center text-muted hover:text-ink"
                        aria-label="تقليل الكمية"
                      >
                        −
                      </button>
                      <span className="w-8 text-center text-[13.5px] font-medium">{line.qty}</span>
                      <button
                        onClick={() =>
                          dispatch(setQty({ slug: line.slug, size: line.size, color: line.color, qty: line.qty + 1 }))
                        }
                        className="grid h-full w-8 place-items-center text-muted hover:text-ink"
                        aria-label="زيادة الكمية"
                      >
                        +
                      </button>
                    </div>
                    <p className="text-[14.5px] font-semibold">{egp(lineTotal)}</p>
                  </div>
                </div>
              </article>
            ))}

            <div className="flex items-center justify-between pt-1">
              <Link href="/shop" className="text-[13px] text-accent hover:underline">
                ← متابعة التسوق
              </Link>
              <Link href="/shop" className="text-[13px] text-muted underline hover:text-ink">
                إضافة قطع أخرى
              </Link>
            </div>
          </div>

          <aside className="rounded-[10px] border border-line bg-surface p-4 sm:p-5">
            <h2 className="text-[16px] font-semibold">ملخص الطلب</h2>
            <dl className="mt-4 space-y-3 text-[14px]">
              <div className="flex items-center justify-between">
                <dt className="text-muted">الإجمالي الفرعي</dt>
                <dd>{egp(subtotal)}</dd>
              </div>
              <div className="flex items-center justify-between">
                <dt className="text-muted">الشحن</dt>
                <dd>{shipping === 0 ? 'مجاني' : egp(shipping)}</dd>
              </div>
              <div className="flex items-center justify-between border-t border-line pt-3 text-[15px] font-semibold">
                <dt>الإجمالي</dt>
                <dd>{egp(total)}</dd>
              </div>
            </dl>

            {shipping > 0 && (
              <p className="mt-3 rounded-md bg-sand px-3 py-2 text-[12.5px] text-muted">
                أضف بقيمة {egp(FREE_SHIPPING_FROM - subtotal)} للحصول على شحن مجاني.
              </p>
            )}

            <Link href="/checkout" className="btn btn-primary mt-5 w-full">
              إتمام الطلب
            </Link>
            <p className="mt-3 text-center text-[12px] text-muted">الدفع عند الاستلام — لا تُطلب بيانات بطاقة.</p>
          </aside>
        </div>
      )}
    </div>
  )
}
