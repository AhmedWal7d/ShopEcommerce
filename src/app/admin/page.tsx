'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useMemo, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import type { Product } from '@/data/products'
import {
  deleteProduct,
  ORDER_STATUS_LABEL,
  resetDemo,
  setOrderStatus,
  upsertProduct,
  type OrderStatus,
  type RootState,
} from '@/store/shop'
import { dateTime, egp } from '@/lib/format'
import { useHydrated } from '@/lib/useHydrated'
import EmptyState from '@/components/EmptyState'

type Tab = 'overview' | 'orders' | 'products'

const statuses: OrderStatus[] = ['new', 'processing', 'shipped', 'delivered', 'canceled']

export default function AdminPage() {
  const hydrated = useHydrated()
  const { orders, products } = useSelector((s: RootState) => s.shop)
  const dispatch = useDispatch()
  const [tab, setTab] = useState<Tab>('overview')
  const [editing, setEditing] = useState<Product | null>(null)
  const [creating, setCreating] = useState(false)

  const stats = useMemo(() => {
    const live = orders.filter((o) => o.status !== 'canceled')
    const revenue = live.reduce((n, o) => n + o.total, 0)
    return {
      orders: orders.length,
      revenue,
      avg: live.length ? Math.round(revenue / live.length) : 0,
      products: products.length,
      lowStock: products.filter((p) => p.stock > 0 && p.stock < 80).length,
    }
  }, [orders, products])

  const last7 = useMemo(() => {
    const days: { label: string; total: number }[] = []
    for (let i = 6; i >= 0; i--) {
      const d = new Date()
      d.setDate(d.getDate() - i)
      const key = d.toISOString().slice(0, 10)
      const total = orders
        .filter((o) => o.createdAt.slice(0, 10) === key && o.status !== 'canceled')
        .reduce((n, o) => n + o.total, 0)
      days.push({
        label: new Intl.DateTimeFormat('ar-EG', { weekday: 'short' }).format(d),
        total,
      })
    }
    return days
  }, [orders])

  const maxDay = Math.max(1, ...last7.map((d) => d.total))
  const imageChoices = Array.from(new Set(products.map((p) => p.images[0])))

  if (!hydrated) {
    return <div className="wrap py-16 text-center text-[14px] text-muted">جارٍ تحميل لوحة التحكم…</div>
  }

  return (
    <div className="wrap py-8 sm:py-10">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-[26px] sm:text-[30px]">لوحة التحكم</h1>
          <p className="mt-2 text-[14px] text-muted">
            إدارة الطلبات والمنتجات. البيانات محفوظة على هذا المتصفح (نسخة تجريبية بدون خادم).
          </p>
        </div>
        <button
          onClick={() => {
            if (confirm('سيتم حذف الطلبات وتعديلات المنتجات المحفوظة على هذا المتصفح. هل تريد المتابعة؟')) {
              dispatch(resetDemo())
            }
          }}
          className="btn btn-outline text-[13px]"
        >
          إعادة تعيين البيانات
        </button>
      </div>

      <div className="mt-6 flex gap-1 rounded-lg border border-line bg-surface p-1">
        {[
          { id: 'overview' as Tab, label: 'نظرة عامة' },
          { id: 'orders' as Tab, label: `الطلبات (${orders.length})` },
          { id: 'products' as Tab, label: `المنتجات (${products.length})` },
        ].map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={`flex-1 rounded-md px-3 py-2 text-[13.5px] transition-colors ${
              tab === t.id ? 'bg-ink text-white' : 'text-muted hover:text-ink'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* ---------- نظرة عامة ---------- */}
      {tab === 'overview' && (
        <div className="mt-5 space-y-5">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { label: 'الطلبات', value: String(stats.orders) },
              { label: 'إجمالي المبيعات', value: egp(stats.revenue) },
              { label: 'متوسط قيمة الطلب', value: egp(stats.avg) },
              { label: 'منتجات', value: String(stats.products), note: `${stats.lowStock} قاربت على النفاد` },
            ].map((s) => (
              <div key={s.label} className="rounded-[10px] border border-line bg-surface p-4">
                <p className="text-[12.5px] text-muted">{s.label}</p>
                <p className="mt-1.5 text-[20px] font-semibold">{s.value}</p>
                {s.note && <p className="mt-1 text-[11.5px] text-muted">{s.note}</p>}
              </div>
            ))}
          </div>

          <div className="grid gap-4 lg:grid-cols-[1fr_1.2fr]">
            <div className="rounded-[10px] border border-line bg-surface p-4">
              <h2 className="text-[14.5px] font-medium">مبيعات آخر ٧ أيام</h2>
              <div className="mt-4 flex h-36 items-end gap-2">
                {last7.map((d, i) => (
                  <div key={i} className="flex flex-1 flex-col items-center gap-2">
                    <div className="flex h-28 w-full items-end">
                      <div
                        className="w-full rounded-t bg-accent/85"
                        style={{ height: `${Math.max(4, (d.total / maxDay) * 100)}%` }}
                        title={egp(d.total)}
                      />
                    </div>
                    <span className="text-[10.5px] text-muted">{d.label}</span>
                  </div>
                ))}
              </div>
              {orders.length === 0 && (
                <p className="mt-2 text-[12px] text-muted">لا توجد طلبات بعد — أنشئ طلبًا من صفحة الشراء لتظهر هنا.</p>
              )}
            </div>

            <div className="rounded-[10px] border border-line bg-surface">
              <div className="flex items-center justify-between border-b border-line px-4 py-3">
                <h2 className="text-[14.5px] font-medium">أحدث الطلبات</h2>
                <button onClick={() => setTab('orders')} className="text-[12.5px] text-accent hover:underline">
                  عرض الكل
                </button>
              </div>
              {orders.length === 0 ? (
                <p className="px-4 py-8 text-center text-[13px] text-muted">لا توجد طلبات بعد.</p>
              ) : (
                <ul className="divide-y divide-line">
                  {orders.slice(0, 5).map((o) => (
                    <li key={o.id} className="flex items-center justify-between gap-3 px-4 py-2.5 text-[13px]">
                      <span dir="ltr" className="font-medium">{o.id}</span>
                      <span className="text-muted">{o.customer.city}</span>
                      <span>{egp(o.total)}</span>
                      <span className="rounded-full bg-paper px-2 py-0.5 text-[11.5px] text-muted">
                        {ORDER_STATUS_LABEL[o.status]}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ---------- الطلبات ---------- */}
      {tab === 'orders' && (
        <div className="mt-5">
          {orders.length === 0 ? (
            <EmptyState
              icon="orders"
              title="لا توجد طلبات"
              text="عند إتمام أي طلب من المتجر سيظهر هنا مع بيانات العميل وإمكانية تغيير حالته."
              action="الذهاب للمتجر"
              href="/shop"
            />
          ) : (
            <div className="overflow-x-auto rounded-[10px] border border-line bg-surface">
              <table className="w-full min-w-[720px] text-right text-[13px]">
                <thead className="border-b border-line text-[12px] text-muted">
                  <tr>
                    <th className="px-4 py-3 font-medium">رقم الطلب</th>
                    <th className="px-4 py-3 font-medium">التاريخ</th>
                    <th className="px-4 py-3 font-medium">العميل</th>
                    <th className="px-4 py-3 font-medium">المحافظة</th>
                    <th className="px-4 py-3 font-medium">الإجمالي</th>
                    <th className="px-4 py-3 font-medium">الحالة</th>
                    <th className="px-4 py-3 font-medium" />
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {orders.map((o) => (
                    <tr key={o.id}>
                      <td className="px-4 py-3 font-medium" dir="ltr">{o.id}</td>
                      <td className="px-4 py-3 text-muted">{dateTime(o.createdAt)}</td>
                      <td className="px-4 py-3">
                        <span className="block">{o.customer.name}</span>
                        <span className="block text-[11.5px] text-muted" dir="ltr">{o.customer.phone}</span>
                      </td>
                      <td className="px-4 py-3 text-muted">{o.customer.city}</td>
                      <td className="px-4 py-3">{egp(o.total)}</td>
                      <td className="px-4 py-3">
                        <select
                          value={o.status}
                          onChange={(e) => dispatch(setOrderStatus({ id: o.id, status: e.target.value as OrderStatus }))}
                          className="field h-8 w-auto py-0 text-[12.5px]"
                          aria-label={`حالة الطلب ${o.id}`}
                        >
                          {statuses.map((s) => (
                            <option key={s} value={s}>{ORDER_STATUS_LABEL[s]}</option>
                          ))}
                        </select>
                      </td>
                      <td className="px-4 py-3">
                        <Link href={`/order/${o.id}`} className="text-accent hover:underline">التفاصيل</Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* ---------- المنتجات ---------- */}
      {tab === 'products' && (
        <div className="mt-5">
          <div className="flex justify-end">
            <button onClick={() => setCreating(true)} className="btn btn-primary text-[13px]">
              + منتج جديد
            </button>
          </div>

          <div className="mt-3 overflow-x-auto rounded-[10px] border border-line bg-surface">
            <table className="w-full min-w-[720px] text-right text-[13px]">
              <thead className="border-b border-line text-[12px] text-muted">
                <tr>
                  <th className="px-4 py-3 font-medium">المنتج</th>
                  <th className="px-4 py-3 font-medium">النوع</th>
                  <th className="px-4 py-3 font-medium">السعر</th>
                  <th className="px-4 py-3 font-medium">المخزون</th>
                  <th className="px-4 py-3 font-medium">مبيعات</th>
                  <th className="px-4 py-3 font-medium" />
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {products.map((p) => (
                  <tr key={p.slug}>
                    <td className="px-4 py-2.5">
                      <span className="flex items-center gap-3">
                        <span className="relative h-12 w-10 shrink-0 overflow-hidden rounded bg-sand">
                          <Image src={p.images[0]} alt="" fill sizes="40px" className="object-cover" />
                        </span>
                        <span className="min-w-0">
                          <span className="block line-clamp-1 font-medium">{p.name}</span>
                          <span className="block text-[11.5px] text-muted" dir="ltr">{p.slug}</span>
                        </span>
                      </span>
                    </td>
                    <td className="px-4 py-2.5 text-muted">{p.sub}</td>
                    <td className="px-4 py-2.5">{egp(p.price)}</td>
                    <td className="px-4 py-2.5">
                      <span className={p.stock < 80 ? 'text-sale' : ''}>{p.stock}</span>
                    </td>
                    <td className="px-4 py-2.5 text-muted">{p.sold}</td>
                    <td className="px-4 py-2.5">
                      <span className="flex items-center gap-3">
                        <button onClick={() => setEditing(p)} className="text-accent hover:underline">تعديل</button>
                        <button
                          onClick={() => {
                            if (confirm(`حذف «${p.name}» من المتجر؟`)) dispatch(deleteProduct(p.slug))
                          }}
                          className="text-muted hover:text-sale"
                        >
                          حذف
                        </button>
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {(editing || creating) && (
        <ProductDialog
          product={editing}
          images={imageChoices}
          onClose={() => {
            setEditing(null)
            setCreating(false)
          }}
          onSave={(p) => {
            dispatch(upsertProduct(p))
            setEditing(null)
            setCreating(false)
          }}
        />
      )}
    </div>
  )
}

function ProductDialog({
  product,
  images,
  onClose,
  onSave,
}: {
  product: Product | null
  images: string[]
  onClose: () => void
  onSave: (p: Product) => void
}) {
  const isNew = !product
  const [form, setForm] = useState({
    name: product?.name ?? '',
    slug: product?.slug ?? '',
    sub: product?.sub ?? '',
    cat: product?.cat ?? ('men' as 'men' | 'women'),
    price: product?.price ?? 0,
    stock: product?.stock ?? 20,
    desc: product?.desc ?? '',
    image: product?.images[0] ?? images[0],
  })
  const [error, setError] = useState('')

  function save() {
    if (form.name.trim().length < 3) return setError('اسم المنتج قصير جدًا.')
    if (!Number.isFinite(form.price) || form.price <= 0) return setError('اكتب سعرًا صحيحًا أكبر من صفر.')
    if (form.stock < 0) return setError('المخزون لا يكون سالبًا.')

    const slug =
      form.slug.trim() ||
      `product-${Date.now().toString(36)}`

    onSave({
      ...(product ?? {
        id: slug,
        short: form.name.trim(),
        brand: '',
        rating: 0,
        ratingCount: 0,
        sold: 0,
        createdAt: new Date().toISOString(),
        colors: [{ name: 'افتراضي', hex: '#cfc6b8' }],
        sizes: ['مقاس واحد'],
        specs: [],
      }),
      name: form.name.trim(),
      slug,
      sub: form.sub.trim() || 'عام',
      cat: form.cat,
      price: Number(form.price),
      stock: Number(form.stock),
      desc: form.desc.trim() || 'منتج مضاف من لوحة التحكم.',
      images: product ? [form.image, ...product.images.slice(1)] : [form.image],
    })
  }

  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-black/40 p-4">
      <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-[12px] bg-surface p-5 shadow-xl">
        <div className="flex items-center justify-between">
          <h2 className="text-[17px] font-semibold">{isNew ? 'منتج جديد' : 'تعديل المنتج'}</h2>
          <button onClick={onClose} className="text-muted hover:text-ink" aria-label="إغلاق">
            ✕
          </button>
        </div>

        <div className="mt-4 grid gap-3">
          <div>
            <label className="label">اسم المنتج</label>
            <input
              className="field"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="label">السعر (ج.م)</label>
              <input
                type="number"
                className="field"
                value={form.price}
                onChange={(e) => setForm({ ...form, price: Number(e.target.value) })}
              />
            </div>
            <div>
              <label className="label">المخزون</label>
              <input
                type="number"
                className="field"
                value={form.stock}
                onChange={(e) => setForm({ ...form, stock: Number(e.target.value) })}
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="label">القسم</label>
              <select
                className="field"
                value={form.cat}
                onChange={(e) => setForm({ ...form, cat: e.target.value as 'men' | 'women' })}
              >
                <option value="men">رجالي</option>
                <option value="women">نسائي</option>
              </select>
            </div>
            <div>
              <label className="label">النوع</label>
              <input
                className="field"
                value={form.sub}
                onChange={(e) => setForm({ ...form, sub: e.target.value })}
                placeholder="بلوفرات، أحذية…"
              />
            </div>
          </div>

          <div>
            <label className="label">الوصف</label>
            <textarea
              className="field"
              rows={3}
              value={form.desc}
              onChange={(e) => setForm({ ...form, desc: e.target.value })}
            />
          </div>

          <div>
            <label className="label">الصورة</label>
            <div className="flex items-center gap-3">
              <span className="relative h-20 w-16 overflow-hidden rounded border border-line bg-sand">
                <Image src={form.image} alt="" fill sizes="64px" className="object-cover" />
              </span>
              <select
                className="field"
                value={form.image}
                onChange={(e) => setForm({ ...form, image: e.target.value })}
              >
                {images.map((src, i) => (
                  <option key={src} value={src}>
                    صورة {i + 1}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {error && <p className="text-[12.5px] text-sale">{error}</p>}
        </div>

        <div className="mt-5 flex justify-end gap-2">
          <button onClick={onClose} className="btn btn-outline text-[13px]">
            إلغاء
          </button>
          <button onClick={save} className="btn btn-primary text-[13px]">
            حفظ
          </button>
        </div>
      </div>
    </div>
  )
}
