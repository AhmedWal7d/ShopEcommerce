'use client'

import { useState } from 'react'

const items = [
  {
    q: 'الشحن بياخد قد إيه؟',
    a: 'القاهرة والجيزة من ٢ لـ ٣ أيام عمل، وباقي المحافظات من ٣ لـ ٥ أيام. الشحن ٦٠ ج.م، ومجاني للطلبات فوق ١٥٠٠ ج.م.',
  },
  {
    q: 'أقدر أستبدل المقاس؟',
    a: 'أيوه، خلال ١٤ يومًا من الاستلام بشرط إن القطعة متستخدمتش والملصق موجود. أول استبدال في المقاس مجاني.',
  },
  {
    q: 'الدفع إزاي؟',
    a: 'الدفع عند الاستلام نقدًا لمندوب الشحن. مش بنطلب بيانات أي بطاقة على الموقع.',
  },
  {
    q: 'المقاسات مظبوطة؟',
    a: 'كل صفحة منتج فيها المقاسات المتاحة، والقطع المنسوجة مكتوب قصّتها (Regular أو Slim). لو بين مقاسين، خد الأكبر للقطع القطنية.',
  },
  {
    q: 'الطلب بيتسجل فين؟',
    a: 'هذا متجر تجريبي: الطلبات بتتحفظ في المتصفح اللي بتستخدمه، وتظهر في صفحة «طلباتي» ولوحة التحكم على نفس الجهاز.',
  },
]

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <div className="divide-y divide-line overflow-hidden rounded-[10px] border border-line bg-surface">
      {items.map((it, i) => {
        const isOpen = open === i
        return (
          <div key={it.q}>
            <button
              onClick={() => setOpen(isOpen ? null : i)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-4 px-4 py-3.5 text-right text-[14px] font-medium transition-colors hover:bg-paper"
            >
              {it.q}
              <span className={`text-muted transition-transform ${isOpen ? 'rotate-45' : ''}`} aria-hidden>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 5v14M5 12h14" strokeLinecap="round" />
                </svg>
              </span>
            </button>
            {isOpen && <p className="px-4 pb-4 text-[13.5px] leading-7 text-muted">{it.a}</p>}
          </div>
        )
      })}
    </div>
  )
}
