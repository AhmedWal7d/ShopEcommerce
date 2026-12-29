import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="wrap py-20 text-center">
      <p className="text-[13px] uppercase tracking-[0.18em] text-muted">خطأ ٤٠٤</p>
      <h1 className="mt-3 text-[26px] sm:text-[32px]">الصفحة غير موجودة</h1>
      <p className="mx-auto mt-3 max-w-md text-[14px] leading-8 text-muted">
        قد يكون الرابط قديمًا أو تم حذف القطعة من المتجر. يمكنك الرجوع للرئيسية أو تصفّح كل المنتجات.
      </p>
      <div className="mt-7 flex justify-center gap-3">
        <Link href="/" className="btn btn-outline">الرئيسية</Link>
        <Link href="/shop" className="btn btn-primary">كل المنتجات</Link>
      </div>
    </div>
  )
}
