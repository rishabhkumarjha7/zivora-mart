import Link from 'next/link'

export default function Header(){
  return (
    <header className="bg-white shadow-sm">
      <div className="max-w-6xl mx-auto flex items-center justify-between p-4">
        <Link href="/" className="flex items-center gap-3">
          <div className="w-10 h-10 bg-blue-600 text-white rounded-md flex items-center justify-center font-bold">ZM</div>
          <div>
            <div className="font-bold">Zivora Mart</div>
            <div className="text-xs text-gray-500">Quality products, great prices</div>
          </div>
        </Link>
        <nav className="flex items-center gap-4">
          <Link href="/shop" className="font-medium">Shop</Link>
          <Link href="/admin" className="font-medium">Admin</Link>
          <Link href="/cart" className="font-medium">Cart</Link>
        </nav>
      </div>
    </header>
  )
}
