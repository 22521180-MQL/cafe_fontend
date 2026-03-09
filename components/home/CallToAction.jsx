import React from 'react'
import { Link } from 'react-router-dom'

export default function CallToAction(){
  return (
    <section className="bg-slate-50 py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mx-auto text-center p-8 border rounded-lg shadow">
          <h2 className="text-2xl font-bold mb-3">Bắt đầu đặt hàng ngay!</h2>
          <p className="text-slate-700 mb-6">Chọn món yêu thích, thêm vào giỏ và hoàn tất thanh toán chỉ trong vài bước.</p>
          <Link to="/menu" className="inline-block bg-amber-500 text-white px-6 py-3 rounded-md font-medium">Đặt hàng ngay</Link>
        </div>
      </div>
    </section>
  )
}
