import { useState } from 'react'
import { supabase } from '../supabaseClient'

export default function Login(){
  const [email, setEmail] = useState('')
  async function handleSubmit(e){
    e.preventDefault()
    const { error } = await supabase.auth.signInWithOtp({ email })
    if(error) alert(error.message)
    else alert('Check your email for a login link.')
  }
  return (
    <div className="max-w-md mx-auto mt-16">
      <form onSubmit={handleSubmit} className="bg-white p-6 rounded shadow">
        <h2 className="text-xl font-semibold mb-3">Login / Sign up</h2>
        <input className="w-full border p-2 rounded mb-3" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
        <button className="w-full bg-indigo-600 text-white py-2 rounded">Send login link</button>
      </form>
    </div>
  )
}
