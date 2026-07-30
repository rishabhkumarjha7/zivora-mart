import Header from '../components/Header'
import Footer from '../components/Footer'
import { useEffect } from 'react'

export default function Checkout(){
  useEffect(()=>{
    // load razorpay script dynamically
    const id = 'razorpay-js'
    if(!document.getElementById(id)){
      const s = document.createElement('script')
      s.id = id
      s.src = 'https://checkout.razorpay.com/v1/checkout.js'
      document.body.appendChild(s)
    }
  },[])

  const pay = async ()=>{
    // sample amount, in real app compute cart total
    const amount = 499
    const res = await fetch('/api/razorpay/create-order',{
      method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({amount})
    })
    const order = await res.json()
    if(order && order.id){
      const options = {
        key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
        amount: order.amount,
        currency: order.currency,
        name: 'Zivora Mart',
        description: 'Order payment',
        order_id: order.id,
        handler: function (response){
          // Verify signature on server
          fetch('/api/razorpay/verify',{
            method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(response)
          }).then(r=>r.json()).then(data=>{
            if(data.ok) alert('Payment verified — thank you!')
            else alert('Payment verification failed')
          })
        }
      }
      // @ts-ignore
      const rzp = new window.Razorpay(options)
      rzp.open()
    } else {
      alert('Could not create order')
    }
  }

  return (
    <div>
      <Header />
      <main className="max-w-4xl mx-auto p-4">
        <div className="bg-white p-6 rounded shadow">
          <h2 className="text-xl font-bold">Checkout</h2>
          <p className="mt-4 text-gray-600">Click pay to test Razorpay sandbox flow (ensure NEXT_PUBLIC_RAZORPAY_KEY_ID and server RAZORPAY_KEY_SECRET are set)</p>
          <div className="mt-4">
            <button onClick={pay} className="px-4 py-2 bg-green-600 text-white rounded">Pay ₹499 (test)</button>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
