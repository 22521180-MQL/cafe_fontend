import React from 'react'
import styles from './Login.module.css'

export default function Login(){
  return (
    <div className={`container mx-auto px-4 py-8 ${styles.loginContainer}`}>
      <h1 className="text-2xl font-semibold">Đăng nhập</h1>
      <p>Form đăng nhập</p>
    </div>
  )
}
