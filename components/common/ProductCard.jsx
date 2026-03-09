import React from 'react'
import { Link } from 'react-router-dom'

export default function ProductCard({ slug, name, prices, image }) {
  const basePrice = prices?.M || Object.values(prices || {})[0] || 0
  return (
    <article className="border rounded-lg overflow-hidden shadow-sm">
      <Link to={`/product/${slug}`} className="block hover:opacity-95">
        <div className="h-40 bg-gray-100 flex items-center justify-center">{image ? <img src={image} alt={name} className="max-h-40" /> : 'Image'}</div>
        <div className="p-3">
          <h3 className="font-semibold">{name}</h3>
          <div className="text-sm text-slate-600">{basePrice.toLocaleString()} VND</div>
        </div>
      </Link>
    </article>
  )
}
