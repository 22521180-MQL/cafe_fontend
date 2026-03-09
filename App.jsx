import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home/Home'
import Menu from './pages/Menu/Menu'
import ProductDetail from './pages/Menu/ProductDetail'
import Cart from './pages/Orders/Cart'
import Checkout from './pages/Orders/Checkout'
import Success from './pages/Orders/Success'
import Login from './pages/Auth/Login'
import Register from './pages/Auth/Register'
import BaseLayout from './components/layout/BaseLayout'

export default function App() {
  return (
    <BaseLayout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/menu" element={<Menu />} />
        <Route path="/product/:slug" element={<ProductDetail />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/success" element={<Success />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Routes>
    </BaseLayout>
  )
}
