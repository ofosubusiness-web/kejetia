import ProductList from '../components/ProductList'
import OrderTracking from '../components/OrderTracking'
import VideoCall from '../components/VideoCall'

export default function Home(){
  return (
    <div>
      <header className="text-center py-10">
        <h1 className="text-4xl font-bold">Welcome to Kejetia</h1>
        <p className="mt-2 text-slate-600">Shop local. Track deliveries. Connect with sellers via video.</p>
      </header>

      <section className="py-6">
        <h2 className="max-w-6xl mx-auto px-4 text-2xl font-semibold mb-4">Products</h2>
        <ProductList />
      </section>

      <section className="py-6 bg-slate-100">
        <h2 className="max-w-6xl mx-auto px-4 text-2xl font-semibold mb-4">Order Tracking (Live)</h2>
        <OrderTracking />
      </section>

      <section className="py-6">
        <h2 className="max-w-6xl mx-auto px-4 text-2xl font-semibold mb-4">Video Call</h2>
        <VideoCall />
      </section>
    </div>
  )
}
