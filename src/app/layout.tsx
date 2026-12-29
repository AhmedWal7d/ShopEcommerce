import type { Metadata } from 'next'
import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import StoreProvider from '@/store/StoreProvider'

export const metadata: Metadata = {
  title: {
    default: 'نسيج — ملابس يومية للرجال والنساء',
    template: '%s | نسيج',
  },
  description:
    'نسيج: متجر ملابس عربي للرجال والنساء. قطع يومية بأقمشة مريحة، أسعار واضحة، توصيل لكل محافظات مصر واستبدال خلال ١٤ يومًا.',
  keywords: ['ملابس', 'متجر', 'أزياء', 'نسائي', 'رجالي', 'مصر'],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl">
      <body>
        <StoreProvider>
          <Header />
          <main className="min-h-[60vh]">{children}</main>
          <Footer />
        </StoreProvider>
      </body>
    </html>
  )
}
