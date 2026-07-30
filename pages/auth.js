import Header from '../components/Header'

export default function Auth(){
  return (
    <div>
      <Header />
      <main className="max-w-4xl mx-auto p-4">
        <div className="bg-white p-6 rounded shadow">
          <h2 className="text-xl font-bold">Sign In / Sign Up</h2>
          <p className="mt-4 text-gray-600">Firebase Auth (email/phone) can be wired here.</p>
        </div>
      </main>
    </div>
  )
}
