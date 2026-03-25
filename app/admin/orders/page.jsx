'use client'
import React, { useState } from 'react'
import { useApp } from '@/context/AppContext'
import toast from 'react-hot-toast'
import styles from './page.module.css'

const STATUS_FLOW = {
  pending:   { next: 'preparing', label: 'Start Preparing', color: '#3b82f6' },
  preparing: { next: 'ready',     label: 'Mark Ready',      color: '#22c55e' },
  ready:     { next: 'served',    label: 'Mark Served',     color: '#8b5cf6' },
  served:    { next: null,        label: 'Completed' },
}
const STATUS_STYLE = {
  pending:   { bg: '#fef3c7', text: '#d97706', label: 'New Order' },
  preparing: { bg: '#dbeafe', text: '#2563eb', label: 'Preparing' },
  ready:     { bg: '#dcfce7', text: '#16a34a', label: 'Ready!' },
  served:    { bg: '#ede9fe', text: '#7c3aed', label: 'Served' },
  cancelled: { bg: '#fee2e2', text: '#dc2626', label: 'Cancelled' },
}
const FILTERS = ['all', 'pending', 'preparing', 'ready', 'served']

export default function AdminOrders() {
  const { state, updateOrderStatus, fetchOrders } = useApp()
  const [filter, setFilter] = useState('all')
  const [printing, setPrinting] = useState(null)

  const filtered = state.orders.filter(o => filter === 'all' || o.status === filter)
  const counts = FILTERS.reduce((acc, f) => {
    acc[f] = f === 'all' ? state.orders.length : state.orders.filter(o => o.status === f).length
    return acc
  }, {})

  const handleStatus = async (order, next) => {
    const res = await updateOrderStatus(order._id, next)
    if (res.success) {
      toast.success({ preparing: '👨‍🍳 Preparing!', ready: '✅ Ready to serve!', served: '🍽️ Served!' }[next] || 'Updated')
    } else toast.error('Failed to update')
  }

  const handlePrint = (order) => {
    setPrinting(order._id)
    const html = `<html><head><style>
      body{font-family:monospace;font-size:14px;padding:20px;width:300px}
      h2{text-align:center;font-size:18px;margin-bottom:4px}
      p{text-align:center;font-size:12px;color:#555;margin-bottom:12px}
      .div{border-top:1px dashed #999;margin:10px 0}
      .row{display:flex;justify-content:space-between;margin:4px 0;font-size:13px}
      .total{font-weight:bold;font-size:15px}
    </style></head><body>
      <h2>Kings Spark ⚡</h2>
      <p>Royal Flavours · Smart QR Ordering</p>
      <div class="div"></div>
      <div class="row"><span>Order:</span><span>${order.orderId}</span></div>
      <div class="row"><span>Table:</span><span>${order.tableNumber}</span></div>
      <div class="row"><span>Time:</span><span>${new Date(order.createdAt).toLocaleTimeString()}</span></div>
      <div class="div"></div>
      ${order.items.map(i => `<div class="row"><span>${i.qty}x ${i.name}${i.selectedSize ? ` (${i.selectedSize})` : ''}</span><span>₹${i.effectivePrice * i.qty}</span></div>`).join('')}
      <div class="div"></div>
      <div class="row total"><span>TOTAL</span><span>₹${order.total}</span></div>
      <div class="div"></div>
      <p style="margin-top:16px">Thank you for dining with us!</p>
    </body></html>`
    const w = window.open('', '_blank', 'width=400,height=600')
    w.document.write(html)
    w.document.close()
    w.focus()
    setTimeout(() => { w.print(); w.close(); setPrinting(null) }, 500)
    toast.success(`🖨️ Printing Table ${order.tableNumber}`)
  }

  return (
    <div className={styles.page}>
      <div className={styles.pageHeader}>
        <div>
          <h1 className={styles.pageTitle}>Live Orders</h1>
          <p className={styles.pageSub}>{counts.pending} pending · {counts.preparing} preparing</p>
        </div>
        <button className={styles.refreshBtn} onClick={fetchOrders}>↻ Refresh</button>
      </div>

      <div className={styles.filters}>
        {FILTERS.map(f => (
          <button key={f} className={`${styles.fBtn} ${filter === f ? styles.fActive : ''}`} onClick={() => setFilter(f)}>
            {f === 'all' ? 'All' : f.charAt(0).toUpperCase() + f.slice(1)}
            <span className={styles.fCount}>{counts[f]}</span>
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className={styles.empty}>
          <div className={styles.emptyIcon}>📋</div>
          <p>No {filter === 'all' ? '' : filter} orders</p>
        </div>
      ) : (
        <div className={styles.grid}>
          {filtered.map((order, idx) => {
            const flow = STATUS_FLOW[order.status]
            const ss = STATUS_STYLE[order.status] || STATUS_STYLE.pending
            return (
              <div key={order._id} className={`${styles.card} ${order.status === 'pending' ? styles.cardNew : ''}`} style={{ animationDelay: `${idx * 0.04}s` }}>
                <div className={styles.cardHeader}>
                  <div>
                    <span className={styles.cardTable}>Table {order.tableNumber}</span>
                    <span className={styles.cardId}>{order.orderId}</span>
                  </div>
                  <span className={styles.cardStatus} style={{ background: ss.bg, color: ss.text }}>{ss.label}</span>
                </div>

                <div className={styles.itemsList}>
                  {order.items.map((item, i) => (
                    <div key={i} className={styles.item}>
                      <span className={styles.itemQty}>×{item.qty}</span>
                      <span className={styles.itemName}>{item.name}{item.selectedSize ? ` (${item.selectedSize})` : ''}</span>
                      <span className={styles.itemPrice}>₹{item.effectivePrice * item.qty}</span>
                    </div>
                  ))}
                </div>

                <div className={styles.cardFooter}>
                  <div className={styles.cardTotal}>
                    <span className={styles.totalLabel}>Total</span>
                    <span className={styles.totalAmt}>₹{order.total}</span>
                  </div>
                  <span className={styles.cardTime}>{new Date(order.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                </div>

                <div className={styles.actions}>
                  <button className={styles.printBtn} onClick={() => handlePrint(order)} disabled={printing === order._id}>
                    🖨️ {printing === order._id ? 'Printing…' : 'Print Bill'}
                  </button>
                  {flow?.next && (
                    <button className={styles.statusBtn} style={{ background: flow.color }} onClick={() => handleStatus(order, flow.next)}>
                      {flow.label} →
                    </button>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
