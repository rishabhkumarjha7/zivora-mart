import Header from '../components/Header'
import ProductCard from '../components/ProductCard'

const products = [
  {id:'p1', title:'Zivora Cotton T-Shirt', price:399, image:'/images/p1.jpg'},
  {id:'p2', title:'Reusable Bottle', price:249, image:'/images/p2.jpg'},
  {id:'p3', title:'Daily Essentials Pack', price:749, image:'/images/p3.jpg'},
]

export default function Shop(){
  return (
    <div>
      <Header />
      <main className="max-w-6xl mx-auto p-4">
        <h2 className="text-xl font-bold">Shop</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-4">
          {products.map(p=> <ProductCard key={p.id} product={p} />)}
        </div>
      </main>
    </div>
  )
}
