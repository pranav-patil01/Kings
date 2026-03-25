'use client'
import React from 'react'
import { useApp } from '@/context/AppContext'
import toast from 'react-hot-toast'
import styles from './page.module.css'

export default function AdminTables() {
  const { state, clearTable, fetchTables } = useApp()

  const getActiveOrder = (tableNum) =>
    state.orders.find(o => o.tableNumber === tableNum && ['pending', 'preparing', 'ready'].includes(o.status))

  const occupied  = state.tables.filter(t => t.status === 'occupied').length
  const available = state.tables.filter(t => t.status === 'available').length

  const STATUS_STYLE = {
    pending:   { bg: '#fef3c7', text: '#d97706' },
    preparing: { bg: '#dbeafe', text: '#2563eb' },
    ready:     { bg: '#dcfce7', text: '#16a34a' },
  }

  const handleClear = async (table) => {
    if (!confirm(`Clear Table ${table.number}?`)) return
    const res = await clearTable(table.number)
    if (res.success) toast.success(`Table ${table.number} cleared ✓`)
    else toast.error('Failed to clear table')
  }

  return (
    <div className={styles.page}>
      <div className={styles.pageHeader}>
        <div>
          <h1 className={styles.pageTitle}>Table Management</h1>
          <p className={styles.pageSub}>{occupied} occupied · {available} available</p>
        </div>
        <button className={styles.refreshBtn} onClick={fetchTables}>↻ Refresh</button>
      </div>

      {/* Summary row */}
      <div className={styles.summaryRow}>
        {[
          { num: available, label: 'Available', color: '#22c55e' },
          { num: occupied,  label: 'Occupied',  color: '#ef4444' },
          { num: state.tables.length, label: 'Total Tables', color: 'var(--sky-500)' },
        ].map(s => (
          <div key={s.label} className={styles.summaryCard} style={{ '--c': s.color }}>
            <span className={styles.summaryNum}>{s.num}</span>
            <span className={styles.summaryLabel}>{s.label}</span>
          </div>
        ))}
      </div>

      <div className={styles.grid}>
        {state.tables.map(table => {
          const order = getActiveOrder(table.number)
          const isOccupied = table.status === 'occupied'
          const ss = order ? STATUS_STYLE[order.status] : null

          return (
            <div key={table._id || table.number} className={`${styles.tableCard} ${isOccupied ? styles.cardOccupied : styles.cardAvailable}`}>
              <div className={styles.tableCardHeader}>
                <div className={styles.tableNum}>
                  <span className={styles.tableIcon}>{isOccupied ? '🪑' : '⭕'}</span>
                  <span className={styles.tableLabel}>Table {table.number}</span>
                </div>
                <span className={`${styles.statusPill} ${isOccupied ? styles.pillOccupied : styles.pillAvailable}`}>
                  {isOccupied ? 'Occupied' : 'Available'}
                </span>
              </div>

              {order ? (
                <div className={styles.orderInfo}>
                  <div className={styles.orderRow}>
                    <span className={styles.orderKey}>Order</span>
                    <span className={styles.orderVal}>{order.orderId}</span>
                  </div>
                  <div className={styles.orderRow}>
                    <span className={styles.orderKey}>Status</span>
                    <span className={styles.orderStatusChip} style={{ background: ss?.bg, color: ss?.text }}>
                      {order.status}
                    </span>
                  </div>
                  <div className={styles.orderRow}>
                    <span className={styles.orderKey}>Items</span>
                    <span className={styles.orderVal}>{order.items.length} item{order.items.length !== 1 ? 's' : ''}</span>
                  </div>
                  <div className={styles.orderRow}>
                    <span className={styles.orderKey}>Total</span>
                    <span className={styles.orderAmt}>₹{order.total}</span>
                  </div>
                </div>
              ) : (
                <div className={styles.emptyTable}>Ready for guests</div>
              )}

              {isOccupied && (
                <button className={styles.clearBtn} onClick={() => handleClear(table)}>
                  ✓ Clear Table
                </button>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
