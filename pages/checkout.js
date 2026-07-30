import Header from '../components/Header'

export default function Checkout(){
  return (
    <div>
      <Header />
      <main className="max-w-4xl mx-auto p-4">
        <div className="bg-white p-6 rounded shadow">
          <h2 className="text-xl font-bold">Checkout</h2>
          <p className="mt-4 text-gray-600">This route demonstrates Razorpay integration. You will need to set API keys in environment variables and a serverless API route to create an order.</p>
        </div>
      </main>
    </div>
  )
}
