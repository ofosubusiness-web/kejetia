import { useEffect, useState } from 'react'
import { supabase } from '../supabaseClient'

export default function OrderTracking(){
  const [orders, setOrders] = useState([])

  useEffect(()=>{
    getOrders()
    // subscribe to realtime updates (Supabase Realtime)
    const channel = supabase.channel('public:orders')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'orders' }, payload => {
        getOrders()
      })
      .subscribe()
    return ()=> supabase.removeChannel(channel)
  },[])

  async function getOrders(){
    const { data } = await supabase.from('orders').select('*').order('updated_at',{ascending:false})
    setOrders(data || [])
  }

  return (
    <div className="max-w-4xl mx-auto p-4">
      <h2 className="text-xl font-bold mb-4">Order tracking</h2>
      <ul className="space-y-3">
        {orders.map(o=>(
          <li key={o.id} className="bg-white p-3 rounded shadow flex justify-between">
            <div>
              <div className="font-medium">Order {o.id}</div>
              <div className="text-sm text-slate-600">Customer: {o.customer_email}</div>
            </div>
            <div className="text-right">
              <div className="font-semibold">{o.status}</div>
              <div className="text-xs text-slate-500">{o.updated_at}</div>
            </div>
          </li>
        ))}
        {orders.length===0 && <li className="text-slate-500">No orders yet.</li>}
      </ul>
    </div>
  )
}
