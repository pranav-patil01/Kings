'use client'
import React, { useState, useRef } from 'react'
import { useApp } from '@/context/AppContext'
import { CATEGORIES, BAR_CATEGORIES } from '@/lib/seedData'
import toast from 'react-hot-toast'
import styles from './page.module.css'

const ALL_CATS = [...CATEGORIES, ...BAR_CATEGORIES]
const EMPTY = { name: '', price: '', description: '', category: 'starters', image: '', available: true, popular: false, isBar: false }

export default function AdminMenu() {
  const { state, saveMenuItem, deleteMenuItem } = useApp()
  const [filterCat, setFilterCat] = useState('all')
  const [showForm, setShowForm] = useState(false)
  const [editItem, setEditItem] = useState(null)
  const [form, setForm] = useState(EMPTY)
  const [imgPreview, setImgPreview] = useState('')
  const [saving, setSaving] = useState(false)
  const fileRef = useRef()

  const allItems = [...state.menuItems, ...state.barItems]
  const filtered = allItems.filter(m => filterCat === 'all' || m.category === filterCat)

  const openAdd = () => { setEditItem(null); setForm(EMPTY); setImgPreview(''); setShowForm(true) }
  const openEdit = (item) => {
    setEditItem(item)
    setForm({ name: item.name, price: item.price, description: item.description || '', category: item.category, image: item.image || '', available: item.available, popular: item.popular, isBar: item.isBar || false })
    setImgPreview(item.image || '')
    setShowForm(true)
  }

  const handleImageFile = (e) => {
    const file = e.target.files[0]
    if (!file) return
    // Validate size < 5MB
    if (file.size > 5 * 1024 * 1024) { toast.error('Image must be under 5MB'); return }
    const reader = new FileReader()
    reader.onload = (ev) => { setImgPreview(ev.target.result); setForm(f => ({ ...f, image: ev.target.result })) }
    reader.readAsDataURL(file)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.name || !form.price || !form.category) { toast.error('Please fill required fields'); return }
    setSaving(true)
    try {
      const res = await saveMenuItem(editItem?._id, { ...form, price: Number(form.price) })
      if (res.success) {
        toast.success(editItem ? '✅ Item updated!' : '✅ Item added!')
        setShowForm(false)
      } else toast.error(res.error || 'Save failed')
    } finally { setSaving(false) }
  }

  const handleDelete = async (item) => {
    if (!confirm(`Delete "${item.name}"?`)) return
    const res = await deleteMenuItem(item._id)
    if (res.success) toast.success('Deleted ✓')
    else toast.error('Delete failed')
  }

  return (
    <div className={styles.page}>
      <div className={styles.pageHeader}>
        <div>
          <h1 className={styles.pageTitle}>Menu Management</h1>
          <p className={styles.pageSub}>{allItems.length} items · Images stored on Cloudinary</p>
        </div>
        <button className={styles.addBtn} onClick={openAdd}>+ Add Item</button>
      </div>

      {/* Category filters */}
      <div className={styles.filters}>
        <button className={`${styles.fBtn} ${filterCat === 'all' ? styles.fActive : ''}`} onClick={() => setFilterCat('all')}>All ({allItems.length})</button>
        {ALL_CATS.map(cat => {
          const count = allItems.filter(m => m.category === cat.id).length
          if (!count) return null
          return (
            <button key={cat.id} className={`${styles.fBtn} ${filterCat === cat.id ? styles.fActive : ''}`} onClick={() => setFilterCat(cat.id)}>
              {cat.emoji} {cat.name} ({count})
            </button>
          )
        })}
      </div>

      {/* Menu grid */}
      <div className={styles.grid}>
        {filtered.map((item, idx) => (
          <div key={item._id} className={`${styles.card} ${!item.available ? styles.unavailable : ''}`} style={{ animationDelay: `${idx * 0.025}s` }}>
            <div className={styles.cardImg}>
              {item.image
                ? <img src={item.image} alt={item.name} loading="lazy" />
                : <div className={styles.cardImgPlaceholder}>🍽️</div>
              }
              {item.popular && <span className={styles.popularTag}>⭐</span>}
              {!item.available && <div className={styles.unavailableOverlay}>Unavailable</div>}
              {item.isBar && <span className={styles.barTag}>🍺</span>}
            </div>
            <div className={styles.cardBody}>
              <span className={styles.catTag}>{ALL_CATS.find(c => c.id === item.category)?.emoji} {ALL_CATS.find(c => c.id === item.category)?.name}</span>
              <p className={styles.cardName}>{item.name}</p>
              {item.description && <p className={styles.cardDesc}>{item.description}</p>}
              <p className={styles.cardPrice}>₹{item.price}</p>
            </div>
            <div className={styles.cardActions}>
              <button className={styles.editBtn} onClick={() => openEdit(item)}>✏️ Edit</button>
              <button className={styles.delBtn} onClick={() => handleDelete(item)}>🗑️</button>
            </div>
          </div>
        ))}
      </div>

      {/* Add / Edit modal */}
      {showForm && (
        <div className={styles.overlay} onClick={() => setShowForm(false)}>
          <div className={styles.modal} onClick={e => e.stopPropagation()}>
            <div className={styles.modalHeader}>
              <h2 className={styles.modalTitle}>{editItem ? 'Edit Item' : 'Add New Item'}</h2>
              <button className={styles.modalClose} onClick={() => setShowForm(false)}>✕</button>
            </div>

            <form className={styles.form} onSubmit={handleSubmit}>
              {/* Image upload */}
              <div className={styles.imgUpload} onClick={() => fileRef.current.click()}>
                {imgPreview
                  ? <img src={imgPreview} alt="preview" className={styles.imgPreview} />
                  : <div className={styles.imgPlaceholder}><span>📷</span><span>Click to upload image</span><span className={styles.imgHint}>Uploaded to Cloudinary · max 5MB</span></div>
                }
                <input ref={fileRef} type="file" accept="image/*" hidden onChange={handleImageFile} />
              </div>

              <div className={styles.formRow}>
                <div className={styles.formGroup}>
                  <label>Item Name *</label>
                  <input type="text" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} placeholder="e.g. Paneer Tikka" required />
                </div>
                <div className={styles.formGroup}>
                  <label>Price (₹) *</label>
                  <input type="number" value={form.price} onChange={e => setForm(f => ({ ...f, price: e.target.value }))} placeholder="e.g. 240" required min="1" />
                </div>
              </div>

              <div className={styles.formGroup}>
                <label>Category *</label>
                <select value={form.category} onChange={e => setForm(f => ({ ...f, category: e.target.value }))}>
                  <optgroup label="Food Menu">{CATEGORIES.map(c => <option key={c.id} value={c.id}>{c.emoji} {c.name}</option>)}</optgroup>
                  <optgroup label="Bar Menu">{BAR_CATEGORIES.map(c => <option key={c.id} value={c.id}>{c.emoji} {c.name}</option>)}</optgroup>
                </select>
              </div>

              <div className={styles.formGroup}>
                <label>Description</label>
                <textarea value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} placeholder="Short description…" rows={2} />
              </div>

              <div className={styles.checkRow}>
                <label className={styles.checkLabel}>
                  <input type="checkbox" checked={form.available} onChange={e => setForm(f => ({ ...f, available: e.target.checked }))} />
                  Available on menu
                </label>
                <label className={styles.checkLabel}>
                  <input type="checkbox" checked={form.popular} onChange={e => setForm(f => ({ ...f, popular: e.target.checked }))} />
                  Mark as Popular ⭐
                </label>
                <label className={styles.checkLabel}>
                  <input type="checkbox" checked={form.isBar} onChange={e => setForm(f => ({ ...f, isBar: e.target.checked }))} />
                  Bar item 🍺
                </label>
              </div>

              <div className={styles.formActions}>
                <button type="button" className={styles.cancelBtn} onClick={() => setShowForm(false)}>Cancel</button>
                <button type="submit" className={styles.submitBtn} disabled={saving}>
                  {saving ? '⏳ Saving…' : editItem ? '💾 Save Changes' : '+ Add to Menu'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
