import React from 'react'
import styles from './Cart.module.css'

export default function Cart(){
  return (
    <div className={`container mx-auto px-4 py-8 ${styles.cartContainer}`}>
      <h1 className="text-2xl font-semibold">Giỏ hàng</h1>
      <p>Hiển thị các món đã thêm, số lượng, và tổng tiền.</p>
    </div>
  )
}
