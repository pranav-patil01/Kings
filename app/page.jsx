'use client'
import React, { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useApp } from '@/context/AppContext'
import { CATEGORIES } from '@/lib/seedData'
import styles from './page.module.css'

export default function LandingPage() {
  const router = useRouter()
  const { state } = useApp()
  const [showTableModal, setShowTableModal] = useState(false)
  const [activeCategory, setActiveCategory] = useState('all')

  const allItems = state.menuItems.filter(i => i.available)
  const displayed = activeCategory === 'all'
    ? allItems.slice(0, 12)
    : allItems.filter(i => i.category === activeCategory).slice(0, 8)

  const handleTableSelect = (table) => {
    if (table.status === 'occupied') return
    router.push(`/menu/${table.number}`)
  }

  const availableTables = state.tables.filter(t => t.status === 'available')

  return (
    <div className={styles.page}>
      {/* Decorative background */}
      <div className={styles.bgDecor}>
        <div className={styles.bgCircle1} />
        <div className={styles.bgCircle2} />
        <div className={styles.bgWave} />
      </div>

      {/* Top bar */}
      <header className={styles.topbar}>
        <div className={styles.brand}>
          <div className={styles.brandLogo}>⚡</div>
          <div>
            <div className={styles.brandName}>Kings <span>Spark</span></div>
            <div className={styles.brandTagline}>Royal Flavours · Smart Ordering</div>
          </div>
        </div>
        <button className={styles.adminBtn} onClick={() => router.push('/admin')}>
          Admin Panel →
        </button>
      </header>

      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroBadge}>⭐ Premium Dining Experience</div>
        <h1 className={styles.heroTitle}>
          Kings <span className={styles.heroSpark}>Spark</span> ⚡
        </h1>
        <p className={styles.heroSub}>
          Fresh ingredients · Authentic recipes · Served with love
        </p>
        <button className={styles.heroBtn} onClick={() => setShowTableModal(true)}>
          <span>🍽️ Start Ordering</span>
          <span className={styles.heroBtnArrow}>→</span>
        </button>
        <div className={styles.heroStats}>
          <div className={styles.heroStat}>
            <span className={styles.heroStatNum}>{allItems.length}</span>
            <span className={styles.heroStatLabel}>Dishes</span>
          </div>
          <div className={styles.heroStatDiv} />
          <div className={styles.heroStat}>
            <span className={styles.heroStatNum}>{CATEGORIES.length}</span>
            <span className={styles.heroStatLabel}>Categories</span>
          </div>
          <div className={styles.heroStatDiv} />
          <div className={styles.heroStat}>
            <span className={styles.heroStatNum}>{availableTables.length}</span>
            <span className={styles.heroStatLabel}>Free Tables</span>
          </div>
        </div>
      </section>

      {/* Menu Preview */}
      <section className={styles.preview}>
        <div className={styles.previewHeader}>
          <h2 className={styles.previewTitle}>🍴 Today&rsquo;s Menu</h2>
          <button className={styles.previewCta} onClick={() => setShowTableModal(true)}>See Full Menu →</button>
        </div>

        <div className={styles.tabs}>
          <button className={`${styles.tab} ${activeCategory === 'all' ? styles.tabActive : ''}`} onClick={() => setActiveCategory('all')}>All</button>
          {CATEGORIES.slice(0, 6).map(cat => {
            const has = allItems.some(i => i.category === cat.id)
            if (!has) return null
            return (
              <button key={cat.id} className={`${styles.tab} ${activeCategory === cat.id ? styles.tabActive : ''}`} onClick={() => setActiveCategory(cat.id)}>
                {cat.emoji} {cat.name}
              </button>
            )
          })}
        </div>

        <div className={styles.grid}>
          {displayed.length === 0 ? (
            <div className={styles.emptyMenu}>
              <p>Menu loading… or <button onClick={() => fetch('/api/seed', { method: 'POST' }).then(() => window.location.reload())}>seed the database</button></p>
            </div>
          ) : displayed.map((item, idx) => (
            <div key={item._id} className={styles.card} style={{ animationDelay: `${idx * 0.04}s` }}>
              <div className={styles.cardImg}>
                {item.image
                  ? <img src={item.image} alt={item.name} loading="lazy" />
                  : <div className={styles.cardImgPlaceholder}>🍽️</div>
                }
                {item.popular && <span className={styles.popularTag}>⭐</span>}
              </div>
              <div className={styles.cardInfo}>
                <p className={styles.cardName}>{item.name}</p>
                <p className={styles.cardPrice}>₹{item.price}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Bar teaser */}
      <section className={styles.barTeaser} onClick={() => setShowTableModal(true)}>
        <div className={styles.barTeaserLeft}>
          <span className={styles.barTeaserIcon}>🍺</span>
          <div>
            <div className={styles.barTeaserTitle}>Bar & Beverages</div>
            <div className={styles.barTeaserSub}>Beer · Whisky · Cocktails · Mocktails</div>
          </div>
        </div>
        <span className={styles.barTeaserArrow}>→</span>
      </section>

      {/* Table selection modal */}
      {showTableModal && (
        <div className={styles.overlay} onClick={() => setShowTableModal(false)}>
          <div className={styles.modal} onClick={e => e.stopPropagation()}>
            <div className={styles.modalHeader}>
              <h2 className={styles.modalTitle}>Select Your Table</h2>
              <button className={styles.modalClose} onClick={() => setShowTableModal(false)}>✕</button>
            </div>
            <p className={styles.modalSub}>Choose an available table to start ordering</p>
            <div className={styles.tableGrid}>
              {state.tables.map(table => (
                <button
                  key={table._id || table.number}
                  className={`${styles.tableBtn} ${table.status === 'occupied' ? styles.tableBtnOccupied : styles.tableBtnAvailable}`}
                  onClick={() => handleTableSelect(table)}
                  disabled={table.status === 'occupied'}
                >
                  <span className={styles.tableNum}>{table.number}</span>
                  <span className={styles.tableStatus}>{table.status === 'occupied' ? '🔴' : '🟢'}</span>
                </button>
              ))}
            </div>
            <div className={styles.legend}>
              <span><span className={styles.dotGreen} /> Available</span>
              <span><span className={styles.dotRed} /> Occupied</span>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
