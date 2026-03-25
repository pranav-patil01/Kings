'use client'
import React, { useState, useRef } from 'react'
import { useRouter, useParams } from 'next/navigation'
import { useApp } from '@/context/AppContext'
import { CATEGORIES } from '@/lib/seedData'
import MenuItemCard from '@/components/customer/MenuItemCard'
import CartBar from '@/components/customer/CartBar'
import styles from './page.module.css'

export default function MenuPage() {
  const { tableId } = useParams()
  const router = useRouter()
  const { state } = useApp()
  const [activeCategory, setActiveCategory] = useState('all')
  const [search, setSearch] = useState('')
  const categoryRefs = useRef({})

  const tableNum = parseInt(tableId)

  const filtered = state.menuItems.filter(item => {
    const matchCat = activeCategory === 'all' || item.category === activeCategory
    const matchSearch = item.name.toLowerCase().includes(search.toLowerCase())
    return matchCat && matchSearch && item.available
  })

  const grouped = CATEGORIES.map(cat => ({
    ...cat, items: filtered.filter(i => i.category === cat.id)
  })).filter(cat => cat.items.length > 0)

  const cartCount = state.cart.reduce((s, i) => s + i.qty, 0)
  const cartTotal = state.cart.reduce((s, i) => s + (i.effectivePrice || i.price) * i.qty, 0)

  const scrollToCategory = (catId) => {
    setActiveCategory(catId)
    const el = categoryRefs.current[catId]
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 130
      window.scrollTo({ top, behavior: 'smooth' })
    }
  }

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div className={styles.headerTop}>
          <button className={styles.backBtn} onClick={() => router.push('/')}>← Back</button>
          <div className={styles.headerCenter}>
            <span className={styles.restaurantName}>Kings <span>Spark</span> ⚡</span>
            <span className={styles.tableBadge}>Table {tableNum}</span>
          </div>
          <div className={styles.headerRight}>
            {cartCount > 0 && (
              <button className={styles.cartBtn} onClick={() => router.push(`/menu/cart/${tableId}`)}>
                🛒 <span className={styles.cartBadge}>{cartCount}</span>
              </button>
            )}
            <button className={styles.barBtn} onClick={() => router.push(`/menu/bar/${tableId}`)}>
              🍺 Bar
            </button>
          </div>
        </div>

        <div className={styles.searchWrap}>
          <span className={styles.searchIcon}>🔍</span>
          <input
            className={styles.searchInput}
            placeholder="Search dishes…"
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
          {search && <button className={styles.searchClear} onClick={() => setSearch('')}>✕</button>}
        </div>

        <div className={styles.tabs}>
          <button className={`${styles.tab} ${activeCategory === 'all' ? styles.tabActive : ''}`} onClick={() => setActiveCategory('all')}>All</button>
          {CATEGORIES.map(cat => {
            const has = state.menuItems.some(i => i.category === cat.id && i.available)
            if (!has) return null
            return (
              <button key={cat.id} className={`${styles.tab} ${activeCategory === cat.id ? styles.tabActive : ''}`} onClick={() => scrollToCategory(cat.id)}>
                {cat.emoji} {cat.name}
              </button>
            )
          })}
        </div>
      </header>

      <main className={styles.main}>
        {grouped.length === 0 ? (
          <div className={styles.empty}>
            <div className={styles.emptyIcon}>🍃</div>
            <p>No dishes found</p>
          </div>
        ) : grouped.map((cat, idx) => (
          <section
            key={cat.id}
            ref={el => categoryRefs.current[cat.id] = el}
            className={styles.section}
            style={{ animationDelay: `${idx * 0.05}s` }}
          >
            <div className={styles.sectionHeader}>
              <span className={styles.sectionEmoji}>{cat.emoji}</span>
              <h2 className={styles.sectionTitle}>{cat.name}</h2>
              <div className={styles.sectionLine} />
              <span className={styles.sectionCount}>{cat.items.length}</span>
            </div>
            <div className={styles.grid}>
              {cat.items.map(item => <MenuItemCard key={item._id} item={item} />)}
            </div>
          </section>
        ))}
        <div style={{ height: cartCount > 0 ? 80 : 32 }} />
      </main>

      {cartCount > 0 && <CartBar count={cartCount} total={cartTotal} tableId={tableId} />}
    </div>
  )
}
