import React, { useState, useEffect } from 'react'
import axios from 'axios'
import ProductCard from '../../components/common/ProductCard'
import styles from './Menu.module.css'

export default function Menu(){
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [category, setCategory] = useState(null)

  useEffect(() => {
    let mounted = true
    setLoading(true)
    axios.get('http://localhost:8000/api/menu/items/')
      .then(res => {
        if(!mounted) return
        const results = res.data.results || []
        setItems(results)
        // set default category to first item's category.slug
        if(results.length > 0) setCategory(results[0].category.slug)
      })
      .catch(err => {
        setError(err?.response?.data || err.message)
      })
      .finally(() => setLoading(false))
    return () => { mounted = false }
  }, [])

  const categories = Array.from(new Map(items.map(i => [i.category.slug, i.category])).values())
  const filtered = category ? items.filter(i => i.category.slug === category) : items

  if(loading) return <div className="container mx-auto px-4 py-8">Đang tải...</div>
  if(error) return <div className="container mx-auto px-4 py-8">Lỗi: {JSON.stringify(error)}</div>

  return (
    <div className={`container mx-auto px-4 py-8 ${styles.menuContainer}`}>
      <h1 className="text-2xl font-semibold mb-4">Menu</h1>

      {/* Categories horizontal bar */}
      <div className="mb-6 overflow-x-auto">
        <div className="flex gap-3">
          {categories.map(cat => (
            <button
              key={cat.slug}
              onClick={() => setCategory(cat.slug)}
              className={`px-4 py-2 rounded-full whitespace-nowrap ${category === cat.slug ? 'bg-amber-500 text-white' : 'bg-slate-100 text-slate-700'}`}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {filtered.map(p => (
          <ProductCard key={p.id} slug={p.slug} name={p.name} prices={p.prices} image={p.image} />
        ))}
      </div>
    </div>
  )
}
