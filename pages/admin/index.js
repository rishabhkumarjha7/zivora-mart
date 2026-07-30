import Header from '../../components/Header'
import { useState, useEffect } from 'react'
import { db } from '../../lib/firebase'
import { collection, addDoc, query, onSnapshot, deleteDoc, doc } from 'firebase/firestore'

export default function Admin(){
  const [title, setTitle] = useState('')
  const [price, setPrice] = useState('')
  const [image, setImage] = useState('')
  const [products, setProducts] = useState([])

  useEffect(()=>{
    const q = query(collection(db,'products'))
    const unsub = onSnapshot(q, snap=>{
      const arr = []
      snap.forEach(d=> arr.push({id:d.id,...d.data()}))
      setProducts(arr)
    })
    return ()=>unsub()
  },[])

  const addProduct = async ()=>{
    if(!title||!price) return alert('title and price required')
    await addDoc(collection(db,'products'),{title,price:Number(price),image})
    setTitle(''); setPrice(''); setImage('')
  }
  const remove = async (id)=>{
    await deleteDoc(doc(db,'products',id))
  }

  return (
    <div>
      <Header />
      <main className="max-w-6xl mx-auto p-4">
        <h2 className="text-2xl font-bold">Admin Panel</h2>
        <div className="mt-4 bg-white p-4 rounded shadow">
          <h3 className="font-semibold">Add Product</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 mt-2">
            <input className="border p-2 rounded" placeholder="Title" value={title} onChange={e=>setTitle(e.target.value)} />
            <input className="border p-2 rounded" placeholder="Price" value={price} onChange={e=>setPrice(e.target.value)} />
            <input className="border p-2 rounded" placeholder="Image URL" value={image} onChange={e=>setImage(e.target.value)} />
          </div>
          <div className="mt-2">
            <button onClick={addProduct} className="px-4 py-2 bg-blue-600 text-white rounded">Add product</button>
          </div>
        </div>

        <div className="mt-6 bg-white p-4 rounded shadow">
          <h3 className="font-semibold">Products</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-3">
            {products.map(p=> (
              <div key={p.id} className="border p-3 rounded flex items-center justify-between">
                <div>
                  <div className="font-semibold">{p.title}</div>
                  <div className="text-sm text-gray-600">₹{p.price}</div>
                </div>
                <div className="flex gap-2">
                  <button onClick={()=>remove(p.id)} className="px-3 py-1 bg-red-500 text-white rounded">Delete</button>
                </div>
              </div>
            ))}
          </div>
        </div>

      </main>
    </div>
  )
}
