import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getProduct, products } from '@/data/products'
import ProductView from './ProductView'

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const product = getProduct(slug)
  if (!product) return { title: 'المنتج غير موجود' }
  return {
    title: product.name,
    description: product.short,
  }
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const product = getProduct(slug)
  if (!product) notFound()

  const related = products
    .filter((p) => p.slug !== product.slug && (p.sub === product.sub || p.cat === product.cat))
    .slice(0, 4)

  return <ProductView product={product} related={related} />
}
