'use client'
import React from 'react'
import { useRouter } from 'next/navigation'
import styles from './CartBar.module.css'

export default function CartBar({ count, total, tableId }) {
  const router = useRouter()
  return (
    <div className={styles.bar}>
      <div className={styles.info}>
        <span className={styles.badge}>{count}</span>
        <span className={styles.label}>{count} item{count !== 1 ? 's' : ''} in cart</span>
      </div>
      <div className={styles.right}>
        <span className={styles.total}>₹{total}</span>
        <button className={styles.btn} onClick={() => router.push(`/menu/cart/${tableId}`)}>
          View Cart →
        </button>
      </div>
    </div>
  )
}
