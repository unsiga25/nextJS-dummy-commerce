import Link from 'next/link'

export default function HomePage() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center text-white text-center">
      <div className="max-w-2xl px-6">
        <h1 className="text-5xl font-extrabold mb-6">
          Welcome to the Store
        </h1>
        <p className="text-lg mb-8 text-white/90">
          Discover amazing products, great deals, and your favorite brands — all in one place.
        </p>
        <Link
          href="/products"
          className="inline-block bg-white text-blue-700 font-semibold px-8 py-3 rounded-full shadow-lg hover:bg-gray-100 transition"
        >
          Shop Now
        </Link>
      </div>

      <div className="absolute bottom-8 text-white/70 text-sm">
        <p>© {new Date().getFullYear()} My Store. All rights reserved.</p>
      </div>
    </section>
  )
}
