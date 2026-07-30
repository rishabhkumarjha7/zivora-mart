import { auth } from '../..//lib/firebase'
import { createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut } from 'firebase/auth'
import { useState } from 'react'
import Header from '../components/Header'

export default function Auth(){
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState('')

  const signup = async ()=>{
    try{
      await createUserWithEmailAndPassword(auth, email, password)
      setMessage('Signup successful')
    }catch(err){
      setMessage(err.message)
    }
  }
  const login = async ()=>{
    try{
      await signInWithEmailAndPassword(auth, email, password)
      setMessage('Login successful')
    }catch(err){
      setMessage(err.message)
    }
  }
  const logout = async ()=>{
    await signOut(auth)
    setMessage('Signed out')
  }

  return (
    <div>
      <Header />
      <main className="max-w-4xl mx-auto p-4">
        <div className="bg-white p-6 rounded shadow">
          <h2 className="text-xl font-bold">Sign In / Sign Up</h2>

          <div className="mt-4 grid grid-cols-1 gap-2">
            <input className="border p-2 rounded" value={email} onChange={e=>setEmail(e.target.value)} placeholder="Email" />
            <input className="border p-2 rounded" type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="Password" />
            <div className="flex gap-2">
              <button onClick={signup} className="px-4 py-2 bg-green-600 text-white rounded">Sign up</button>
              <button onClick={login} className="px-4 py-2 bg-blue-600 text-white rounded">Log in</button>
              <button onClick={logout} className="px-4 py-2 bg-gray-200 rounded">Log out</button>
            </div>
            <div className="text-sm text-gray-600">{message}</div>

            <div className="mt-4 text-sm text-gray-500">Phone OTP sign-in requires Firebase reCAPTCHA setup; see README for instructions.</div>
          </div>
        </div>
      </main>
    </div>
  )
}
