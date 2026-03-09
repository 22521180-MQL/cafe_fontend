import React from 'react'
import { Link } from 'react-router-dom'

export default function Navbar() {
  return (
    <header className="bg-white shadow">
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        <Link to="/" className="text-xl font-bold">SIX CAFE</Link>
        <nav className="space-x-4">
          <Link to="/menu" className="text-slate-700">Menu</Link>
          <Link to="/cart" className="text-slate-700">Cart</Link>
          <Link to="/login" className="text-slate-700">Login</Link>
        </nav>
      </div>
    </header>
  )
}
