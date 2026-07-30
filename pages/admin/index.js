import Header from '../../components/Header'
import { useState, useEffect } from 'react'
import { db, auth } from '../../lib/firebase'
import { collection, addDoc, query, onSnapshot, deleteDoc, doc, getDoc } from 'firebase/firestore'
import { onAuthStateChanged } from 'firebase/auth'

export default function Admin(){
  const [title, setTitle] = useState('')
  const [price, setPrice] = useState('')
  const [imageUrl, setImageUrl] = useState('')
  const [imageFile, setImageFile] = useState(null)
  const [products, setProducts] = useState([])
  const [user, setUser] = useState(null)
  const [isAdmin, setIsAdmin] = useState(false)

  useEffect(()=>{
    const unsubAuth = onAuthStateChanged(auth, u=>{
      setUser(u)
      if(u){
        const admRef = doc(db,'admins',u.uid)
        getDoc(admRef).then(d=>{ if(d.exists()) setIsAdmin(true) })
      }
    })
    const q = query(collection(db,'products'))
    const unsub = onSnapshot(q, snap=>{
      const arr = []
      snap.forEach(d=> arr.push({id:d.id,...d.data()}))
      setProducts(arr)
    })
    return ()=>{ unsub(); unsubAuth() }
  },[])

  const handleFile = (e)=>{
    const f = e.target.files[0]
    setImageFile(f)
  }

  const uploadImage = async (file)=>{
    // convert to base64
    return await new Promise((resolve, reject)=>{
      const reader = new FileReader()
      reader.onload = async ()=>{
        const dataUrl = reader.result
        const res = await fetch('/api/upload-image',{
          method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({imageBase64:dataUrl, filename:file.name})
        })
        const j = await res.json()
        if(res.ok) resolve(j.url)
        else reject(j)
      }
      reader.onerror = reject
      reader.readAsDataURL(file)
    })
  }

  const addProduct = async ()=>{
    if(!isAdmin) return alert('Only admins can add products')
    if(!title||!price) return alert('title and price required')
    let img = imageUrl
    try{
      if(imageFile) img = await uploadImage(imageFile)
    }catch(err){ console.error(err); alert('image upload failed'); return }

    const docRef = await addDoc(collection(db,'products'),{title,price:Number(price),image:img})

    // index to Algolia via server API (requires admin token)
    try{
      const idToken = await auth.currentUser.getIdToken()
      await fetch('/api/algolia/index',{
        method:'POST',
        headers:{'Content-Type':'application/json','Authorization': `Bearer ${idToken}`},
        body: JSON.stringify({product:{id:docRef.id,title,price:Number(price),image:img}})
      })
    }catch(e){ console.warn('algolia index failed', e) }

    setTitle(''); setPrice(''); setImageUrl(''); setImageFile(null)
  }
  const remove = async (id)=>{
    if(!isAdmin) return alert('Only admins can delete products')
    await deleteDoc(doc(db,'products',id))
  }

  if(user && !isAdmin) return (
    <div>
      <Header />
      <main className="max-w-6xl mx-auto p-4">
        <div className="bg-white p-6 rounded shadow">Access denied. You are signed in but not an admin.</div>
      </main>
    </div>
  )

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
            <input className="border p-2 rounded" placeholder="Image URL (or upload below)" value={imageUrl} onChange={e=>setImageUrl(e.target.value)} />
          </div>
          <div className="mt-2">
            <input type="file" accept="image/*" onChange={handleFile} />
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
                <div className="flex gap-3 items-center">
                  {p.image ? <img src={p.image} className="w-16 h-16 object-cover rounded" alt="" /> : null}
                  <div>
                    <div className="font-semibold">{p.title}</div>
                    <div className="text-sm text-gray-600">₹{p.price}</div>
                  </div>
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
