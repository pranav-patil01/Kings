'use client'
import React, { useState } from 'react'
import { useRouter, useParams } from 'next/navigation'
import { useApp } from '@/context/AppContext'
import { BAR_CATEGORIES, SPIRIT_SIZES, BEER_SIZES } from '@/lib/seedData'
import CartBar from '@/components/customer/CartBar'
import styles from './page.module.css'

export default function BarPage() {
  const { tableId } = useParams()
  const router = useRouter()
  const { state, dispatch } = useApp()
  const [activeCategory, setActiveCategory] = useState('all')
  const [sizeModal, setSizeModal] = useState(null) // { item }

  const barItems = state.barItems.filter(i => i.available)
  const filtered = activeCategory === 'all' ? barItems : barItems.filter(i => i.category === activeCategory)

  const cartCount = state.cart.reduce((s, i) => s + i.qty, 0)
  const cartTotal = state.cart.reduce((s, i) => s + (i.effectivePrice || i.price) * i.qty, 0)

  const addWithSize = (item, size) => {
    const effectivePrice = Math.round(item.price * size.multiplier)
    const cartKey = `${item._id}-${size.ml}`
    dispatch({
      type: 'ADD_TO_CART',
      payload: { ...item, cartKey, effectivePrice, selectedSize: size.label },
    })
    setSizeModal(null)
  }

  const handleAddItem = (item) => {
    if (item.hasSizes) {
      setSizeModal(item)
      return
    }
    dispatch({ type: 'ADD_TO_CART', payload: { ...item, cartKey: item._id, effectivePrice: item.price } })
  }

  const getCartQty = (item) => {
    if (item.hasSizes) {
      const sizes = item.sizeType === 'beer' ? BEER_SIZES : SPIRIT_SIZES
      return sizes.reduce((s, sz) => {
        const ci = state.cart.find(i => i.cartKey === `${item._id}-${sz.ml}`)
        return s + (ci?.qty || 0)
      }, 0)
    }
    return state.cart.find(i => (i.cartKey || i._id) === item._id)?.qty || 0
  }

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <button className={styles.backBtn} onClick={() => router.push(`/menu/${tableId}`)}>← Menu</button>
        <div className={styles.headerCenter}>
          <span className={styles.title}>🍺 Bar Menu</span>
          <span className={styles.tableBadge}>Table {tableId}</span>
        </div>
        {cartCount > 0 && (
          <button className={styles.cartBtn} onClick={() => router.push(`/menu/cart/${tableId}`)}>
            🛒 <span className={styles.cartBadge}>{cartCount}</span>
          </button>
        )}
      </header>

      <div className={styles.tabs}>
        <button className={`${styles.tab} ${activeCategory === 'all' ? styles.tabActive : ''}`} onClick={() => setActiveCategory('all')}>All</button>
        {BAR_CATEGORIES.map(cat => {
          const has = barItems.some(i => i.category === cat.id)
          if (!has) return null
          return (
            <button key={cat.id} className={`${styles.tab} ${activeCategory === cat.id ? styles.tabActive : ''}`} onClick={() => setActiveCategory(cat.id)}>
              {cat.emoji} {cat.name}
            </button>
          )
        })}
      </div>

      <main className={styles.main}>
        <div className={styles.grid}>
          {filtered.map((item, idx) => {
            const qty = getCartQty(item)
            return (
              <div key={item._id} className={styles.card} style={{ animationDelay: `${idx * 0.04}s` }}>
                <div className={styles.imgWrap}>
                  {item.image ? <img src={item.image} alt={item.name} loading="lazy" /> : <div className={styles.imgPlaceholder}>🍺</div>}
                  {item.popular && <span className={styles.popularTag}>⭐</span>}
                </div>
                <div className={styles.body}>
                  <p className={styles.itemName}>{item.name}</p>
                  <p className={styles.itemDesc}>{item.description}</p>
                  <div className={styles.footer}>
                    <span className={styles.price}>₹{item.price}{item.hasSizes ? '+' : ''}</span>
                    <button className={`${styles.addBtn} ${qty > 0 ? styles.addBtnActive : ''}`} onClick={() => handleAddItem(item)}>
                      {qty > 0 ? `${qty} Added ✓` : item.hasSizes ? 'Choose Size' : '+ Add'}
                    </button>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
        <div style={{ height: cartCount > 0 ? 80 : 32 }} />
      </main>

      {/* Size selection modal */}
      {sizeModal && (
        <div className={styles.overlay} onClick={() => setSizeModal(null)}>
          <div className={styles.sizeModal} onClick={e => e.stopPropagation()}>
            <div className={styles.sizeModalHeader}>
              <h3>{sizeModal.name}</h3>
              <button onClick={() => setSizeModal(null)}>✕</button>
            </div>
            <p className={styles.sizeModalSub}>Base price ₹{sizeModal.price} · Select size</p>
            <div className={styles.sizeGrid}>
              {(sizeModal.sizeType === 'beer' ? BEER_SIZES : SPIRIT_SIZES).map(sz => (
                <button key={sz.ml} className={styles.sizeBtn} onClick={() => addWithSize(sizeModal, sz)}>
                  <span className={styles.sizeMl}>{sz.label}</span>
                  <span className={styles.sizePrice}>₹{Math.round(sizeModal.price * sz.multiplier)}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {cartCount > 0 && <CartBar count={cartCount} total={cartTotal} tableId={tableId} />}
    </div>
  )
}
