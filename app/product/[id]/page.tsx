import { redirect } from 'next/navigation'
import ProductDetail from './ProductDetail'

async function getProduct(id: string) {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/products/${id}`, {
    cache: 'no-store'
  })
  if (!res.ok) throw new Error('Failed to fetch')
  return res.json()
}

export default async function ProductPage({
  params,
  searchParams,
}: {
  params: { id: string }
  searchParams: { color?: string }
}) {
  const product = await getProduct(params.id)
  const colors = ['Red', 'Blue', 'Green', 'Black', 'White']
  const selectedColor = searchParams.color || colors[0]

  // If no color param in URL, redirect to default color
  if (!searchParams.color) {
    redirect(`/product/${params.id}?color=${colors[0]}`)
  }

  return (
    <ProductDetail 
      product={product} 
      colors={colors}
      selectedColor={selectedColor}
    />
  )
}
