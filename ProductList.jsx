import { useEffect, useState } from 'react'
import { supabase } from '../supabaseClient'

export default function ProductList(){
  const [products, setProducts] = useState([])

  useEffect(()=>{
    fetchProducts()
  },[])

  async function fetchProducts(){
    const { data, error } = await supabase.from('products').select('*').order('created_at',{ascending:false})
    if(error){ console.error(error); return }
    setProducts(data || [])
  }

  return (
    <div className="max-w-6xl mx-auto p-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {products.map(p=>(
        <div key={p.id} className="bg-white rounded shadow p-4 flex flex-col">
          <img src={p.image_url || 'https://via.placeholder.com/300'} alt={p.name} className="w-full h-40 object-cover rounded mb-3" />
          <h3 className="font-semibold text-lg">{p.name}</h3>
          <p className="text-slate-600 mt-1">${p.price}</p>
          <div className="mt-auto pt-3">
            <button className="w-full bg-indigo-600 text-white py-2 rounded">Add to cart</button>
          </div>
        </div>
      ))}
    </div>
  )
}
