import React from 'react'
import styles from './Checkout.module.css'

export default function Checkout(){
  return (
    <div className={`container mx-auto px-4 py-8 ${styles.checkoutContainer}`}>
      <h1 className="text-2xl font-semibold">Thanh toán</h1>
      <p>Form nhập thông tin giao hàng và phương thức thanh toán.</p>
    </div>
  )
}
