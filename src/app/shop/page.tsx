import type { Metadata } from 'next'
import ShopClient from './ShopClient'

export const metadata: Metadata = {
  title: 'المتجر',
  description: 'كل قطع نسيج: نسائي ورجالي، مع بحث وترتيب حسب السعر والتقييم.',
}

export default async function ShopPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; cat?: string; sort?: string }>
}) {
  const sp = await searchParams
  return <ShopClient initialQuery={sp.q ?? ''} initialCat={sp.cat ?? 'all'} initialSort={sp.sort ?? 'featured'} />
}
