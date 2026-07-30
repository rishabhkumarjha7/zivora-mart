import Header from '../../components/Header'
import Footer from '../../components/Footer'
import { useRouter } from 'next/router'

const products = {
  p1:{id:'p1', title:'Zivora Cotton T-Shirt', price:399, image:'/images/p1.jpg', desc:'Comfortable cotton t-shirt'},
  p2:{id:'p2', title:'Reusable Bottle', price:249, image:'/images/p2.jpg', desc:'Eco-friendly bottle'},
  p3:{id:'p3', title:'Daily Essentials Pack', price:749, image:'/images/p3.jpg', desc:'Everyday essentials combo'},
}

export default function Product(){
  const router = useRouter()
  const {id} = router.query
  const p = products[id]
  if(!p) return <>Loading...</>
  return (
    <div>
      <Header />
      <main className="max-w-4xl mx-auto p-4">
        <div className="bg-white p-6 rounded shadow">
          <div className="grid md:grid-cols-2 gap-4">
            <img src={p.image} className="w-full h-96 object-cover rounded" alt="" />
            <div>
              <h1 className="text-2xl font-bold">{p.title}</h1>
              <div className="text-blue-600 font-extrabold text-xl mt-2">₹{p.price}</div>
              <p className="mt-4 text-gray-700">{p.desc}</p>
              <div className="mt-6">
                <button className="px-4 py-2 bg-blue-600 text-white rounded">Add to Cart</button>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
