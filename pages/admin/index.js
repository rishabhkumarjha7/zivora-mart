import Header from '../../components/Header'

export default function Admin(){
  return (
    <div>
      <Header />
      <main className="max-w-6xl mx-auto p-4">
        <h2 className="text-2xl font-bold">Admin Panel</h2>
        <p className="mt-4 text-gray-600">Add / Edit products (this is a UI scaffold; connect to Firestore to persist).</p>
      </main>
    </div>
  )
}
