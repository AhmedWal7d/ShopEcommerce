import Image from 'next/image'
import Link from 'next/link'
import { products } from '@/data/products'
import ProductCard from '@/components/ProductCard'
import Faq from '@/components/Faq'
import HeroSlider from '@/components/HeroSlider'
import CountUp from '@/components/CountUp'
import MotionObserver from '@/components/MotionObserver'

const bySlug = (slug: string) => products.find((p) => p.slug === slug)!

const avgRating = (products.reduce((n, p) => n + p.rating, 0) / products.length).toFixed(1)
const ratingsTotal = products.reduce((n, p) => n + p.ratingCount, 0)

export default function Home() {
  const bestSellers = [...products].sort((a, b) => b.sold - a.sold).slice(0, 8)
  const women = products.filter((p) => p.cat === 'women').slice(0, 4)
  const men = products.filter((p) => p.cat === 'men').slice(0, 4)
  const shown = new Set([...bestSellers.map((p) => p.slug), ...women.map((p) => p.slug), ...men.map((p) => p.slug)])
  const newArrivals: typeof products = []
  const usedSub = new Set<string>()
  for (const p of [...products].sort((a, b) => b.createdAt.localeCompare(a.createdAt))) {
    if (shown.has(p.slug) || usedSub.has(p.sub)) continue
    usedSub.add(p.sub)
    newArrivals.push(p)
    if (newArrivals.length === 4) break
  }

  const hero = bySlug('dobby-shirt')
  const heroSlides = [bySlug('dobby-shirt'), bySlug('leather-look-coat'), bySlug('navy-knit-sweater')]
  const heroSecond = bySlug('beige-shawl')
  const womenTile = bySlug('camel-tunic')
  const menTile = bySlug('leather-look-coat')
  const storyImg = bySlug('knitted-cardigan')

  const types = Array.from(new Set(products.map((p) => p.sub)))

  return (
    <>
      <MotionObserver />

      {/* ---------- شريط الإعلان ---------- */}
      <div className="border-b border-line bg-ink text-white">
        <div className="wrap flex flex-wrap items-center justify-center gap-x-8 gap-y-1 py-2 text-[12.5px]">
          <span>شحن مجاني للطلبات فوق ١٥٠٠ ج.م</span>
          <span className="hidden h-3 w-px bg-white/25 sm:block" />
          <span>استبدال خلال ١٤ يومًا</span>
          <span className="hidden h-3 w-px bg-white/25 sm:block" />
          <span>الدفع عند الاستلام</span>
        </div>
      </div>

      {/* ---------- الهيرو ---------- */}
      <section className="wrap pt-8 sm:pt-12">
        <div className="grid items-center gap-8 lg:grid-cols-[1.02fr_1fr] lg:gap-14">
          <div>
            <p className="text-[12px] font-medium uppercase tracking-[0.18em] text-muted">مجموعة الشتاء ٢٠٢٦</p>
            <h1 className="mt-4 text-[32px] leading-[1.25] sm:text-[42px] lg:text-[46px]">
              ملابس تُلبس كل يوم،
              <br />
              بأقمشة مريحة وسعر واضح
            </h1>
            <p className="mt-5 max-w-md text-[15px] leading-8 text-muted">
              قطع مختارة للرجال والنساء من قطن وتريكو ناعم: قمصان، بلوفرات، جاكيتات وأحذية. المقاسات موضّحة لكل قطعة،
              والتوصيل لكل محافظات مصر.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link href="/shop" className="btn btn-primary px-6">
                تسوّق كل المنتجات
              </Link>
              <Link href="/shop?cat=women" className="btn btn-outline px-6">
                مجموعة نسائي
              </Link>
            </div>

            <div className="mt-8 flex items-center gap-4 border-t border-line pt-6">
              <div className="flex items-center gap-1 text-[#c58f3b]">
                {[1, 2, 3, 4, 5].map((i) => (
                  <svg key={i} width="15" height="15" viewBox="0 0 20 20">
                    <path
                      d="M10 1.6l2.6 5.3 5.8.8-4.2 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8L1.6 7.7l5.8-.8L10 1.6Z"
                      fill={i <= Math.round(Number(avgRating)) ? '#c58f3b' : '#e6ded2'}
                    />
                  </svg>
                ))}
              </div>
              <p className="text-[13px] text-muted">
                <span className="font-medium text-ink">{avgRating}</span> من ٥ — {ratingsTotal} تقييم على {products.length} قطعة
              </p>
            </div>
          </div>

          <div className="relative">
            <HeroSlider slides={heroSlides} />

            <Link
              href={`/product/${heroSecond.slug}`}
              className="absolute -top-3 left-3 hidden items-center gap-2 rounded-lg border border-line bg-surface p-2 shadow-sm transition-transform hover:-translate-y-0.5 sm:flex"
            >
              <span className="relative h-14 w-11 overflow-hidden rounded bg-sand">
                <Image src={heroSecond.images[0]} alt="" fill sizes="44px" className="object-cover" />
              </span>
              <span className="pe-1 text-[11.5px] leading-4">
                <span className="block text-muted">وصل حديثًا</span>
                <span className="block font-medium">{heroSecond.name}</span>
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* ---------- الأقسام ---------- */}
      <section className="wrap mt-16 sm:mt-20" data-reveal>
        <div className="grid gap-4 sm:grid-cols-2">
          {[
            { p: womenTile, label: 'نسائي', href: '/shop?cat=women', text: 'شالات، بلوزات، تريكو وجوارب' },
            { p: menTile, label: 'رجالي', href: '/shop?cat=men', text: 'قمصان، بلوفرات، جاكيتات وأحذية' },
          ].map(({ p, label, href, text }) => (
            <Link
              key={href}
              href={href}
              className="lift group relative flex min-h-[220px] items-end overflow-hidden rounded-[12px] border border-line bg-sand sm:min-h-[280px]"
            >
              <Image
                src={p.images[0]}
                alt={label}
                fill
                sizes="(max-width: 640px) 100vw, 50vw"
                className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
              />
              <div className="relative z-10 w-full bg-gradient-to-t from-black/70 via-black/25 to-transparent p-5 pt-20 text-white">
                <p className="text-[22px] font-semibold">{label}</p>
                <p className="mt-1 text-[13px] text-white/85">{text}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ---------- تسوّق حسب النوع ---------- */}
      <section className="wrap mt-10" data-reveal>
        <div className="rounded-[12px] border border-line bg-surface p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-[15px] font-semibold">تسوّق حسب النوع</h2>
            <Link href="/shop" className="text-[12.5px] text-accent hover:underline">
              كل الأنواع ←
            </Link>
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            {types.map((t) => (
              <Link
                key={t}
                href={`/shop?sub=${encodeURIComponent(t)}`}
                className="rounded-full border border-line px-3.5 py-1.5 text-[13px] text-ink transition-colors hover:border-accent hover:bg-accent-soft hover:text-accent-ink"
              >
                {t}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- الأكثر مبيعًا ---------- */}
      <section className="wrap mt-16 sm:mt-20" data-reveal>
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-[12px] font-medium uppercase tracking-[0.16em] text-muted">اختيارات العملاء</p>
            <h2 className="mt-1.5 text-[22px] sm:text-[26px]">الأكثر مبيعًا</h2>
          </div>
          <Link href="/shop" className="text-[13px] font-medium text-accent hover:underline">
            كل المنتجات ←
          </Link>
        </div>
        <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {bestSellers.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      </section>

      {/* ---------- قصة المتجر ---------- */}
      <section className="wrap mt-16 sm:mt-20" data-reveal>
        <div className="grid items-center gap-8 rounded-[14px] border border-line bg-surface p-5 sm:p-8 lg:grid-cols-2 lg:gap-12">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[10px] bg-sand">
            <Image src={storyImg.images[0]} alt="" fill sizes="(max-width: 1024px) 100vw, 45vw" className="object-cover" />
          </div>
          <div>
            <p className="text-[12px] font-medium uppercase tracking-[0.16em] text-muted">عن نسيج</p>
            <h2 className="mt-2 text-[22px] leading-snug sm:text-[26px]">
              كتالوج صغير، وسبب واضح لكل قطعة
            </h2>
            <p className="mt-4 text-[14.5px] leading-8 text-muted">
              بدل مئات القطع، نعرض عددًا محدودًا من الملابس اليومية التي تحققنا من قماشها وقصّتها وسعرها. كل قطعة مكتوب
              لها المقاس والمادة وطريقة العناية قبل الشراء.
            </p>
            <ul className="mt-5 space-y-2.5 text-[13.5px]">
              {['قماش يتحمّل الغسيل المتكرر', 'مقاسات موضّحة لكل قطعة', 'سعر نهائي بدون رسوم مخفية'].map((t) => (
                <li key={t} className="flex items-center gap-2.5">
                  <span className="grid h-5 w-5 place-items-center rounded-full bg-accent-soft text-accent">
                    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                      <path d="m5 13 4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                  {t}
                </li>
              ))}
            </ul>
            <Link href="/about" className="mt-6 inline-block text-[13px] font-medium text-accent hover:underline">
              اقرأ عن المتجر وسياسات الشحن ←
            </Link>
          </div>
        </div>
      </section>

      {/* ---------- الأرقام ---------- */}
      <section className="wrap mt-12" data-reveal>
        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-[12px] bg-white/10 sm:grid-cols-4">
          {[
            { v: <CountUp value={products.length} />, l: 'قطعة مختارة' },
            { v: <CountUp value={ratingsTotal} />, l: 'تقييم من العملاء' },
            { v: <CountUp value={27} />, l: 'محافظة يصلها الشحن' },
            { v: <CountUp value={14} suffix=" يومًا" />, l: 'مدة الاستبدال' },
          ].map((s) => (
            <div key={s.l} className="bg-accent px-4 py-6 text-center text-white">
              <p className="text-[22px] font-semibold tabular-nums">{s.v}</p>
              <p className="mt-1 text-[12.5px] text-white/75">{s.l}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ---------- شريط الثقة ---------- */}
      <section className="wrap mt-12" data-reveal>
        <div className="grid gap-px overflow-hidden rounded-[12px] border border-line bg-line sm:grid-cols-3">
          {[
            { t: 'شحن سريع', d: 'خلال ٢ — ٥ أيام عمل لكل المحافظات', icon: 'M3 7h11v8H3zM14 10h4l3 3v2h-7z' },
            { t: 'استبدال سهل', d: '١٤ يومًا من الاستلام، بدون أسئلة', icon: 'M4 12a8 8 0 1 0 8-8' },
            { t: 'مقاسات واضحة', d: 'جدول مقاسات لكل قطعة قبل الشراء', icon: 'M4 6h16M4 12h16M4 18h10' },
          ].map((f) => (
            <div key={f.t} className="flex items-start gap-3 bg-surface p-5 transition-colors hover:bg-paper">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-accent-soft text-accent">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                  <path d={f.icon} strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              <div>
                <p className="text-[14px] font-medium">{f.t}</p>
                <p className="mt-1 text-[13px] leading-6 text-muted">{f.d}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ---------- قسم نسائي ---------- */}
      <section className="wrap mt-16 sm:mt-20" data-reveal>
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-[12px] font-medium uppercase tracking-[0.16em] text-muted">مجموعة نسائي</p>
            <h2 className="mt-1.5 text-[22px] sm:text-[26px]">قطع ناعمة للاستخدام اليومي</h2>
          </div>
          <Link href="/shop?cat=women" className="text-[13px] font-medium text-accent hover:underline">
            كل نسائي ←
          </Link>
        </div>
        <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {women.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      </section>

      {/* ---------- اقتباس ---------- */}
      <section className="wrap mt-16 sm:mt-20" data-reveal>
        <div className="rounded-[14px] bg-accent px-6 py-12 text-center text-white sm:px-16 sm:py-16">
          <p className="mx-auto max-w-2xl text-[20px] leading-[1.8] sm:text-[26px]">
            «نختار القطعة قبل الاسم: قماش يتحمّل الغسيل، قصّة مريحة، وسعر يستحق. الباقي تفاصيل.»
          </p>
          <p className="mt-6 text-[13px] text-white/75">فريق نسيج</p>
        </div>
      </section>

      {/* ---------- قسم رجالي ---------- */}
      <section className="wrap mt-16 sm:mt-20" data-reveal>
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-[12px] font-medium uppercase tracking-[0.16em] text-muted">مجموعة رجالي</p>
            <h2 className="mt-1.5 text-[22px] sm:text-[26px]">أساسيات الشتاء: بلوفرات وجاكيتات</h2>
          </div>
          <Link href="/shop?cat=men" className="text-[13px] font-medium text-accent hover:underline">
            كل رجالي ←
          </Link>
        </div>
        <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {men.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      </section>

      {/* ---------- وصل حديثًا ---------- */}
      <section className="wrap mt-16 sm:mt-20" data-reveal>
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-[12px] font-medium uppercase tracking-[0.16em] text-muted">آخر ما أُضيف</p>
            <h2 className="mt-1.5 text-[22px] sm:text-[26px]">وصل حديثًا</h2>
          </div>
          <Link href="/shop?sort=new" className="text-[13px] font-medium text-accent hover:underline">
            المزيد ←
          </Link>
        </div>
        <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {newArrivals.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      </section>

      {/* ---------- الأسئلة الشائعة ---------- */}
      <section className="wrap mt-16 sm:mt-20" data-reveal>
        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
          <div>
            <p className="text-[12px] font-medium uppercase tracking-[0.16em] text-muted">أسئلة شائعة</p>
            <h2 className="mt-1.5 text-[22px] sm:text-[26px]">كل ما تحتاج معرفته قبل الطلب</h2>
            <p className="mt-3 text-[13.5px] leading-7 text-muted">
              لو سؤالك مش موجود، ابعته من صفحة التواصل وسنرد خلال يوم عمل.
            </p>
            <Link href="/contact" className="btn btn-outline mt-5 text-[13px]">
              تواصل معنا
            </Link>
          </div>
          <Faq />
        </div>
      </section>

      {/* ---------- دعوة أخيرة ---------- */}
      <section className="wrap mt-16 sm:mt-20" data-reveal>
        <div className="flex flex-col items-center justify-between gap-5 rounded-[14px] border border-line bg-surface px-6 py-10 text-center sm:flex-row sm:text-right">
          <div>
            <h2 className="text-[20px] sm:text-[24px]">جاهز تختار قطعتك؟</h2>
            <p className="mt-1.5 text-[13.5px] text-muted">٣٠ قطعة، مقاسات موضّحة، وتوصيل لكل محافظات مصر.</p>
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            <Link href="/shop" className="btn btn-primary px-6">
              تسوّق الآن
            </Link>
            <Link href="/shop?cat=men" className="btn btn-outline px-6">
              مجموعة رجالي
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
