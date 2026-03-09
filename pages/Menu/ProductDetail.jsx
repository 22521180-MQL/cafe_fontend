import React, { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import axios from 'axios'
import styles from './ProductDetail.module.css'

const SIZE_ORDER = ['S', 'M', 'L']

export default function ProductDetail(){
  const { slug } = useParams()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [size, setSize] = useState('M')
  const [qty, setQty] = useState(1)

  useEffect(() => {
    let mounted = true
    setLoading(true)
    axios.get(`http://localhost:8000/api/menu/items/${slug}/`)
      .then(res => {
        if(!mounted) return
        setProduct(res.data)
        // choose default size if available
        const prices = res.data.prices || {}
        const firstAvailable = SIZE_ORDER.find(k => prices[k] != null)
        if(firstAvailable) setSize(firstAvailable)
      })
      .catch(err => {
        setError(err?.response?.data || err.message)
      })
      .finally(() => setLoading(false))
    return () => { mounted = false }
  }, [slug])

  if(loading) return <div className={`container mx-auto px-4 py-8 ${styles.detailContainer}`}>Đang tải...</div>
  if(error) return <div className={`container mx-auto px-4 py-8 ${styles.detailContainer}`}>Lỗi: {JSON.stringify(error)}</div>
  if(!product) return <div className={`container mx-auto px-4 py-8 ${styles.detailContainer}`}><p>Sản phẩm không tồn tại.</p></div>

  const prices = product.prices || {}
  const unitPrice = prices[size] ?? 0

  function addToCart(){
    const item = { slug: product.slug, name: product.name, size, qty, unitPrice }
    const raw = localStorage.getItem('cart')
    const cart = raw ? JSON.parse(raw) : []
    cart.push(item)
    localStorage.setItem('cart', JSON.stringify(cart))
    alert('Đã thêm vào giỏ hàng')
  }

  return (
    <div className={`container mx-auto px-4 py-8 ${styles.detailContainer}`}>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-gray-100 h-72 flex items-center justify-center">
          {product.image ? <img src={product.image} alt={product.name} className="max-h-72" /> : 'HÌNH ẢNH LỚN'}
        </div>
        <div>
          <h1 className="text-2xl font-semibold">{product.name}</h1>
          <p className="text-slate-600 my-3">{product.description || ''}</p>

          <div className="mb-4">
            <div className="font-medium">CHỌN SIZE:</div>
            <div className="flex gap-3 mt-2">
              {SIZE_ORDER.map(k => (
                <button
                  key={k}
                  onClick={() => setSize(k)}
                  disabled={prices[k] == null}
                  className={`px-3 py-2 border rounded ${size === k ? 'bg-amber-500 text-white' : 'bg-white'} ${prices[k] == null ? 'opacity-40 cursor-not-allowed' : ''}`}
                >
                  {k} {prices[k] != null ? `(${prices[k].toLocaleString()})` : '(không có)'}
                </button>
              ))}
            </div>
          </div>

          <div className="mb-4">
            <div className="font-medium">SỐ LƯỢNG:</div>
            <div className="flex items-center gap-3 mt-2">
              <button onClick={() => setQty(q => Math.max(1, q-1))} className="px-3 py-1 border rounded">-</button>
              <div className="px-3">{qty}</div>
              <button onClick={() => setQty(q => q+1)} className="px-3 py-1 border rounded">+</button>
            </div>
          </div>

          <div className="mt-6">
            <div className="text-lg font-semibold mb-3">Tổng: {(unitPrice * qty).toLocaleString()} VND</div>
            <button onClick={addToCart} className="bg-amber-500 text-white px-4 py-2 rounded">🛒 Thêm vào giỏ hàng</button>
          </div>
        </div>
      </div>
    </div>
  )
}
