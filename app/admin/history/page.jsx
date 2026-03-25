'use client'
import React, { useState, useMemo } from 'react'
import { useApp } from '@/context/AppContext'
import styles from './page.module.css'

const STATUS_STYLE = {
  pending:   { bg: '#fef3c7', text: '#d97706' },
  preparing: { bg: '#dbeafe', text: '#2563eb' },
  ready:     { bg: '#dcfce7', text: '#16a34a' },
  served:    { bg: '#ede9fe', text: '#7c3aed' },
  cancelled: { bg: '#fee2e2', text: '#dc2626' },
}

export default function AdminHistory() {
  const { state, fetchOrders } = useApp()
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')

  const filtered = state.orders.filter(o => {
    const matchSearch = o.orderId?.toLowerCase().includes(search.toLowerCase()) ||
      String(o.tableNumber).includes(search) ||
      o.items.some(i => i.name.toLowerCase().includes(search.toLowerCase()))
    const matchStatus = statusFilter === 'all' || o.status === statusFilter
    return matchSearch && matchStatus
  })

  const stats = useMemo(() => {
    const total   = state.orders.reduce((s, o) => s + o.total, 0)
    const served  = state.orders.filter(o => o.status === 'served').length
    const avg     = state.orders.length ? Math.round(total / state.orders.length) : 0
    return { total, served, avg }
  }, [state.orders])

  return (
    <div className={styles.page}>
      <div className={styles.pageHeader}>
        <div>
          <h1 className={styles.pageTitle}>Order History</h1>
          <p className={styles.pageSub}>Complete log of all orders</p>
        </div>
        <button className={styles.refreshBtn} onClick={fetchOrders}>↻ Refresh</button>
      </div>

      <div className={styles.summaryRow}>
        {[
          { icon: '💰', value: `₹${stats.total}`, label: 'Total Revenue' },
          { icon: '📦', value: state.orders.length, label: 'Total Orders' },
          { icon: '✅', value: stats.served, label: 'Completed' },
          { icon: '📊', value: `₹${stats.avg}`, label: 'Avg Order Value' },
        ].map(s => (
          <div key={s.label} className={styles.sumCard}>
            <span className={styles.sumIcon}>{s.icon}</span>
            <div>
              <div className={styles.sumValue}>{s.value}</div>
              <div className={styles.sumLabel}>{s.label}</div>
            </div>
          </div>
        ))}
      </div>

      <div className={styles.controls}>
        <div className={styles.searchWrap}>
          <span>🔍</span>
          <input className={styles.searchInput} placeholder="Search by order ID, table, item…" value={search} onChange={e => setSearch(e.target.value)} />
          {search && <button onClick={() => setSearch('')} className={styles.clearBtn}>✕</button>}
        </div>
        <div className={styles.statusFilters}>
          {['all', 'pending', 'preparing', 'ready', 'served', 'cancelled'].map(s => (
            <button key={s} className={`${styles.sfBtn} ${statusFilter === s ? styles.sfActive : ''}`} onClick={() => setStatusFilter(s)}>
              {s === 'all' ? 'All' : s.charAt(0).toUpperCase() + s.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className={styles.empty}>
          <div className={styles.emptyIcon}>📋</div>
          <p>No orders found</p>
        </div>
      ) : (
        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Table</th>
                <th>Items</th>
                <th>Total</th>
                <th>Status</th>
                <th>Time</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(order => {
                const ss = STATUS_STYLE[order.status] || STATUS_STYLE.pending
                return (
                  <tr key={order._id}>
                    <td><span className={styles.orderId}>{order.orderId}</span></td>
                    <td><span className={styles.tableNum}>Table {order.tableNumber}</span></td>
                    <td>
                      <div className={styles.itemsList}>
                        {order.items.map((item, i) => (
                          <span key={i} className={styles.itemChip}>{item.qty}× {item.name}</span>
                        ))}
                      </div>
                    </td>
                    <td><span className={styles.amount}>₹{order.total}</span></td>
                    <td><span className={styles.statusChip} style={{ background: ss.bg, color: ss.text }}>{order.status}</span></td>
                    <td><span className={styles.time}>{new Date(order.createdAt).toLocaleString('en-IN', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' })}</span></td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
