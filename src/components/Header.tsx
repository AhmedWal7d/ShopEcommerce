'use client'

import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import { useSelector } from 'react-redux'
import { RootState } from '@/store/shop'

const links = [
  { href: '/', label: 'الرئيسية' },
  { href: '/shop', label: 'المتجر' },
  { href: '/shop?cat=women', label: 'نسائي' },
  { href: '/shop?cat=men', label: 'رجالي' },
  { href: '/about', label: 'عن المتجر' },
  { href: '/contact', label: 'تواصل معنا' },
]

export default function Header() {
  const [open, setOpen] = useState(false)
  const [mounted, setMounted] = useState(false)
  const [term, setTerm] = useState('')
  const cart = useSelector((s: RootState) => s.shop.cart)
  const wishlist = useSelector((s: RootState) => s.shop.wishlist)
  const router = useRouter()
  const pathname = usePathname()

  useEffect(() => setMounted(true), [])
  useEffect(() => setOpen(false), [pathname])

  const cartCount = mounted ? cart.reduce((n, l) => n + l.qty, 0) : 0
  const wishCount = mounted ? wishlist.length : 0

  function submitSearch(e: React.FormEvent) {
    e.preventDefault()
    const q = term.trim()
    router.push(q ? `/shop?q=${encodeURIComponent(q)}` : '/shop')
    setOpen(false)
  }

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper/95 backdrop-blur">
      <div className="wrap flex h-16 items-center gap-4">
        <Link href="/" className="flex items-center gap-2.5">
          <span className="grid h-9 w-9 place-items-center rounded-full bg-accent text-white">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M4 7h16M4 12h16M4 17h10" strokeLinecap="round" />
            </svg>
          </span>
          <span className="text-[19px] font-semibold leading-none">نسيج</span>
        </Link>

        <nav className="mr-6 hidden items-center gap-6 text-[14px] text-muted lg:flex">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="transition-colors hover:text-ink">
              {l.label}
            </Link>
          ))}
        </nav>

        <form onSubmit={submitSearch} className="ms-auto hidden md:block">
          <label className="relative block">
            <span className="pointer-events-none absolute inset-y-0 right-3 grid place-items-center text-muted">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-3.5-3.5" strokeLinecap="round" />
              </svg>
            </span>
            <input
              value={term}
              onChange={(e) => setTerm(e.target.value)}
              placeholder="ابحث عن قطعة…"
              className="field h-10 w-56 pr-9 text-[14px] xl:w-64"
              aria-label="بحث في المتجر"
            />
          </label>
        </form>

        <div className="flex items-center gap-1">
          <Link
            href="/wishlist"
            aria-label="المفضلة"
            className="relative grid h-10 w-10 place-items-center rounded-full text-ink transition-colors hover:bg-sand"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
              <path d="M12 20s-7-4.35-7-9.5A4.5 4.5 0 0 1 12 7a4.5 4.5 0 0 1 7 3.5C19 15.65 12 20 12 20Z" />
            </svg>
            {wishCount > 0 && (
              <span className="absolute -top-0.5 left-0 grid h-4 min-w-4 place-items-center rounded-full bg-ink px-1 text-[10px] font-medium text-white">
                {wishCount}
              </span>
            )}
          </Link>

          <Link
            href="/cart"
            aria-label="سلة المشتريات"
            className="relative grid h-10 w-10 place-items-center rounded-full text-ink transition-colors hover:bg-sand"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
              <path d="M6 7h12l-1 12H7L6 7Z" />
              <path d="M9 7a3 3 0 0 1 6 0" />
            </svg>
            {cartCount > 0 && (
              <span className="absolute -top-0.5 left-0 grid h-4 min-w-4 place-items-center rounded-full bg-accent px-1 text-[10px] font-medium text-white">
                {cartCount}
              </span>
            )}
          </Link>

          <button
            onClick={() => setOpen((v) => !v)}
            className="grid h-10 w-10 place-items-center rounded-full text-ink transition-colors hover:bg-sand lg:hidden"
            aria-label="القائمة"
            aria-expanded={open}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              {open ? <path d="M6 6l12 12M18 6 6 18" strokeLinecap="round" /> : <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />}
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-line bg-paper lg:hidden">
          <div className="wrap space-y-4 py-4">
            <form onSubmit={submitSearch}>
              <input
                value={term}
                onChange={(e) => setTerm(e.target.value)}
                placeholder="ابحث عن قطعة…"
                className="field"
                aria-label="بحث في المتجر"
              />
            </form>
            <nav className="grid gap-1">
              {links.map((l) => (
                <Link key={l.href} href={l.href} className="rounded-lg px-2 py-2 text-[15px] hover:bg-sand">
                  {l.label}
                </Link>
              ))}
              <Link href="/orders" className="rounded-lg px-2 py-2 text-[15px] hover:bg-sand">
                طلباتي
              </Link>
              <Link href="/admin" className="rounded-lg px-2 py-2 text-[15px] text-muted hover:bg-sand">
                لوحة التحكم
              </Link>
            </nav>
          </div>
        </div>
      )}
    </header>
  )
}
