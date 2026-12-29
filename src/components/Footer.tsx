import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-line bg-surface">
      <div className="wrap grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div className="sm:col-span-2 lg:col-span-1">
          <div className="flex items-center gap-2.5">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-accent text-white">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M4 7h16M4 12h16M4 17h10" strokeLinecap="round" />
              </svg>
            </span>
            <span className="text-[19px] font-semibold">نسيج</span>
          </div>
          <p className="mt-4 max-w-xs text-[14px] leading-7 text-muted">
            ملابس يومية للرجال والنساء، مختارة بعناية ومصنوعة من أقمشة مريحة. توصيل لكل المحافظات، واستبدال خلال ١٤ يومًا.
          </p>
        </div>

        <div>
          <h3 className="text-[14px] font-semibold">المتجر</h3>
          <ul className="mt-4 space-y-2.5 text-[14px] text-muted">
            <li><Link href="/shop" className="hover:text-ink">كل المنتجات</Link></li>
            <li><Link href="/shop?cat=women" className="hover:text-ink">نسائي</Link></li>
            <li><Link href="/shop?cat=men" className="hover:text-ink">رجالي</Link></li>
            <li><Link href="/wishlist" className="hover:text-ink">المفضلة</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-[14px] font-semibold">الحساب</h3>
          <ul className="mt-4 space-y-2.5 text-[14px] text-muted">
            <li><Link href="/orders" className="hover:text-ink">طلباتي</Link></li>
            <li><Link href="/cart" className="hover:text-ink">سلة المشتريات</Link></li>
            <li><Link href="/admin" className="hover:text-ink">لوحة التحكم</Link></li>
            <li><Link href="/about" className="hover:text-ink">عن المتجر</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-[14px] font-semibold">تواصل</h3>
          <ul className="mt-4 space-y-2.5 text-[14px] text-muted">
            <li>القاهرة، مصر</li>
            <li>الدعم عبر نموذج التواصل</li>
            <li>السبت — الخميس، ١٠ص — ٦م</li>
            <li><Link href="/contact" className="hover:text-ink">نموذج التواصل</Link></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-line">
        <div className="wrap flex flex-col gap-2 py-5 text-[13px] text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} نسيج. جميع الحقوق محفوظة.</p>
          <p>مشروع تجريبي — الدفع عند الاستلام فقط، ولا تُجرى أي عمليات دفع حقيقية.</p>
        </div>
      </div>
    </footer>
  )
}
