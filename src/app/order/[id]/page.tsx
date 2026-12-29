'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useParams } from 'next/navigation'
import { useSelector } from 'react-redux'
import { ORDER_STATUS_LABEL, type RootState } from '@/store/shop'
import { dateTime, egp } from '@/lib/format'
import { useHydrated } from '@/lib/useHydrated'
import EmptyState from '@/components/EmptyState'

export default function OrderPage() {
  const params = useParams<{ id: string }>()
  const hydrated = useHydrated()
  const order = useSelector((s: RootState) => s.shop.orders.find((o) => o.id === params.id))

  if (!hydrated) {
    return <div className="wrap py-16 text-center text-[14px] text-muted">جارٍ تحميل الطلب…</div>
  }

  if (!order) {
    return (
      <div className="wrap py-8 sm:py-10">
        <EmptyState
          icon="orders"
          title="الطلب غير موجود"
          text="قد يكون هذا الطلب محفوظًا في متصفح آخر. يمكنك رؤية كل الطلبات المحفوظة على هذا المتصفح من صفحة طلباتي."
          action="طلباتي"
          href="/orders"
        />
      </div>
    )
  }

  return (
    <div className="wrap py-8 sm:py-10">
      <div className="mx-auto max-w-3xl">
        <div className="rounded-[12px] border border-line bg-surface p-6 text-center">
          <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-accent-soft text-accent">
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="m5 13 4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
          <h1 className="mt-4 text-[22px] sm:text-[26px]">تم تأكيد طلبك</h1>
          <p className="mt-2 text-[14px] text-muted">
            شكرًا {order.customer.name.split(' ')[0]}. سنتواصل معك على {order.customer.phone} لتأكيد موعد التوصيل.
          </p>
          <div className="mt-5 inline-flex flex-wrap items-center justify-center gap-x-6 gap-y-2 rounded-lg bg-paper px-4 py-3 text-[13px]">
            <span>
              رقم الطلب <span className="font-semibold" dir="ltr">{order.id}</span>
            </span>
            <span className="text-muted">{dateTime(order.createdAt)}</span>
            <span className="rounded-full bg-accent-soft px-2.5 py-0.5 text-accent-ink">
              {ORDER_STATUS_LABEL[order.status]}
            </span>
          </div>
        </div>

        <div className="mt-5 rounded-[10px] border border-line bg-surface">
          <h2 className="border-b border-line px-4 py-3 text-[15px] font-medium">القطع</h2>
          <ul className="divide-y divide-line">
            {order.items.map((it) => (
              <li key={`${it.slug}-${it.size}-${it.color}`} className="flex items-center gap-3 px-4 py-3">
                <span className="relative h-16 w-14 shrink-0 overflow-hidden rounded bg-sand">
                  <Image src={it.image} alt="" fill sizes="56px" className="object-cover" />
                </span>
                <span className="min-w-0 flex-1">
                  <Link href={`/product/${it.slug}`} className="line-clamp-1 text-[14px] font-medium hover:text-accent">
                    {it.name}
                  </Link>
                  <span className="mt-0.5 block text-[12.5px] text-muted">
                    {it.qty} × {egp(it.price)} · مقاس {it.size} · {it.color}
                  </span>
                </span>
                <span className="text-[14px]">{egp(it.price * it.qty)}</span>
              </li>
            ))}
          </ul>

          <dl className="space-y-2.5 border-t border-line px-4 py-4 text-[14px]">
            <div className="flex items-center justify-between">
              <dt className="text-muted">الإجمالي الفرعي</dt>
              <dd>{egp(order.subtotal)}</dd>
            </div>
            <div className="flex items-center justify-between">
              <dt className="text-muted">الشحن</dt>
              <dd>{order.shipping === 0 ? 'مجاني' : egp(order.shipping)}</dd>
            </div>
            <div className="flex items-center justify-between text-[15px] font-semibold">
              <dt>الإجمالي</dt>
              <dd>{egp(order.total)}</dd>
            </div>
          </dl>
        </div>

        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          <div className="rounded-[10px] border border-line bg-surface p-4">
            <h3 className="text-[14px] font-medium">عنوان التوصيل</h3>
            <p className="mt-2 text-[13px] leading-7 text-muted">
              {order.customer.name}
              <br />
              {order.customer.address}
              <br />
              {order.customer.city}
              <br />
              <span dir="ltr">{order.customer.phone}</span>
            </p>
            {order.customer.notes && (
              <p className="mt-2 rounded bg-paper px-3 py-2 text-[12.5px] text-muted">ملاحظات: {order.customer.notes}</p>
            )}
          </div>
          <div className="rounded-[10px] border border-line bg-surface p-4">
            <h3 className="text-[14px] font-medium">طريقة الدفع</h3>
            <p className="mt-2 text-[13px] leading-7 text-muted">
              الدفع عند الاستلام نقدًا.
              <br />
              يُحصّل المبلغ عند تسليم الطلب.
            </p>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <Link href="/orders" className="btn btn-outline">كل طلباتي</Link>
          <Link href="/shop" className="btn btn-primary">متابعة التسوق</Link>
        </div>
      </div>
    </div>
  )
}
