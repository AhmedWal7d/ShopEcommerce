'use client'

import { useState } from 'react'
import Link from 'next/link'

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', contact: '', message: '' })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [sent, setSent] = useState(false)

  function submit(e: React.FormEvent) {
    e.preventDefault()
    const next: Record<string, string> = {}
    if (form.name.trim().length < 3) next.name = 'اكتب اسمك (٣ أحرف على الأقل).'
    if (form.contact.trim().length < 6) next.contact = 'اكتب بريدًا إلكترونيًا أو رقم موبايل للرد.'
    if (form.message.trim().length < 10) next.message = 'اكتب رسالة أوضح (١٠ أحرف على الأقل).'
    setErrors(next)
    if (Object.keys(next).length === 0) setSent(true)
  }

  return (
    <div className="wrap py-8 sm:py-12">
      <div className="mx-auto max-w-2xl">
        <h1 className="text-[26px] sm:text-[32px]">تواصل معنا</h1>
        <p className="mt-3 text-[14.5px] leading-8 text-muted">
          سؤال عن مقاس، أو استبدال، أو حالة طلب؟ اكتب لنا التفاصيل وسنرد خلال يوم عمل.
        </p>

        {sent ? (
          <div className="mt-6 rounded-[12px] border border-line bg-surface p-6 text-center">
            <span className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-accent-soft text-accent">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="m5 13 4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
            <h2 className="mt-3 text-[18px] font-semibold">تم التحقق من الرسالة</h2>
            <p className="mt-2 text-[13.5px] leading-7 text-muted">
              هذه نسخة تجريبية من المتجر، ولا يوجد خادم لإرسال الرسائل — لذلك لم تُرسل رسالتك فعليًا. في المتجر الحقيقي
              تُسجّل الرسالة وتظهر لفريق الدعم.
            </p>
            <div className="mt-5 flex justify-center gap-3">
              <button
                onClick={() => {
                  setSent(false)
                  setForm({ name: '', contact: '', message: '' })
                }}
                className="btn btn-outline"
              >
                كتابة رسالة أخرى
              </button>
              <Link href="/shop" className="btn btn-primary">
                تصفّح المتجر
              </Link>
            </div>
          </div>
        ) : (
          <form onSubmit={submit} className="mt-6 space-y-4 rounded-[12px] border border-line bg-surface p-5" noValidate>
            <div>
              <label className="label" htmlFor="c-name">الاسم</label>
              <input
                id="c-name"
                className={`field ${errors.name ? 'field-error' : ''}`}
                value={form.name}
                onChange={(e) => {
                  setForm({ ...form, name: e.target.value })
                  setErrors((p) => ({ ...p, name: '' }))
                }}
              />
              {errors.name && <p className="mt-1 text-[12px] text-sale">{errors.name}</p>}
            </div>

            <div>
              <label className="label" htmlFor="c-contact">البريد الإلكتروني أو رقم الموبايل</label>
              <input
                id="c-contact"
                className={`field ${errors.contact ? 'field-error' : ''}`}
                value={form.contact}
                onChange={(e) => {
                  setForm({ ...form, contact: e.target.value })
                  setErrors((p) => ({ ...p, contact: '' }))
                }}
                dir="ltr"
              />
              {errors.contact && <p className="mt-1 text-[12px] text-sale">{errors.contact}</p>}
            </div>

            <div>
              <label className="label" htmlFor="c-message">الرسالة</label>
              <textarea
                id="c-message"
                rows={5}
                className={`field ${errors.message ? 'field-error' : ''}`}
                value={form.message}
                onChange={(e) => {
                  setForm({ ...form, message: e.target.value })
                  setErrors((p) => ({ ...p, message: '' }))
                }}
                placeholder="اكتب تفاصيل طلبك أو سؤالك"
              />
              {errors.message && <p className="mt-1 text-[12px] text-sale">{errors.message}</p>}
            </div>

            <button type="submit" className="btn btn-primary w-full sm:w-auto">إرسال الرسالة</button>
            <p className="text-[12px] text-muted">نموذج تجريبي: يتحقق من الحقول فقط ولا يُرسل بيانات.</p>
          </form>
        )}
      </div>
    </div>
  )
}
