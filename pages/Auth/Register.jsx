import React from 'react'
import styles from './Register.module.css'

export default function Register(){
  return (
    <div className={`container mx-auto px-4 py-8 ${styles.registerContainer}`}>
      <h1 className="text-2xl font-semibold">Đăng ký</h1>
      <p>Form đăng ký tài khoản</p>
    </div>
  )
}
