'use client'
import React, { createContext, useContext, useReducer, useEffect, useCallback } from 'react'
import { CATEGORIES, BAR_CATEGORIES, SPIRIT_SIZES, BEER_SIZES } from '@/lib/seedData'

const AppContext = createContext(null)

const initialState = {
  menuItems: [],
  barItems: [],
  tables: [],
  cart: [],
  orders: [],
  currentTable: null,
  adminUnread: 0,
  lang: 'en',
  loading: { menu: false, tables: false, orders: false },
}

function reducer(state, action) {
  switch (action.type) {
    case 'SET_MENU':      return { ...state, menuItems: action.payload.filter(i => !i.isBar), barItems: action.payload.filter(i => i.isBar) }
    case 'SET_TABLES':    return { ...state, tables: action.payload }
    case 'SET_ORDERS':    return { ...state, orders: action.payload }
    case 'SET_TABLE':     return { ...state, currentTable: action.payload }
    case 'SET_LOADING':   return { ...state, loading: { ...state.loading, ...action.payload } }
    case 'ADD_ORDER':     return { ...state, orders: [action.payload, ...state.orders], cart: [], adminUnread: state.adminUnread + 1 }
    case 'UPDATE_ORDER':  return { ...state, orders: state.orders.map(o => o._id === action.payload._id ? action.payload : o) }
    case 'UPDATE_MENU_ITEM': return { ...state, menuItems: state.menuItems.map(i => i._id === action.payload._id ? action.payload : i), barItems: state.barItems.map(i => i._id === action.payload._id ? action.payload : i) }
    case 'ADD_MENU_ITEM': {
      const item = action.payload
      return item.isBar
        ? { ...state, barItems: [...state.barItems, item] }
        : { ...state, menuItems: [...state.menuItems, item] }
    }
    case 'DELETE_MENU_ITEM': return {
      ...state,
      menuItems: state.menuItems.filter(i => i._id !== action.payload),
      barItems:  state.barItems.filter(i => i._id !== action.payload),
    }
    case 'UPDATE_TABLE': return { ...state, tables: state.tables.map(t => t.number === action.payload.number ? action.payload : t) }
    case 'ADD_TO_CART': {
      const item = action.payload
      const key = item.cartKey || item._id
      const existing = state.cart.find(i => (i.cartKey || i._id) === key)
      if (existing) return { ...state, cart: state.cart.map(i => (i.cartKey || i._id) === key ? { ...i, qty: i.qty + 1 } : i) }
      return { ...state, cart: [...state.cart, { ...item, qty: 1 }] }
    }
    case 'REMOVE_FROM_CART': {
      const key = action.payload
      const existing = state.cart.find(i => (i.cartKey || i._id) === key)
      if (!existing) return state
      if (existing.qty === 1) return { ...state, cart: state.cart.filter(i => (i.cartKey || i._id) !== key) }
      return { ...state, cart: state.cart.map(i => (i.cartKey || i._id) === key ? { ...i, qty: i.qty - 1 } : i) }
    }
    case 'CLEAR_CART':        return { ...state, cart: [] }
    case 'MARK_ADMIN_READ':   return { ...state, adminUnread: 0 }
    default: return state
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState)

  // ── Fetch helpers ─────────────────────────────────────────
  const fetchMenu = useCallback(async () => {
    dispatch({ type: 'SET_LOADING', payload: { menu: true } })
    try {
      const res = await fetch('/api/menu')
      const json = await res.json()
      if (json.success) dispatch({ type: 'SET_MENU', payload: json.data })
    } finally {
      dispatch({ type: 'SET_LOADING', payload: { menu: false } })
    }
  }, [])

  const fetchTables = useCallback(async () => {
    dispatch({ type: 'SET_LOADING', payload: { tables: true } })
    try {
      const res = await fetch('/api/tables')
      const json = await res.json()
      if (json.success) dispatch({ type: 'SET_TABLES', payload: json.data })
    } finally {
      dispatch({ type: 'SET_LOADING', payload: { tables: false } })
    }
  }, [])

  const fetchOrders = useCallback(async () => {
    dispatch({ type: 'SET_LOADING', payload: { orders: true } })
    try {
      const res = await fetch('/api/orders')
      const json = await res.json()
      if (json.success) dispatch({ type: 'SET_ORDERS', payload: json.data })
    } finally {
      dispatch({ type: 'SET_LOADING', payload: { orders: false } })
    }
  }, [])

  // ── Initial load ──────────────────────────────────────────
  useEffect(() => {
    fetchMenu()
    fetchTables()
    fetchOrders()
  }, [])

  // ── Poll for live orders every 15s ───────────────────────
  useEffect(() => {
    const id = setInterval(() => { fetchOrders(); fetchTables() }, 15000)
    return () => clearInterval(id)
  }, [])

  // ── API actions ───────────────────────────────────────────
  const placeOrder = useCallback(async (orderData) => {
    const res = await fetch('/api/orders', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(orderData),
    })
    const json = await res.json()
    if (json.success) {
      dispatch({ type: 'ADD_ORDER', payload: json.data })
      fetchTables()
    }
    return json
  }, [fetchTables])

  const updateOrderStatus = useCallback(async (orderId, status) => {
    const res = await fetch(`/api/orders/${orderId}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status }),
    })
    const json = await res.json()
    if (json.success) {
      dispatch({ type: 'UPDATE_ORDER', payload: json.data })
      if (status === 'served') fetchTables()
    }
    return json
  }, [fetchTables])

  const saveMenuItem = useCallback(async (id, data) => {
    const url = id ? `/api/menu/${id}` : '/api/menu'
    const method = id ? 'PUT' : 'POST'
    const res = await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    })
    const json = await res.json()
    if (json.success) {
      if (id) dispatch({ type: 'UPDATE_MENU_ITEM', payload: json.data })
      else dispatch({ type: 'ADD_MENU_ITEM', payload: json.data })
    }
    return json
  }, [])

  const deleteMenuItem = useCallback(async (id) => {
    const res = await fetch(`/api/menu/${id}`, { method: 'DELETE' })
    const json = await res.json()
    if (json.success) dispatch({ type: 'DELETE_MENU_ITEM', payload: id })
    return json
  }, [])

  const clearTable = useCallback(async (tableNumber) => {
    const res = await fetch(`/api/tables/${tableNumber}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status: 'available', currentOrderId: null }),
    })
    const json = await res.json()
    if (json.success) dispatch({ type: 'UPDATE_TABLE', payload: json.data })
    return json
  }, [])

  const value = {
    state,
    dispatch,
    fetchMenu,
    fetchTables,
    fetchOrders,
    placeOrder,
    updateOrderStatus,
    saveMenuItem,
    deleteMenuItem,
    clearTable,
    CATEGORIES,
    BAR_CATEGORIES,
    SPIRIT_SIZES,
    BEER_SIZES,
  }

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used inside AppProvider')
  return ctx
}
