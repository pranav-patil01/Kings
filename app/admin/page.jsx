'use client'
import React, { useMemo } from 'react'
import Link from 'next/link'
import { useApp } from '@/context/AppContext'
import styles from './page.module.css'

export default function AdminDashboard() {
  const { state } = useApp()

  const stats = useMemo(() => {
    const today = new Date().toDateString()
    const todayOrders = state.orders.filter(o => new Date(o.createdAt).toDateString() === today)
    const todayRevenue = todayOrders.reduce((s, o) => s + o.total, 0)
    const pending    = state.orders.filter(o => o.status === 'pending').length
    const preparing  = state.orders.filter(o => o.status === 'preparing').length
    const occupied   = state.tables.filter(t => t.status === 'occupied').length
    const popularItems = [...state.menuItems].filter(m => m.popular).slice(0, 4)
    return { todayOrders: todayOrders.length, todayRevenue, pending, preparing, occupied, popularItems }
  }, [state.orders, state.tables, state.menuItems])

  const CARDS = [
    { label: "Today's Revenue", value: `₹${stats.todayRevenue}`, icon: '💰', color: '#f59e0b', sub: 'Total earnings today' },
    { label: "Today's Orders",  value: stats.todayOrders,        icon: '📦', color: '#22c55e', sub: 'Orders placed today' },
    { label: 'Pending Orders',  value: stats.pending,            icon: '⏳', color: '#ef4444', sub: 'Waiting to process', link: '/admin/orders' },
    { label: 'Occupied Tables', value: `${stats.occupied}/${state.tables.length}`, icon: '🪑', color: '#6366f1', sub: 'Tables currently in use', link: '/admin/tables' },
  ]

  const recentOrders = state.orders.slice(0, 6)

  const STATUS_COLORS = {
    pending:   { bg: '#fef3c7', text: '#d97706' },
    preparing: { bg: '#dbeafe', text: '#2563eb' },
    ready:     { bg: '#dcfce7', text: '#16a34a' },
    served:    { bg: '#ede9fe', text: '#7c3aed' },
    cancelled: { bg: '#fee2e2', text: '#dc2626' },
  }

  return (
    <div className={styles.page}>
      <div className={styles.pageHeader}>
        <div>
          <h1 className={styles.pageTitle}>Dashboard</h1>
          <p className={styles.pageSub}>Welcome back — here&rsquo;s what&rsquo;s happening today</p>
        </div>
        <div className={styles.headerRight}>
          <span className={styles.dateChip}>{new Date().toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' })}</span>
        </div>
      </div>

      {/* Stat cards */}
      <div className={styles.statGrid}>
        {CARDS.map((card, i) => (
          <div
            key={card.label}
            className={`${styles.statCard} ${card.link ? styles.statCardLink : ''}`}
            style={{ '--accent': card.color, animationDelay: `${i * 0.07}s` }}
            onClick={() => card.link && (window.location.href = card.link)}
          >
            <div className={styles.statIconWrap} style={{ background: `${card.color}18` }}>
              <span className={styles.statIcon}>{card.icon}</span>
            </div>
            <div className={styles.statBody}>
              <div className={styles.statValue}>{card.value}</div>
              <div className={styles.statLabel}>{card.label}</div>
              <div className={styles.statSub}>{card.sub}</div>
            </div>
            {card.link && <span className={styles.statArrow}>→</span>}
          </div>
        ))}
      </div>

      <div className={styles.twoCol}>
        {/* Recent orders */}
        <div className={styles.panel}>
          <div className={styles.panelHeader}>
            <h2 className={styles.panelTitle}>Recent Orders</h2>
            <Link href="/admin/orders" className={styles.panelLink}>View all →</Link>
          </div>
          {recentOrders.length === 0 ? (
            <div className={styles.panelEmpty}>No orders yet today 🍽️</div>
          ) : (
            <div className={styles.orderList}>
              {recentOrders.map(order => {
                const sc = STATUS_COLORS[order.status] || STATUS_COLORS.pending
                return (
                  <div key={order._id} className={styles.orderRow}>
                    <div className={styles.orderMeta}>
                      <span className={styles.orderId}>{order.orderId}</span>
                      <span className={styles.orderTable}>Table {order.tableNumber}</span>
                    </div>
                    <span className={styles.orderStatus} style={{ background: sc.bg, color: sc.text }}>
                      {order.status}
                    </span>
                    <span className={styles.orderAmt}>₹{order.total}</span>
                  </div>
                )
              })}
            </div>
          )}
        </div>

        {/* Table status */}
        <div className={styles.panel}>
          <div className={styles.panelHeader}>
            <h2 className={styles.panelTitle}>Table Status</h2>
            <Link href="/admin/tables" className={styles.panelLink}>Manage →</Link>
          </div>
          <div className={styles.tableGrid}>
            {state.tables.map(table => (
              <div key={table._id || table.number} className={`${styles.tableTile} ${table.status === 'occupied' ? styles.tileOccupied : styles.tileAvailable}`}>
                <span className={styles.tileNum}>{table.number}</span>
                <div className={`${styles.tileDot} ${table.status === 'occupied' ? styles.dotRed : styles.dotGreen}`} />
              </div>
            ))}
          </div>
          <div className={styles.legend}>
            <span><span className={`${styles.lgDot} ${styles.dotGreen}`} />Available</span>
            <span><span className={`${styles.lgDot} ${styles.dotRed}`} />Occupied</span>
          </div>
        </div>
      </div>

      {/* Popular items */}
      {stats.popularItems.length > 0 && (
        <div className={styles.panel} style={{ marginTop: 20 }}>
          <div className={styles.panelHeader}>
            <h2 className={styles.panelTitle}>⭐ Popular Items</h2>
            <Link href="/admin/menu" className={styles.panelLink}>Manage menu →</Link>
          </div>
          <div className={styles.popularGrid}>
            {stats.popularItems.map(item => (
              <div key={item._id} className={styles.popularCard}>
                <div className={styles.popularImg}>
                  {item.image ? <img src={item.image} alt={item.name} /> : <span>🍽️</span>}
                </div>
                <div>
                  <p className={styles.popularName}>{item.name}</p>
                  <p className={styles.popularPrice}>₹{item.price}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
