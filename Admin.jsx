import { useEffect, useState } from 'react'
import { supabase } from '../supabaseClient'

export default function Admin(){
  const [products, setProducts] = useState([])
  const [name,setName] = useState('')
  const [price,setPrice] = useState('')
  const [image,setImage] = useState('')

  useEffect(()=>{ fetchProducts() },[])

  async function fetchProducts(){
    const { data } = await supabase.from('products').select('*').order('created_at',{ascending:false})
    setProducts(data||[])
  }

  async function addProduct(e){
    e.preventDefault()
    const { error } = await supabase.from('products').insert([{ name, price: parseFloat(price)||0, image_url: image }])
    if(error) alert(error.message)
    else { setName(''); setPrice(''); setImage(''); fetchProducts(); }
  }

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h2 className="text-2xl font-bold mb-4">Admin Dashboard</h2>
      <form onSubmit={addProduct} className="bg-white p-4 rounded shadow mb-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <input placeholder="Name" value={name} onChange={e=>setName(e.target.value)} className="p-2 border rounded" />
          <input placeholder="Price" value={price} onChange={e=>setPrice(e.target.value)} className="p-2 border rounded" />
          <input placeholder="Image URL" value={image} onChange={e=>setImage(e.target.value)} className="p-2 border rounded" />
        </div>
        <button className="mt-3 bg-indigo-600 text-white py-2 px-4 rounded">Add product</button>
      </form>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {products.map(p=>(
          <div key={p.id} className="bg-white p-4 rounded shadow">
            <div className="font-semibold">{p.name}</div>
            <div className="text-slate-600">${p.price}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
