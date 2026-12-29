'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { addOrder, cartDetails, type Order, type RootState } from '@/store/shop'
import { EG_CITIES, egp } from '@/lib/format'
import { useHydrated } from '@/lib/useHydrated'
import EmptyState from '@/components/EmptyState'

type Errors = Partial<Record<'name' | 'phone' | 'city' | 'address', string>>

export default function CheckoutPage() {
  const hydrated = useHydrated()
  const shop = useSelector((s: RootState) => s.shop)
  const dispatch = useDispatch()
  const router = useRouter()
  const { lines, subtotal, shipping, total } = cartDetails(shop)

  const [form, setForm] = useState({ name: '', phone: '', city: '', address: '', notes: '' })
  const [errors, setErrors] = useState<Errors>({})
  const [submitting, setSubmitting] = useState(false)

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm((f) => ({ ...f, [k]: e.target.value }))
    setErrors((prev) => ({ ...prev, [k]: undefined }))
  }

  function validate(): boolean {
    const next: Errors = {}
    if (form.name.trim().length < 3) next.name = 'اكتب الاسم بالكامل (٣ أحرف على الأقل).'
    if (!/^01[0-9]{9}$/.test(form.phone.trim())) next.phone = 'رقم موبايل مصري من ١١ رقمًا يبدأ بـ 01.'
    if (!form.city) next.city = 'اختر المحافظة.'
    if (form.address.trim().length < 10) next.address = 'اكتب العنوان بالتفصيل: الشارع، رقم العمارة، علامة مميزة.'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  function placeOrder(e: React.FormEvent) {
    e.preventDefault()
    if (!validate() || lines.length === 0) return
    setSubmitting(true)

    const stamp = Date.now().toString(36).toUpperCase().slice(-4)
    const order: Order = {
      id: `NS-${new Date().getFullYear()}-${stamp}`,
      createdAt: new Date().toISOString(),
      customer: {
        name: form.name.trim(),
        phone: form.phone.trim(),
        city: form.city,
        address: form.address.trim(),
        notes: form.notes.trim() || undefined,
      },
      items: lines.map(({ line, product }) => ({
        slug: product.slug,
        name: product.name,
        price: product.price,
        qty: line.qty,
        size: line.size,
        color: line.color,
        image: product.images[0],
      })),
      subtotal,
      shipping,
      total,
      payment: 'cod',
      status: 'new',
    }

    dispatch(addOrder(order))
    router.push(`/order/${order.id}`)
  }

  if (!hydrated) {
    return <div className="wrap py-16 text-center text-[14px] text-muted">جارٍ تحميل بيانات الطلب…</div>
  }

  if (lines.length === 0) {
    return (
      <div className="wrap py-8 sm:py-10">
        <h1 className="text-[26px] sm:text-[30px]">إتمام الطلب</h1>
        <div className="mt-6">
          <EmptyState
            icon="bag"
            title="لا يمكن إتمام طلب فارغ"
            text="أضف قطعة واحدة على الأقل إلى السلة ثم ارجع إلى هنا."
            action="تسوّق الآن"
            href="/shop"
          />
        </div>
      </div>
    )
  }

  return (
    <div className="wrap py-8 sm:py-10">
      <div className="flex items-center justify-between gap-3">
        <h1 className="text-[26px] sm:text-[30px]">إتمام الطلب</h1>
        <Link href="/cart" className="text-[13px] text-muted underline hover:text-ink">
          تعديل السلة
        </Link>
      </div>

      <form onSubmit={placeOrder} className="mt-6 grid gap-6 lg:grid-cols-[1.4fr_1fr] lg:items-start" noValidate>
        <div className="space-y-5">
          <section className="rounded-[10px] border border-line bg-surface p-4 sm:p-5">
            <h2 className="text-[16px] font-semibold">بيانات التوصيل</h2>

            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className="label" htmlFor="name">الاسم بالكامل</label>
                <input
                  id="name"
                  value={form.name}
                  onChange={set('name')}
                  className={`field ${errors.name ? 'field-error' : ''}`}
                  placeholder="مثال: أحمد وليد"
                  autoComplete="name"
                />
                {errors.name && <p className="mt-1 text-[12px] text-sale">{errors.name}</p>}
              </div>

              <div>
                <label className="label" htmlFor="phone">رقم الموبايل</label>
                <input
                  id="phone"
                  value={form.phone}
                  onChange={set('phone')}
                  className={`field ${errors.phone ? 'field-error' : ''}`}
                  placeholder="01xxxxxxxxx"
                  inputMode="numeric"
                  dir="ltr"
                  autoComplete="tel"
                />
                {errors.phone && <p className="mt-1 text-[12px] text-sale">{errors.phone}</p>}
              </div>

              <div>
                <label className="label" htmlFor="city">المحافظة</label>
                <select
                  id="city"
                  value={form.city}
                  onChange={set('city')}
                  className={`field ${errors.city ? 'field-error' : ''}`}
                >
                  <option value="">اختر المحافظة</option>
                  {EG_CITIES.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
                {errors.city && <p className="mt-1 text-[12px] text-sale">{errors.city}</p>}
              </div>

              <div className="sm:col-span-2">
                <label className="label" htmlFor="address">العنوان بالتفصيل</label>
                <textarea
                  id="address"
                  value={form.address}
                  onChange={set('address')}
                  rows={3}
                  className={`field ${errors.address ? 'field-error' : ''}`}
                  placeholder="الشارع، رقم العمارة، الدور، علامة مميزة"
                  autoComplete="street-address"
                />
                {errors.address && <p className="mt-1 text-[12px] text-sale">{errors.address}</p>}
              </div>

              <div className="sm:col-span-2">
                <label className="label" htmlFor="notes">ملاحظات للمندوب (اختياري)</label>
                <input
                  id="notes"
                  value={form.notes}
                  onChange={set('notes')}
                  className="field"
                  placeholder="مثال: الاتصال قبل الوصول"
                />
              </div>
            </div>
          </section>

          <section className="rounded-[10px] border border-line bg-surface p-4 sm:p-5">
            <h2 className="text-[16px] font-semibold">طريقة الدفع</h2>
            <div className="mt-3 space-y-2">
              <label className="flex cursor-pointer items-start gap-3 rounded-lg border border-accent bg-accent-soft p-3">
                <input type="radio" name="payment" checked readOnly className="mt-1 accent-[#3e5b49]" />
                <span>
                  <span className="block text-[14px] font-medium">الدفع عند الاستلام</span>
                  <span className="mt-0.5 block text-[12.5px] text-muted">تدفع نقدًا لمندوب الشحن عند وصول الطلب.</span>
                </span>
              </label>
              <div className="flex items-start gap-3 rounded-lg border border-line p-3 opacity-60">
                <input type="radio" name="payment" disabled className="mt-1" />
                <span>
                  <span className="block text-[14px] font-medium">بطاقة بنكية</span>
                  <span className="mt-0.5 block text-[12.5px] text-muted">غير متاحة في النسخة التجريبية.</span>
                </span>
              </div>
            </div>
          </section>
        </div>

        <aside className="rounded-[10px] border border-line bg-surface p-4 sm:p-5">
          <h2 className="text-[16px] font-semibold">ملخص الطلب</h2>

          <ul className="mt-4 space-y-3">
            {lines.map(({ line, product, total: lineTotal }) => (
              <li key={`${line.slug}-${line.size}-${line.color}`} className="flex items-center gap-3">
                <span className="relative h-14 w-12 shrink-0 overflow-hidden rounded bg-sand">
                  <Image src={product.images[0]} alt="" fill sizes="48px" className="object-cover" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="line-clamp-1 text-[13.5px] font-medium">{product.name}</span>
                  <span className="mt-0.5 block text-[12px] text-muted">
                    {line.qty} × {egp(product.price)} · مقاس {line.size}
                  </span>
                </span>
                <span className="text-[13.5px]">{egp(lineTotal)}</span>
              </li>
            ))}
          </ul>

          <dl className="mt-4 space-y-3 border-t border-line pt-4 text-[14px]">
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

          <button type="submit" disabled={submitting} className="btn btn-primary mt-5 w-full">
            {submitting ? 'جارٍ تأكيد الطلب…' : 'تأكيد الطلب'}
          </button>
          <p className="mt-3 text-center text-[12px] leading-6 text-muted">
            بتأكيد الطلب أنت توافق على سياسة الاستبدال خلال ١٤ يومًا. هذا متجر تجريبي ولا تُجرى عمليات دفع حقيقية.
          </p>
        </aside>
      </form>
    </div>
  )
}
