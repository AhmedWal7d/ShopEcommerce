'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useSelector } from 'react-redux'
import { ORDER_STATUS_LABEL, type OrderStatus, type RootState } from '@/store/shop'
import { dateTime, egp } from '@/lib/format'
import { useHydrated } from '@/lib/useHydrated'
import EmptyState from '@/components/EmptyState'

const tone: Record<OrderStatus, string> = {
  new: 'bg-accent-soft text-accent-ink',
  processing: 'bg-sand text-ink',
  shipped: 'bg-sand text-ink',
  delivered: 'bg-accent text-white',
  canceled: 'bg-[#f6e3dd] text-sale',
}

export default function OrdersPage() {
  const hydrated = useHydrated()
  const orders = useSelector((s: RootState) => s.shop.orders)

  if (!hydrated) {
    return <div className="wrap py-16 text-center text-[14px] text-muted">جارٍ تحميل الطلبات…</div>
  }

  return (
    <div className="wrap py-8 sm:py-10">
      <h1 className="text-[26px] sm:text-[30px]">طلباتي</h1>
      <p className="mt-2 text-[14px] text-muted">
        الطلبات محفوظة على هذا المتصفح — هذا متجر تجريبي بدون حساب مستخدم.
      </p>

      {orders.length === 0 ? (
        <div className="mt-6">
          <EmptyState
            icon="orders"
            title="لا توجد طلبات بعد"
            text="عند إتمام أول طلب ستجد تفاصيله هنا مع حالته ورقمه."
            action="تسوّق الآن"
            href="/shop"
          />
        </div>
      ) : (
        <ul className="mt-6 space-y-3">
          {orders.map((o) => (
            <li key={o.id} className="rounded-[10px] border border-line bg-surface p-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-[14.5px] font-medium" dir="ltr">
                    {o.id}
                  </p>
                  <p className="mt-1 text-[12.5px] text-muted">
                    {dateTime(o.createdAt)} · {o.items.reduce((n, i) => n + i.qty, 0)} قطعة
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <span className={`rounded-full px-2.5 py-1 text-[12px] ${tone[o.status]}`}>
                    {ORDER_STATUS_LABEL[o.status]}
                  </span>
                  <span className="text-[14.5px] font-semibold">{egp(o.total)}</span>
                  <Link href={`/order/${o.id}`} className="text-[13px] text-accent hover:underline">
                    التفاصيل
                  </Link>
                </div>
              </div>

              <div className="mt-3 flex gap-2 overflow-x-auto no-scrollbar">
                {o.items.map((it) => (
                  <span
                    key={`${it.slug}-${it.size}-${it.color}`}
                    className="relative h-16 w-14 shrink-0 overflow-hidden rounded bg-sand"
                  >
                    <Image src={it.image} alt="" fill sizes="56px" className="object-cover" />
                  </span>
                ))}
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
