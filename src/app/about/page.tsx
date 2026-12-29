import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { products } from '@/data/products'

export const metadata: Metadata = {
  title: 'عن المتجر',
  description: 'من نحن، كيف نختار القطع، وسياسات الشحن والاستبدال في نسيج.',
}

export default function AboutPage() {
  const img = products.find((p) => p.slug === 'knitted-cardigan')!

  return (
    <div className="wrap py-8 sm:py-12">
      <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
        <div>
          <p className="text-[12px] font-medium uppercase tracking-[0.18em] text-muted">عن نسيج</p>
          <h1 className="mt-3 text-[28px] leading-snug sm:text-[34px]">
            متجر صغير، اختيارات محدودة، وسبب واضح لكل قطعة
          </h1>
          <p className="mt-5 text-[15px] leading-8 text-muted">
            بدأنا نسيج بفكرة بسيطة: بدل كتالوج ضخم من مئات القطع، نعرض عددًا محدودًا من الملابس اليومية التي نتحقق من
            قماشها وقصّتها وسعرها. كل قطعة على الموقع مكتوب لها المقاس والمادة وطريقة العناية، حتى تعرف ما تشتريه قبل
            أن يصل.
          </p>
          <p className="mt-4 text-[15px] leading-8 text-muted">
            نعمل مباشرة مع موردين في مصر لقطع الأزياء الأساسية: قمصان قطن، بلوفرات تريكو، بناطيل، وأحذية. لا نضيف قطعة
            جديدة إلا لو كانت مكمّلة لما عندنا بالفعل.
          </p>
        </div>

        <div className="relative aspect-[4/3] overflow-hidden rounded-[14px] bg-sand">
          <Image src={img.images[0]} alt="من مجموعة نسيج" fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
        </div>
      </div>

      <div className="mt-12 grid gap-4 sm:grid-cols-3">
        {[
          { t: 'الاختيار', d: 'قطعة واحدة تُختبر قبل العرض: قماش يتحمّل الغسيل المتكرر وقصّة لا تتغيّر بعد أول غسلة.' },
          { t: 'السعر', d: 'السعر المعروض هو النهائي، ويشمل الضريبة. لا رسوم مخفية عند الاستلام سوى الشحن المعلن.' },
          { t: 'الخدمة', d: 'استبدال خلال ١٤ يومًا، ودعم عبر نموذج التواصل أو الهاتف خلال ساعات العمل.' },
        ].map((c) => (
          <div key={c.t} className="rounded-[10px] border border-line bg-surface p-5">
            <h2 className="text-[15px] font-semibold">{c.t}</h2>
            <p className="mt-2 text-[13.5px] leading-7 text-muted">{c.d}</p>
          </div>
        ))}
      </div>

      <div className="mt-12 rounded-[12px] border border-line bg-surface p-6 sm:p-8">
        <h2 className="text-[19px] font-semibold">الشحن والاستبدال</h2>
        <div className="mt-4 grid gap-6 sm:grid-cols-2">
          <div>
            <h3 className="text-[14px] font-medium">الشحن</h3>
            <ul className="mt-2 space-y-2 text-[13.5px] leading-7 text-muted">
              <li>القاهرة والجيزة: ٢ — ٣ أيام عمل.</li>
              <li>باقي المحافظات: ٣ — ٥ أيام عمل.</li>
              <li>الشحن ٦٠ ج.م، ومجاني للطلبات فوق ١٥٠٠ ج.م.</li>
            </ul>
          </div>
          <div>
            <h3 className="text-[14px] font-medium">الاستبدال والإرجاع</h3>
            <ul className="mt-2 space-y-2 text-[13.5px] leading-7 text-muted">
              <li>خلال ١٤ يومًا من الاستلام.</li>
              <li>بشرط عدم الاستخدام وبقاء الملصق.</li>
              <li>الاستبدال في المقاس مجاني مرة واحدة.</li>
            </ul>
          </div>
        </div>
        <p className="mt-6 rounded-lg bg-paper px-4 py-3 text-[12.5px] leading-6 text-muted">
          هذا المتجر مشروع تجريبي لعرض واجهة متجر إلكتروني كاملة (React وNext.js). الطلبات تُحفظ محليًا في متصفحك ولا
          تُرسل إلى خادم، والدفع عند الاستلام فقط.
        </p>
      </div>

      <div className="mt-10 text-center">
        <Link href="/shop" className="btn btn-primary px-6">تصفّح المنتجات</Link>
      </div>
    </div>
  )
}
