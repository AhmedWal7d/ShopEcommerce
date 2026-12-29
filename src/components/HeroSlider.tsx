'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import type { Product } from '@/data/products'
import { egp } from '@/lib/format'

/** هيرو متحرك: يبدّل الصور والقطعة المعروضة تلقائيًا، ويتوقف عند المرور بالماوس
 *  ويحترم إعداد تقليل الحركة في النظام. */
export default function HeroSlider({ slides }: { slides: Product[] }) {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const [reduceMotion, setReduceMotion] = useState(false)
  const timer = useRef<number | null>(null)

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    setReduceMotion(mq.matches)
    const onChange = () => setReduceMotion(mq.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  useEffect(() => {
    if (paused || reduceMotion || slides.length < 2) return
    timer.current = window.setInterval(() => {
      setIndex((i) => (i + 1) % slides.length)
    }, 5200)
    return () => {
      if (timer.current) window.clearInterval(timer.current)
    }
  }, [paused, reduceMotion, slides.length])

  const active = slides[index]

  return (
    <div
      className="relative"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <div className="relative aspect-[4/5] overflow-hidden rounded-[14px] bg-sand sm:aspect-[5/6]">
        {slides.map((p, i) => (
          <Image
            key={p.slug}
            src={p.images[1] ?? p.images[0]}
            alt={p.name}
            fill
            priority={i === 0}
            sizes="(max-width: 1024px) 100vw, 45vw"
            className={`object-cover transition-opacity duration-700 ${
              i === index ? 'opacity-100' : 'opacity-0'
            }`}
          />
        ))}
      </div>

      <Link
        href={`/product/${active.slug}`}
        className="absolute bottom-4 right-4 left-4 flex items-center justify-between gap-3 rounded-lg bg-surface/95 px-4 py-3 text-[13px] shadow-sm backdrop-blur transition-colors hover:bg-surface sm:left-auto sm:w-64"
      >
        <span>
          <span className="block text-[11px] text-muted">من المجموعة الجديدة</span>
          <span className="mt-0.5 block font-medium">{active.name}</span>
          <span className="mt-0.5 block text-[11.5px] text-muted">{egp(active.price)}</span>
        </span>
        <span className="text-accent">→</span>
      </Link>

      <div className="absolute top-4 right-4 flex items-center gap-1.5 rounded-full bg-white/75 px-2 py-1.5 backdrop-blur">
        {slides.map((p, i) => (
          <button
            key={p.slug}
            onClick={() => setIndex(i)}
            aria-label={`الصورة ${i + 1}`}
            aria-current={i === index}
            className={`h-1.5 rounded-full transition-all ${
              i === index ? 'w-6 bg-ink' : 'w-1.5 bg-ink/30 hover:bg-ink/60'
            }`}
          />
        ))}
      </div>
    </div>
  )
}
