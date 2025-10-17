'use client'
import './globals.css'
import Link from 'next/link'

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {

  return (
    <html lang="en">
      <body>
          <nav className="bg-blue-600 text-white p-4">
            <div className="container mx-auto flex justify-between items-center">
              <Link href="/" className="text-xl font-bold">
                Store
              </Link>
              <div className="space-x-4">
                <Link href="/products" className="hover:underline">
                  Products
                </Link>
                <Link href="/cart" className="hover:underline">
                  Cart
                </Link>
              </div>
            </div>
          </nav>
        {children}
      </body>
    </html>
  )
}
