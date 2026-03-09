import React from 'react'
import { Link } from 'react-router-dom'

export default function HeroSection(){
  return (
    <section className="h-64 flex items-center justify-center bg-gradient-to-b from-slate-800 to-slate-900 text-white">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-3xl sm:text-4xl font-bold mb-3">Nụ cười là hương vị ngọt ngào nhất trong mỗi ngày mới. 
            Từ những ly cà phê đậm đà, những tách trà thanh mát, đến từng lời chào thân quen.
          </h1>
        </div>
      </div>
    </section>
  )
}
