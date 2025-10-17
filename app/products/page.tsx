import Link from 'next/link'

async function getProducts() {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/products`, {
    cache: 'no-store'
  })
  if (!res.ok) throw new Error('Failed to fetch')
  return res.json()
}

export default async function ProductsPage() {
  const data = await getProducts()
  
  return (
    <div className="container mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">Products</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {data.products.map((product: any) => (
          <Link 
            key={product.id}
            href={`/product/${product.id}`}
            className="border rounded-lg p-4 hover:shadow-lg transition"
          >
            <img 
              src={product.thumbnail} 
              alt={product.title}
              className="w-full h-48 object-cover rounded mb-3"
            />
            <h2 className="font-semibold text-lg mb-2">{product.title}</h2>
            <p className="text-gray-600 text-sm mb-2 line-clamp-2">
              {product.description}
            </p>
            <div className="flex justify-between items-center">
              <span className="text-xl font-bold text-blue-600">
                ${product.price}
              </span>
              <span className="text-sm text-gray-500">
                ⭐ {product.rating}
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}