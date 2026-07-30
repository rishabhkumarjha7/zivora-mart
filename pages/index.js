import Header from '../components/Header'
import Footer from '../components/Footer'
import ProductCard from '../components/ProductCard'
import MegaMenu from '../components/MegaMenu'

const sampleProducts = [
  {id:'p1', title:'Zivora Cotton T-Shirt', price:399, image:'/images/p1.jpg'},
  {id:'p2', title:'Reusable Bottle', price:249, image:'/images/p2.jpg'},
  {id:'p3', title:'Daily Essentials Pack', price:749, image:'/images/p3.jpg'},
]

export default function Home(){
  return (
    <div>
      <Header />
      <main className="max-w-6xl mx-auto p-4">
        <section className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-6">
          <aside className="col-span-1">
            <MegaMenu />
          </aside>
          <div className="col-span-3">
            <div className="bg-white p-6 rounded shadow">
              <h1 className="text-2xl font-bold">Zivora Mart</h1>
              <p className="text-gray-600 mt-2">Amazon/Flipkart style core features — search, categories, cart, checkout, admin</p>
            </div>

            <section className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {sampleProducts.map(p=> <ProductCard key={p.id} product={p} />)}
            </section>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
