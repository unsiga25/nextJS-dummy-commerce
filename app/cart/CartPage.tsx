'use client'
import { useState } from 'react'
import Link from 'next/link'

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export default function CartPage({ initialCart }: { initialCart: any[] }) {
  const [cart, setCart] = useState(initialCart)
  const shippingFee = 5.00
  const updateQuantity = async (index: number, newQty: number) => {
    
    const updated = [...cart]
    updated[index].quantity = newQty
    setCart(updated)

    await fetch('/api/cart', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updated)
    })
    if (newQty < 1) removeItem(index)
  }

  const removeItem = async (index: number) => {
    const updated = cart.filter((_, i) => i !== index)
    setCart(updated)

    await fetch('/api/cart', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updated)
    })
  }

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)

  if (cart.length === 0) {
    return (
      <div className="container mx-auto p-6 text-center">
        <h1 className="text-3xl font-bold mb-4">Your Cart is Empty</h1>
        <Link href="/products" className="text-blue-600 hover:underline">
          Continue Shopping
        </Link>
      </div>
    )
  }

  return (
    <div className="container mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">Shopping Cart</h1>
      
      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
          {cart.map((item, index) => (
            <div key={index} className="border rounded-lg p-4 flex gap-4">
              <Link href={`/product/${item.id}`}>
                <img 
                  src={item.thumbnail} 
                  alt={item.title}
                  className="w-24 h-24 object-cover rounded cursor-pointer hover:opacity-75 transition"
                />
              </Link>
              <div className="flex-1">
                <Link href={`/product/${item.id}`}>
                  <h3 className="font-semibold text-lg hover:text-blue-600 cursor-pointer transition">{item.title}</h3>
                </Link>
                <p className="text-sm text-gray-600">Color: {item.color}</p>
                <p className="text-blue-600 font-bold mt-2">${item.price}</p>
              </div>
              <div className="flex flex-col justify-between items-end">
                <button
                  onClick={() => removeItem(index)}
                  className="text-red-600 hover:text-red-800"
                >
                  Remove
                </button>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => updateQuantity(index, item.quantity - 1)}
                    className="px-2 py-1 border rounded"
                  >
                    -
                  </button>
                  <span className="w-8 text-center">{item.quantity}</span>
                  <button
                    onClick={() => updateQuantity(index, item.quantity + 1)}
                    className="px-2 py-1 border rounded"
                  >
                    +
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="border rounded-lg p-6 h-fit">
          <h2 className="text-xl font-bold mb-4">Order Summary</h2>
          <div className="space-y-2 mb-4">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span>${total.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span>Shipping</span>
              <span>{`$${shippingFee.toFixed(2)}`}</span>
            </div>
            <div className="border-t pt-2 flex justify-between font-bold text-lg">
              <span>Total</span>
              <span>${(total + shippingFee).toFixed(2)}</span>
            </div>
          </div>
          <button className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700">
            Checkout
          </button>
        </div>
      </div>
    </div>
  )
}
