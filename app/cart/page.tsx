import { cookies } from 'next/headers'
import CartPage from './CartPage'

export default async function Cart() {
  const cookieStore = cookies()
  const cartCookie = (await cookieStore).get('cart')
  const cart = cartCookie ? JSON.parse(cartCookie.value) : []

  return <CartPage initialCart={cart} />
}
