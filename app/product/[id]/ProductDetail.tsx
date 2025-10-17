"use client"

import { useRouter, useSearchParams } from 'next/navigation'
import { useState } from 'react'

export default function ProductDetail({
  product,
  colors,
  selectedColor
}: {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  product: any
  colors: string[]
  selectedColor: string
}) {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [quantity, setQuantity] = useState(1)

  const handleColorChange = (color: string) => {
    const params = new URLSearchParams(searchParams.toString())
    params.set('color', color)
    router.push(`?${params.toString()}`)
  }

  const addToCart = async () => {
    const cartItem = {
      id: product.id,
      title: product.title,
      price: product.price,
      thumbnail: product.thumbnail,
      color: selectedColor,
      quantity
    }

    await fetch('/api/cart', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(cartItem)
    })

    alert('Added to cart!')
  }

  return (
    <div className="container mx-auto p-6">
      <div className="grid md:grid-cols-2 gap-8">
        <div>
          <img 
            src={product.thumbnail} 
            alt={product.title}
            className="w-full rounded-lg"
          />
          <div className="grid grid-cols-4 gap-2 mt-4">
            {product.images?.slice(0, 4).map((img: string, i: number) => (
              <img 
                key={i}
                src={img} 
                alt=""
                className="w-full h-20 object-cover rounded cursor-pointer hover:opacity-75"
              />
            ))}
          </div>
        </div>

        <div>
          <h1 className="text-3xl font-bold mb-4">{product.title}</h1>
          <div className="flex items-center gap-4 mb-4">
            <span className="text-3xl font-bold text-blue-600">
              ${product.price}
            </span>
            <span className="text-gray-500 line-through">
              ${(product.price * 1.2).toFixed(2)}
            </span>
            <span className="bg-green-100 text-green-800 px-2 py-1 rounded text-sm">
              {product.discountPercentage}% OFF
            </span>
          </div>

          <div className="mb-4">
            <span className="text-yellow-500">⭐ {product.rating}</span>
            <span className="text-gray-600 ml-2">
              ({product.stock} in stock)
            </span>
          </div>

          <p className="text-gray-700 mb-6">{product.description}</p>

          <div className="mb-6">
            <label className="block font-semibold mb-2">Color</label>
            <div className="flex gap-2">
              {colors.map((color) => (
                <button
                  key={color}
                  onClick={() => handleColorChange(color)}
                  className={`px-4 py-2 rounded border-2 transition ${
                    selectedColor === color
                      ? 'border-blue-600 bg-blue-50'
                      : 'border-gray-300 hover:border-gray-400'
                  }`}
                >
                  {color}
                </button>
              ))}
            </div>
          </div>

          <div className="mb-6">
            <label className="block font-semibold mb-2">Quantity</label>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="px-4 py-2 border rounded hover:bg-gray-100"
              >
                -
              </button>
              <span className="text-xl font-semibold w-12 text-center">
                {quantity}
              </span>
              <button
                onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                className="px-4 py-2 border rounded hover:bg-gray-100"
              >
                +
              </button>
            </div>
          </div>

          <button
            onClick={addToCart}
            className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
          >
            Add to Cart
          </button>

          <div className="mt-6 space-y-2 text-sm text-gray-600">
            <p>📦 <strong>Brand:</strong> {product.brand}</p>
            <p>🏷️ <strong>Category:</strong> {product.category}</p>
            <p>⚡ <strong>SKU:</strong> {product.sku}</p>
          </div>
        </div>
      </div>

      {/* Reviews Section */}
      {product.reviews && product.reviews.length > 0 && (
        <div className="mt-12">
          <h2 className="text-2xl font-bold mb-6">Customer Reviews</h2>
          <div className="space-y-4">
            {product.reviews.map((review: any, index: number) => (
              <div key={index} className="border rounded-lg p-4 bg-gray-50">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <p className="font-semibold">{review.reviewerName}</p>
                    <p className="text-sm text-gray-500">
                      {new Date(review.date).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                      })}
                    </p>
                  </div>
                  <div className="flex items-center">
                    <span className="text-yellow-500 mr-1">
                      {'⭐'.repeat(review.rating)}
                    </span>
                    <span className="text-gray-400">
                      {'☆'.repeat(5 - review.rating)}
                    </span>
                  </div>
                </div>
                <p className="text-gray-700">{review.comment}</p>
              </div>
            ))}
          </div>
        </div>
      )}

    </div>
  )
}