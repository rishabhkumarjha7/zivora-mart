import Header from '../components/Header'

export default function Cart(){
  return (
    <div>
      <Header />
      <main className="max-w-4xl mx-auto p-4">
        <div className="bg-white p-6 rounded shadow">
          <h2 className="text-xl font-bold">Your Cart</h2>
          <p className="mt-4 text-gray-600">Cart handling is localStorage-based in this scaffold. Checkout connects to Razorpay sandbox via API route.</p>
        </div>
      </main>
    </div>
  )
}
