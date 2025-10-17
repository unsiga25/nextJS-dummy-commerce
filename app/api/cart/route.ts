import { cookies } from 'next/headers'
import { NextResponse } from 'next/server'

export async function GET() {
  const cookieStore = cookies()
  const cartCookie = (await cookieStore).get('cart')
  const cart = cartCookie ? JSON.parse(cartCookie.value) : []
  return NextResponse.json(cart)
}

export async function POST(request: Request) {
  const item = await request.json()
  const cookieStore = cookies()
  const cartCookie = (await cookieStore).get('cart')
  const cart = cartCookie ? JSON.parse(cartCookie.value) : []
  
  // Check if item with same id and color exists
  const existingIndex = cart.findIndex(
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    (i: any) => i.id === item.id && i.color === item.color
  )
  
  if (existingIndex > -1) {
    cart[existingIndex].quantity += item.quantity
  } else {
    cart.push(item)
  }
  
  (await cookies()).set('cart', JSON.stringify(cart), {
    maxAge: 60 * 60 * 24 * 7, // 7 days
    httpOnly: false,
    path: '/'
  })
  
  return NextResponse.json({ success: true })
}

export async function PUT(request: Request) {
  const cart = await request.json()
  
  ;(await cookies()).set('cart', JSON.stringify(cart), {
    maxAge: 60 * 60 * 24 * 7,
    httpOnly: false,
    path: '/'
  })
  
  return NextResponse.json({ success: true })
}
