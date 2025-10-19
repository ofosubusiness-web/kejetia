import { Link } from 'react-router-dom'

export default function Navbar(){
  return (
    <nav className="bg-white shadow">
      <div className="max-w-6xl mx-auto px-4 py-3 flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold text-indigo-600">Kejetia</Link>
        <div className="flex items-center gap-4">
          <Link to="/" className="text-sm hover:underline">Shop</Link>
          <Link to="/login" className="text-sm hover:underline">Login</Link>
          <Link to="/admin" className="text-sm hover:underline">Admin</Link>
        </div>
      </div>
    </nav>
  )
}
