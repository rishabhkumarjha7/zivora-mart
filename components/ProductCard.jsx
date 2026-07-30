import Link from 'next/link'

export default function ProductCard({product}){
  return (
    <div className="border p-3 rounded-md bg-white shadow">
      <img src={product.image} className="w-full h-44 object-cover rounded" alt={product.title} />
      <h3 className="mt-2 font-semibold">{product.title}</h3>
      <div className="flex items-center justify-between mt-2">
        <div className="font-bold text-blue-600">₹{product.price}</div>
        <Link href={`/product/${product.id}`} className="px-3 py-1 bg-gray-100 rounded">View</Link>
      </div>
    </div>
  )
}
