import React from 'react'
import styles from './Success.module.css'

export default function Success(){
  return (
    <div className={`container mx-auto px-4 py-8 text-center ${styles.successContainer}`}>
      <h1 className="text-2xl font-semibold">Đặt hàng thành công</h1>
      <p>Cảm ơn bạn đã đặt hàng! Mã đơn hàng của bạn sẽ được gửi qua email.</p>
    </div>
  )
}
