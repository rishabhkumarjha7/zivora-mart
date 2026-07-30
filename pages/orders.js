import { useState, useEffect } from 'react'
import Header from '../components/Header'
import { auth, db } from '../lib/firebase'
import { collection, query, where, orderBy, onSnapshot } from 'firebase/firestore'
import { onAuthStateChanged } from 'firebase/auth'

export default function Orders(){
  const [user, setUser] = useState(null)
  const [orders, setOrders] = useState([])

  useEffect(()=>{
    const unsubAuth = onAuthStateChanged(auth, u=>{
      setUser(u)
      if(u){
        const q = query(collection(db,'orders'), where('userId','==',u.uid), orderBy('createdAt','desc'))
        const unsub = onSnapshot(q, snap=>{
          const arr = []
          snap.forEach(d=> arr.push({id:d.id,...d.data()}))
          setOrders(arr)
        })
        // cleanup
        return ()=>unsub()
      }
    })
    return ()=>unsubAuth()
  },[])

  return (
    <div>
      <Header />
      <main className="max-w-6xl mx-auto p-4">
        <h2 className="text-2xl font-bold">Your Orders</h2>
        <div className="mt-4 grid gap-3">
          {orders.length===0 && <div className="text-gray-600">No orders yet.</div>}
          {orders.map(o=> (
            <div key={o.id} className="border p-3 rounded bg-white">
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-semibold">Order: {o.razorpayOrderId || o.id}</div>
                  <div className="text-sm text-gray-600">Status: {o.status}</div>
                </div>
                <div className="text-right">
                  <div className="font-bold">₹{o.amount/100 || o.amount}</div>
                  <div className="text-sm text-gray-500">{o.currency}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  )
}
