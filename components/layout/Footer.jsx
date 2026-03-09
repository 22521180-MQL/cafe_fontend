import React from 'react'

export default function Footer(){
  return (
    <footer className="bg-slate-800 text-white py-6">
      <div className="container mx-auto px-4 text-center">
        <div>© {new Date().getFullYear()} Cafe — Phone: 0123-456-789 — Email: info@cafe.local</div>
      </div>
    </footer>
  )
}
