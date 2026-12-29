import Image from 'next/image'
import Link from 'next/link'
import { products } from '@/data/products'
import ProductCard from '@/components/ProductCard'

const bySlug = (slug: string) => products.find((p) => p.slug === slug)!

export default function Home() {
  const bestSellers = [...products].sort((a, b) => b.sold - a.sold).slice(0, 8)
  const newArrivals = [...products].sort((a, b) => b.createdAt.localeCompare(a.createdAt)).slice(0, 4)
  const hero = bySlug('dobby-shirt')
  const womenTile = bySlug('camel-tunic')
  const menTile = bySlug('leather-look-coat')

  return (
    <>
      {/* ---------- الهيرو ---------- */}
      <section className="wrap pt-8 sm:pt-12">
        <div className="grid items-center gap-8 lg:grid-cols-[1.05fr_1fr] lg:gap-14">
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
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link href="/shop" className="btn btn-primary px-6">
                تسوّق كل المنتجات
              </Link>
              <Link href="/shop?cat=women" className="btn btn-outline px-6">
                مجموعة نسائي
              </Link>
            </div>

            <dl className="mt-10 grid max-w-md grid-cols-3 gap-4 border-t border-line pt-6 text-[13px]">
              <div>
                <dt className="text-muted">التوصيل</dt>
                <dd className="mt-1 font-medium">٢ — ٥ أيام عمل</dd>
              </div>
              <div>
                <dt className="text-muted">الاستبدال</dt>
                <dd className="mt-1 font-medium">خلال ١٤ يومًا</dd>
              </div>
              <div>
                <dt className="text-muted">الدفع</dt>
                <dd className="mt-1 font-medium">عند الاستلام</dd>
              </div>
            </dl>
          </div>

          <div className="relative">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[14px] bg-sand sm:aspect-[5/6]">
              <Image
                src={hero.images[1] ?? hero.images[0]}
                alt={hero.name}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="object-cover"
              />
            </div>
            <Link
              href={`/product/${hero.slug}`}
              className="absolute bottom-4 right-4 left-4 flex items-center justify-between gap-3 rounded-lg bg-surface/95 px-4 py-3 text-[13px] shadow-sm backdrop-blur transition-colors hover:bg-surface sm:left-auto sm:w-64"
            >
              <span>
                <span className="block text-[11px] text-muted">من المجموعة الجديدة</span>
                <span className="mt-0.5 block font-medium">{hero.name}</span>
              </span>
              <span className="text-accent">→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* ---------- الأقسام ---------- */}
      <section className="wrap mt-16 sm:mt-20">
        <div className="grid gap-4 sm:grid-cols-2">
          {[
            { p: womenTile, label: 'نسائي', href: '/shop?cat=women', text: 'شالات، بلوزات، تريكو وجوارب' },
            { p: menTile, label: 'رجالي', href: '/shop?cat=men', text: 'قمصان، بلوفرات، جاكيتات وأحذية' },
          ].map(({ p, label, href, text }) => (
            <Link
              key={href}
              href={href}
              className="group relative flex min-h-[220px] items-end overflow-hidden rounded-[12px] bg-sand sm:min-h-[280px]"
            >
              <Image
                src={p.images[0]}
                alt={label}
                fill
                sizes="(max-width: 640px) 100vw, 50vw"
                className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
              />
              <div className="relative z-10 w-full bg-gradient-to-t from-black/55 via-black/10 to-transparent p-5 pt-16 text-white">
                <p className="text-[20px] font-semibold">{label}</p>
                <p className="mt-1 text-[13px] text-white/85">{text}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ---------- الأكثر مبيعًا ---------- */}
      <section className="wrap mt-16 sm:mt-20">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="text-[22px] sm:text-[26px]">الأكثر مبيعًا</h2>
            <p className="mt-1 text-[14px] text-muted">القطع التي اختارها أكثر العملاء هذا الموسم</p>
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

      {/* ---------- شريط الثقة ---------- */}
      <section className="wrap mt-16 sm:mt-20">
        <div className="grid gap-px overflow-hidden rounded-[12px] border border-line bg-line sm:grid-cols-3">
          {[
            { t: 'شحن سريع', d: 'خلال ٢ — ٥ أيام عمل لكل المحافظات', icon: 'M3 7h11v8H3zM14 10h4l3 3v2h-7z' },
            { t: 'استبدال سهل', d: '١٤ يومًا من الاستلام، بدون أسئلة', icon: 'M4 12a8 8 0 1 0 8-8' },
            { t: 'مقاسات واضحة', d: 'جدول مقاسات لكل قطعة قبل الشراء', icon: 'M4 6h16M4 12h16M4 18h10' },
          ].map((f) => (
            <div key={f.t} className="flex items-start gap-3 bg-surface p-5">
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

      {/* ---------- وصل حديثًا ---------- */}
      <section className="wrap mt-16 sm:mt-20">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="text-[22px] sm:text-[26px]">وصل حديثًا</h2>
            <p className="mt-1 text-[14px] text-muted">آخر ما أُضيف إلى المتجر</p>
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

      {/* ---------- اقتباس ---------- */}
      <section className="wrap mt-16 sm:mt-20">
        <div className="rounded-[14px] bg-accent px-6 py-12 text-center text-white sm:px-16 sm:py-16">
          <p className="mx-auto max-w-2xl text-[20px] leading-[1.8] sm:text-[26px]">
            «نختار القطعة قبل الاسم: قماش يتحمّل الغسيل، قصّة مريحة، وسعر يستحق. الباقي تفاصيل.»
          </p>
          <p className="mt-6 text-[13px] text-white/75">فريق نسيج</p>
        </div>
      </section>
    </>
  )
}
