'use client'
import React, { useState } from 'react'
import { useRouter, useParams } from 'next/navigation'
import { useApp } from '@/context/AppContext'
import toast from 'react-hot-toast'
import styles from './page.module.css'

export default function CartPage() {
  const { tableId } = useParams()
  const router = useRouter()
  const { state, dispatch, placeOrder } = useApp()
  const [placing, setPlacing] = useState(false)

  const total = state.cart.reduce((s, i) => s + (i.effectivePrice || i.price) * i.qty, 0)
  const tableNum = parseInt(tableId)

  const handlePlaceOrder = async () => {
    if (state.cart.length === 0) return
    setPlacing(true)
    try {
      const res = await placeOrder({
        tableId: tableNum,
        tableNumber: tableNum,
        items: state.cart,
        total,
      })
      if (res.success) {
        toast.success('🎉 Order placed successfully!')
        router.push(`/menu/${tableId}`)
      } else {
        toast.error(res.error || 'Failed to place order')
      }
    } catch {
      toast.error('Network error. Please try again.')
    } finally {
      setPlacing(false)
    }
  }

  const updateQty = (cartKey, delta) => {
    if (delta > 0) dispatch({ type: 'ADD_TO_CART', payload: { cartKey, ...(state.cart.find(i => (i.cartKey || i._id) === cartKey)) } })
    else dispatch({ type: 'REMOVE_FROM_CART', payload: cartKey })
  }

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <button className={styles.backBtn} onClick={() => router.push(`/menu/${tableId}`)}>← Menu</button>
        <h1 className={styles.title}>Your Cart</h1>
        <span className={styles.tableBadge}>Table {tableNum}</span>
      </header>

      <main className={styles.main}>
        {state.cart.length === 0 ? (
          <div className={styles.empty}>
            <div className={styles.emptyIcon}>🛒</div>
            <p className={styles.emptyText}>Your cart is empty</p>
            <button className={styles.browseBtn} onClick={() => router.push(`/menu/${tableId}`)}>Browse Menu →</button>
          </div>
        ) : (
          <>
            <div className={styles.items}>
              {state.cart.map(item => {
                const key = item.cartKey || item._id
                return (
                  <div key={key} className={styles.item}>
                    <div className={styles.itemImg}>
                      {item.image ? <img src={item.image} alt={item.name} /> : <span>🍽️</span>}
                    </div>
                    <div className={styles.itemInfo}>
                      <p className={styles.itemName}>{item.name}</p>
                      {item.selectedSize && <p className={styles.itemSize}>{item.selectedSize}</p>}
                      <p className={styles.itemPrice}>₹{(item.effectivePrice || item.price)} each</p>
                    </div>
                    <div className={styles.itemRight}>
                      <div className={styles.qtyControl}>
                        <button className={styles.qtyBtn} onClick={() => updateQty(key, -1)}>−</button>
                        <span className={styles.qty}>{item.qty}</span>
                        <button className={styles.qtyBtn} onClick={() => updateQty(key, 1)}>+</button>
                      </div>
                      <p className={styles.itemTotal}>₹{(item.effectivePrice || item.price) * item.qty}</p>
                    </div>
                  </div>
                )
              })}
            </div>

            <div className={styles.summary}>
              <div className={styles.summaryRow}><span>Subtotal</span><span>₹{total}</span></div>
              <div className={styles.summaryRow}><span>Tax (5%)</span><span>₹{Math.round(total * 0.05)}</span></div>
              <div className={`${styles.summaryRow} ${styles.summaryTotal}`}>
                <span>Total</span><span>₹{Math.round(total * 1.05)}</span>
              </div>
            </div>

            <button className={styles.orderBtn} onClick={handlePlaceOrder} disabled={placing}>
              {placing ? '⏳ Placing Order…' : '✅ Place Order'}
            </button>
            <button className={styles.clearBtn} onClick={() => dispatch({ type: 'CLEAR_CART' })}>Clear Cart</button>
          </>
        )}
      </main>
    </div>
  )
}
