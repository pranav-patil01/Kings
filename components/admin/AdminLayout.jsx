'use client'
import React, { useState } from 'react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { useApp } from '@/context/AppContext'
import styles from './AdminLayout.module.css'

const NAV = [
  { href: '/admin',         label: 'Dashboard',    icon: '📊', exact: true },
  { href: '/admin/orders',  label: 'Live Orders',  icon: '🔔' },
  { href: '/admin/tables',  label: 'Tables',       icon: '🪑' },
  { href: '/admin/menu',    label: 'Menu',         icon: '🍽️' },
  { href: '/admin/history', label: 'History',      icon: '📜' },
]

export default function AdminLayout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const pathname = usePathname()
  const router = useRouter()
  const { state } = useApp()

  const pendingCount = state.orders.filter(o => o.status === 'pending').length

  return (
    <div className={styles.layout}>
      {/* Sidebar */}
      <aside className={`${styles.sidebar} ${sidebarOpen ? styles.sidebarOpen : ''}`}>
        <div className={styles.sidebarHeader}>
          <div className={styles.logo}>
            <div className={styles.logoIcon}>⚡</div>
            <div>
              <div className={styles.logoText}>Kings <span>Spark</span></div>
              <div className={styles.logoBadge}>Admin Panel</div>
            </div>
          </div>
        </div>

        <nav className={styles.nav}>
          {NAV.map(item => {
            const active = item.exact ? pathname === item.href : pathname.startsWith(item.href)
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`${styles.navItem} ${active ? styles.navActive : ''}`}
                onClick={() => setSidebarOpen(false)}
              >
                <span className={styles.navIcon}>{item.icon}</span>
                <span className={styles.navLabel}>{item.label}</span>
                {item.href === '/admin/orders' && pendingCount > 0 && (
                  <span className={styles.navBadge}>{pendingCount}</span>
                )}
              </Link>
            )
          })}
        </nav>

        <div className={styles.sidebarFooter}>
          <button className={styles.exitBtn} onClick={() => router.push('/')}>
            ← Back to Menu
          </button>
        </div>
      </aside>

      {sidebarOpen && <div className={styles.overlay} onClick={() => setSidebarOpen(false)} />}

      {/* Main content */}
      <div className={styles.mainWrap}>
        <header className={styles.topbar}>
          <button className={styles.menuToggle} onClick={() => setSidebarOpen(v => !v)}>☰</button>
          <div className={styles.topbarBrand}>
            <span>Kings <span style={{ color: 'var(--sky-600)' }}>Spark</span></span>
          </div>
          <div className={styles.topbarRight}>
            {pendingCount > 0 && (
              <Link href="/admin/orders" className={styles.alertBell}>
                🔔 <span className={styles.bellBadge}>{pendingCount}</span>
              </Link>
            )}
            <div className={styles.avatar}>A</div>
          </div>
        </header>
        <div className={styles.content}>{children}</div>
      </div>
    </div>
  )
}
