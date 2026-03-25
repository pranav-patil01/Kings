'use client'
import React from 'react'
import { useApp } from '@/context/AppContext'
import styles from './MenuItemCard.module.css'

export default function MenuItemCard({ item }) {
  const { state, dispatch } = useApp()

  const cartKey = item._id
  const cartItem = state.cart.find(i => (i.cartKey || i._id) === cartKey)
  const qty = cartItem?.qty || 0

  const addToCart = () => {
    dispatch({ type: 'ADD_TO_CART', payload: { ...item, cartKey, effectivePrice: item.price } })
  }
  const removeFromCart = () => {
    dispatch({ type: 'REMOVE_FROM_CART', payload: cartKey })
  }

  return (
    <div className={`${styles.card} ${!item.available ? styles.unavailable : ''}`}>
      <div className={styles.imgWrap}>
        {item.image
          ? <img src={item.image} alt={item.name} loading="lazy" />
          : <div className={styles.imgPlaceholder}>🍽️</div>
        }
        {item.popular && <span className={styles.popularBadge}>⭐ Popular</span>}
      </div>
      <div className={styles.body}>
        <p className={styles.name}>{item.name}</p>
        {item.description && <p className={styles.desc}>{item.description}</p>}
        <div className={styles.footer}>
          <span className={styles.price}>₹{item.price}</span>
          {qty === 0 ? (
            <button className={styles.addBtn} onClick={addToCart}>+ Add</button>
          ) : (
            <div className={styles.qtyControl}>
              <button className={styles.qtyBtn} onClick={removeFromCart}>−</button>
              <span className={styles.qty}>{qty}</span>
              <button className={styles.qtyBtn} onClick={addToCart}>+</button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
