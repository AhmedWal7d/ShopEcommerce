'use client'

import { useEffect } from 'react'

/** يفعّل حركة الدخول عند التمرير للعناصر التي عليها data-reveal.
 *  لا يخفي شيئًا قبل تحميل الجافاسكريبت، ويحترم إعداد تقليل الحركة. */
export default function MotionObserver() {
  useEffect(() => {
    const root = document.documentElement
    const els = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'))

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      els.forEach((el) => el.classList.add('is-in'))
      return
    }

    root.classList.add('js-motion')

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in')
            io.unobserve(entry.target)
          }
        })
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
    )

    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  return null
}
