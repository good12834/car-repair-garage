import React, { useState } from 'react'
import Header from '../components/layout/Header'
import Sidebar from '../components/layout/Sidebar'

/* ─────────────────────────────────────────────
   Inline micro-components so the page is self-
   contained and consistent with the CRG system.
───────────────────────────────────────────────*/

const ServiceForm = ({ onSubmit, initialData, onCancel }) => {
  const [form, setForm] = useState({
    name: initialData?.name || '',
    description: initialData?.description || '',
    price: initialData?.price || '',
    duration: initialData?.duration || '',
  })
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value })

  return (
    <form
      onSubmit={(e) => { e.preventDefault(); onSubmit(form) }}
      style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}
    >
      {[
        { key: 'name', label: 'Service Name', placeholder: 'e.g. Oil Change', type: 'text' },
        { key: 'description', label: 'Description', placeholder: 'Brief description of the service', type: 'text' },
        { key: 'price', label: 'Price (USD)', placeholder: '0.00', type: 'number' },
        { key: 'duration', label: 'Duration (hours)', placeholder: '0.5', type: 'number' },
      ].map(({ key, label, placeholder, type }) => (
        <div key={key}>
          <label className="crg-field-label">{label}</label>
          <input
            type={type}
            placeholder={placeholder}
            value={form[key]}
            onChange={set(key)}
            required
            className="crg-field-input"
            step={key === 'price' ? '0.01' : key === 'duration' ? '0.25' : undefined}
            min={type === 'number' ? '0' : undefined}
          />
        </div>
      ))}
      <div style={{ display: 'flex', gap: '10px', marginTop: '8px' }}>
        <button type="submit" className="crg-btn-primary" style={{ flex: 1 }}>
          {initialData ? 'Save Changes' : 'Add Service'}
        </button>
        <button type="button" className="crg-btn-ghost" onClick={onCancel} style={{ flex: 1 }}>
          Cancel
        </button>
      </div>
    </form>
  )
}

const Modal = ({ isOpen, onClose, title, children }) => {
  if (!isOpen) return null
  return (
    <div className="crg-modal-backdrop" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="crg-modal">
        <div className="crg-modal-header">
          <div>
            <div className="crg-modal-eyebrow">Services</div>
            <h2 className="crg-modal-title">{title}</h2>
          </div>
          <button className="crg-modal-close" onClick={onClose} aria-label="Close">
            <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"/>
            </svg>
          </button>
        </div>
        <div className="crg-modal-body">{children}</div>
      </div>
    </div>
  )
}

/* ─────────────────────────────────────────────
   Main Page
───────────────────────────────────────────────*/

const ServicesPage = () => {
  const [services, setServices] = useState([
    { id: 1, name: 'Oil Change', description: 'Complete oil change with premium synthetic oil and filter replacement', price: 49.99, duration: 0.5 },
    { id: 2, name: 'Brake Service', description: 'Brake pad replacement and rotor inspection for safety', price: 149.99, duration: 1 },
    { id: 3, name: 'Engine Diagnostic', description: 'Comprehensive OBD scanning and performance analysis with full report', price: 89.99, duration: 1.5 },
    { id: 4, name: 'Tire Rotation', description: 'Full tire rotation, balance, and pressure check', price: 39.99, duration: 0.5 },
  ])
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingService, setEditingService] = useState(null)
  const [deletingId, setDeletingId] = useState(null)
  const [searchQuery, setSearchQuery] = useState('')

  const handleAdd = () => { setEditingService(null); setIsModalOpen(true) }
  const handleEdit = (s) => { setEditingService(s); setIsModalOpen(true) }
  const handleDelete = (id) => {
    setDeletingId(id)
    setTimeout(() => {
      setServices(prev => prev.filter(s => s.id !== id))
      setDeletingId(null)
    }, 300)
  }
  const handleSave = (data) => {
    if (editingService) {
      setServices(prev => prev.map(s => s.id === editingService.id ? { ...s, ...data, price: parseFloat(data.price), duration: parseFloat(data.duration) } : s))
    } else {
      setServices(prev => [...prev, { ...data, id: Date.now(), price: parseFloat(data.price), duration: parseFloat(data.duration) }])
    }
    setIsModalOpen(false)
  }

  const filtered = services.filter(s =>
    s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    s.description.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const totalRevenuePotential = services.reduce((a, s) => a + s.price, 0)

  return (
    <div style={{ display: 'flex', height: '100vh', background: 'var(--sp-black)', overflow: 'hidden' }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:wght@300;400;500&display=swap');

        :root {
          --sp-black: #0a0a0b;
          --sp-charcoal: #141416;
          --sp-iron: #1e1e22;
          --sp-muted: #3a3a42;
          --sp-silver: #8a8a9a;
          --sp-light: #c8c8d4;
          --sp-white: #f4f4f6;
          --sp-amber: #e8810a;
          --sp-amber-hot: #f59e0b;
          --sp-red: #c0392b;
          --sp-border: rgba(255,255,255,0.07);
          --sp-glow: rgba(232,129,10,0.1);
        }

        .sp-root { font-family: 'DM Sans', sans-serif; }
        .sp-syne { font-family: 'Syne', sans-serif; }

        /* Scrollbar */
        .sp-scroll::-webkit-scrollbar { width: 4px; }
        .sp-scroll::-webkit-scrollbar-track { background: transparent; }
        .sp-scroll::-webkit-scrollbar-thumb { background: var(--sp-muted); border-radius: 2px; }

        /* ── HEADER BAR ── */
        .sp-topbar {
          height: 64px; flex-shrink: 0;
          background: var(--sp-charcoal);
          border-bottom: 1px solid var(--sp-border);
          display: flex; align-items: center; justify-content: space-between;
          padding: 0 32px; gap: 16px;
        }
        .sp-topbar-left { display: flex; flex-direction: column; justify-content: center; }
        .sp-page-eyebrow {
          font-family: 'Syne', sans-serif;
          font-size: 9px; font-weight: 700;
          letter-spacing: 0.18em; text-transform: uppercase;
          color: var(--sp-amber); line-height: 1;
          margin-bottom: 3px;
        }
        .sp-page-title {
          font-family: 'Syne', sans-serif;
          font-size: 16px; font-weight: 800;
          color: var(--sp-white); letter-spacing: -0.01em;
          line-height: 1;
        }
        .sp-topbar-right { display: flex; align-items: center; gap: 12px; }

        /* Search */
        .sp-search-wrap {
          position: relative; display: flex; align-items: center;
        }
        .sp-search-icon {
          position: absolute; left: 10px;
          color: var(--sp-muted); pointer-events: none;
        }
        .sp-search {
          background: var(--sp-iron);
          border: 1px solid var(--sp-muted);
          border-radius: 4px;
          padding: 8px 12px 8px 32px;
          font-family: 'DM Sans', sans-serif;
          font-size: 12px; color: var(--sp-light);
          outline: none; width: 220px;
          transition: border-color 0.2s;
        }
        .sp-search::placeholder { color: var(--sp-muted); }
        .sp-search:focus { border-color: var(--sp-amber); }

        /* Add button */
        .crg-btn-primary {
          font-family: 'Syne', sans-serif; font-weight: 700; font-size: 11px;
          letter-spacing: 0.1em; text-transform: uppercase;
          color: var(--sp-black); background: linear-gradient(135deg, var(--sp-amber-hot), var(--sp-amber));
          border: none; padding: 10px 20px; border-radius: 3px; cursor: pointer;
          display: inline-flex; align-items: center; gap: 7px;
          transition: all 0.2s ease; box-shadow: 0 0 16px rgba(232,129,10,0.2);
          white-space: nowrap;
        }
        .crg-btn-primary:hover { transform: translateY(-1px); box-shadow: 0 6px 20px rgba(232,129,10,0.35); }
        .crg-btn-primary:active { transform: translateY(0); }

        .crg-btn-ghost {
          font-family: 'Syne', sans-serif; font-weight: 600; font-size: 11px;
          letter-spacing: 0.1em; text-transform: uppercase;
          color: var(--sp-light); background: none;
          border: 1px solid var(--sp-muted); padding: 9px 18px; border-radius: 3px;
          cursor: pointer; display: inline-flex; align-items: center; gap: 7px;
          transition: all 0.2s ease; white-space: nowrap;
        }
        .crg-btn-ghost:hover { border-color: var(--sp-light); color: var(--sp-white); background: rgba(255,255,255,0.04); }

        /* ── KPI STRIP ── */
        .sp-kpi-strip {
          display: flex; gap: 1px;
          background: var(--sp-border);
          border-bottom: 1px solid var(--sp-border);
          flex-shrink: 0;
        }
        .sp-kpi {
          flex: 1; padding: 16px 24px;
          background: var(--sp-charcoal);
          display: flex; align-items: center; gap: 14px;
        }
        .sp-kpi-icon {
          width: 36px; height: 36px; flex-shrink: 0;
          border: 1px solid var(--sp-muted); border-radius: 4px;
          display: flex; align-items: center; justify-content: center;
          color: var(--sp-amber);
        }
        .sp-kpi-val {
          font-family: 'Syne', sans-serif;
          font-size: 20px; font-weight: 800;
          color: var(--sp-white); letter-spacing: -0.02em;
          line-height: 1;
        }
        .sp-kpi-label {
          font-size: 11px; color: var(--sp-muted);
          font-family: 'Syne', sans-serif; font-weight: 600;
          letter-spacing: 0.08em; text-transform: uppercase;
          margin-top: 2px;
        }

        /* ── TABLE ── */
        .sp-table-wrap {
          flex: 1; overflow-y: auto;
          padding: 24px 32px 32px;
        }
        .sp-table {
          width: 100%; border-collapse: separate; border-spacing: 0;
          border: 1px solid var(--sp-border); border-radius: 6px;
          overflow: hidden;
          background: var(--sp-charcoal);
        }
        .sp-th {
          font-family: 'Syne', sans-serif;
          font-size: 9px; font-weight: 700;
          letter-spacing: 0.16em; text-transform: uppercase;
          color: var(--sp-muted); padding: 14px 20px;
          text-align: left; background: var(--sp-iron);
          border-bottom: 1px solid var(--sp-border);
          white-space: nowrap;
        }
        .sp-th:first-child { border-radius: 0; }
        .sp-tr {
          transition: background 0.15s ease;
          border-bottom: 1px solid var(--sp-border);
        }
        .sp-tr:last-child { border-bottom: none; }
        .sp-tr:hover { background: var(--sp-iron); }
        .sp-tr.deleting { opacity: 0; transform: translateX(20px); transition: all 0.3s ease; }
        .sp-td {
          padding: 16px 20px;
          font-size: 13px; color: var(--sp-light);
          vertical-align: middle;
        }
        .sp-td-name {
          font-family: 'Syne', sans-serif;
          font-size: 14px; font-weight: 700;
          color: var(--sp-white);
        }
        .sp-td-desc {
          color: var(--sp-silver); font-size: 12px;
          max-width: 260px;
          white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
        }
        .sp-td-price {
          font-family: 'Syne', sans-serif; font-weight: 700;
          color: var(--sp-amber); font-size: 14px;
        }
        .sp-td-duration {
          display: inline-flex; align-items: center; gap: 6px;
          font-size: 12px; color: var(--sp-silver);
          background: var(--sp-iron);
          border: 1px solid var(--sp-border);
          border-radius: 3px; padding: 4px 10px;
        }
        .sp-td-actions { display: flex; gap: 6px; }

        /* Row action buttons */
        .sp-act-edit {
          font-family: 'Syne', sans-serif; font-weight: 600; font-size: 10px;
          letter-spacing: 0.08em; text-transform: uppercase;
          color: var(--sp-light); background: none;
          border: 1px solid var(--sp-muted);
          padding: 6px 12px; border-radius: 3px;
          cursor: pointer; transition: all 0.15s ease;
          display: inline-flex; align-items: center; gap: 5px;
        }
        .sp-act-edit:hover { border-color: var(--sp-amber); color: var(--sp-amber); background: var(--sp-glow); }
        .sp-act-delete {
          font-family: 'Syne', sans-serif; font-weight: 600; font-size: 10px;
          letter-spacing: 0.08em; text-transform: uppercase;
          color: var(--sp-silver); background: none;
          border: 1px solid var(--sp-muted);
          padding: 6px 12px; border-radius: 3px;
          cursor: pointer; transition: all 0.15s ease;
          display: inline-flex; align-items: center; gap: 5px;
        }
        .sp-act-delete:hover { border-color: var(--sp-red); color: var(--sp-red); background: rgba(192,57,43,0.08); }

        /* Empty state */
        .sp-empty {
          text-align: center; padding: 60px 20px;
        }
        .sp-empty-icon {
          width: 48px; height: 48px; border-radius: 4px;
          border: 1px solid var(--sp-muted); margin: 0 auto 16px;
          display: flex; align-items: center; justify-content: center;
          color: var(--sp-muted);
        }
        .sp-empty-title {
          font-family: 'Syne', sans-serif; font-size: 14px; font-weight: 700;
          color: var(--sp-silver); margin-bottom: 6px;
        }
        .sp-empty-sub { font-size: 12px; color: var(--sp-muted); }

        /* ── MODAL ── */
        .crg-modal-backdrop {
          position: fixed; inset: 0; z-index: 60;
          background: rgba(0,0,0,0.75);
          backdrop-filter: blur(8px);
          display: flex; align-items: center; justify-content: center;
          animation: fadeIn 0.2s ease;
        }
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
        .crg-modal {
          background: var(--sp-iron);
          border: 1px solid var(--sp-border);
          border-radius: 6px;
          box-shadow: 0 24px 80px rgba(0,0,0,0.7);
          width: 100%; max-width: 440px; margin: 24px;
          animation: slideUp 0.25s ease;
        }
        @keyframes slideUp { from { opacity: 0; transform: translateY(16px); } to { opacity: 1; transform: translateY(0); } }
        .crg-modal-header {
          display: flex; align-items: flex-start; justify-content: space-between;
          padding: 24px 28px 20px;
          border-bottom: 1px solid var(--sp-border);
        }
        .crg-modal-eyebrow {
          font-family: 'Syne', sans-serif; font-size: 9px; font-weight: 700;
          letter-spacing: 0.16em; text-transform: uppercase;
          color: var(--sp-amber); margin-bottom: 4px;
        }
        .crg-modal-title {
          font-family: 'Syne', sans-serif; font-size: 18px; font-weight: 800;
          color: var(--sp-white); letter-spacing: -0.01em; margin: 0;
        }
        .crg-modal-close {
          width: 32px; height: 32px; flex-shrink: 0;
          border: 1px solid var(--sp-muted); border-radius: 4px;
          background: none; color: var(--sp-silver);
          cursor: pointer; display: flex; align-items: center; justify-content: center;
          transition: all 0.15s ease; margin-top: 2px;
        }
        .crg-modal-close:hover { border-color: var(--sp-light); color: var(--sp-white); }
        .crg-modal-body { padding: 24px 28px 28px; }

        /* Form fields */
        .crg-field-label {
          display: block;
          font-family: 'Syne', sans-serif; font-size: 10px; font-weight: 700;
          letter-spacing: 0.12em; text-transform: uppercase;
          color: var(--sp-muted); margin-bottom: 6px;
        }
        .crg-field-input {
          width: 100%; box-sizing: border-box;
          background: var(--sp-charcoal);
          border: 1px solid var(--sp-muted);
          border-radius: 4px;
          padding: 10px 14px;
          font-family: 'DM Sans', sans-serif; font-size: 13px;
          color: var(--sp-white); outline: none;
          transition: border-color 0.2s;
        }
        .crg-field-input::placeholder { color: var(--sp-muted); }
        .crg-field-input:focus { border-color: var(--sp-amber); background: var(--sp-iron); }

        /* Number hide spinners */
        .crg-field-input[type=number]::-webkit-inner-spin-button,
        .crg-field-input[type=number]::-webkit-outer-spin-button { -webkit-appearance: none; }
        .crg-field-input[type=number] { -moz-appearance: textfield; }

        /* Breadcrumb */
        .sp-breadcrumb {
          display: flex; align-items: center; gap: 6px;
          font-family: 'Syne', sans-serif; font-size: 10px; font-weight: 600;
          letter-spacing: 0.08em; text-transform: uppercase;
          color: var(--sp-muted);
        }
        .sp-breadcrumb-sep { color: var(--sp-muted); }
        .sp-breadcrumb-active { color: var(--sp-amber); }
      `}</style>

      {/* Sidebar placeholder preserved */}
      <Sidebar />

      <div className="sp-root" style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden', minWidth: 0 }}>

        {/* Top bar */}
        <div className="sp-topbar">
          <div className="sp-topbar-left">
            <div className="sp-page-eyebrow">Admin Panel</div>
            <div className="sp-page-title">Services</div>
          </div>
          <div className="sp-topbar-right">
            <div className="sp-search-wrap">
              <svg className="sp-search-icon" width="14" height="14" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
              </svg>
              <input
                type="text"
                className="sp-search"
                placeholder="Search services…"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <button className="crg-btn-primary" onClick={handleAdd}>
              <svg width="13" height="13" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 4v16m8-8H4"/>
              </svg>
              Add Service
            </button>
          </div>
        </div>

        {/* KPI strip */}
        <div className="sp-kpi-strip">
          {[
            {
              label: 'Total Services', val: services.length,
              icon: <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"/></svg>
            },
            {
              label: 'Avg Price', val: `$${services.length ? (services.reduce((a, s) => a + s.price, 0) / services.length).toFixed(0) : 0}`,
              icon: <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
            },
            {
              label: 'Total Value', val: `$${totalRevenuePotential.toFixed(0)}`,
              icon: <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"/></svg>
            },
            {
              label: 'Avg Duration', val: `${services.length ? (services.reduce((a, s) => a + s.duration, 0) / services.length).toFixed(1) : 0}h`,
              icon: <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
            },
          ].map(({ label, val, icon }) => (
            <div key={label} className="sp-kpi">
              <div className="sp-kpi-icon">{icon}</div>
              <div>
                <div className="sp-kpi-val">{val}</div>
                <div className="sp-kpi-label">{label}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Table area */}
        <div className="sp-table-wrap sp-scroll">
          {filtered.length === 0 ? (
            <div className="sp-empty">
              <div className="sp-empty-icon">
                <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
                </svg>
              </div>
              <div className="sp-empty-title">{searchQuery ? 'No matching services' : 'No services yet'}</div>
              <div className="sp-empty-sub">{searchQuery ? 'Try a different search term' : 'Add your first service using the button above'}</div>
            </div>
          ) : (
            <table className="sp-table">
              <thead>
                <tr>
                  {['#', 'Service', 'Description', 'Price', 'Duration', 'Actions'].map((h) => (
                    <th key={h} className="sp-th">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.map((service, i) => (
                  <tr
                    key={service.id}
                    className={`sp-tr${deletingId === service.id ? ' deleting' : ''}`}
                  >
                    <td className="sp-td" style={{ color: 'var(--sp-muted)', fontFamily: 'Syne, sans-serif', fontSize: '11px', fontWeight: 700, width: '40px' }}>
                      {String(i + 1).padStart(2, '0')}
                    </td>
                    <td className="sp-td">
                      <div className="sp-td-name">{service.name}</div>
                    </td>
                    <td className="sp-td">
                      <div className="sp-td-desc">{service.description}</div>
                    </td>
                    <td className="sp-td">
                      <div className="sp-td-price">${parseFloat(service.price).toFixed(2)}</div>
                    </td>
                    <td className="sp-td">
                      <span className="sp-td-duration">
                        <svg width="11" height="11" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>
                        </svg>
                        {service.duration}h
                      </span>
                    </td>
                    <td className="sp-td">
                      <div className="sp-td-actions">
                        <button className="sp-act-edit" onClick={() => handleEdit(service)}>
                          <svg width="11" height="11" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"/>
                          </svg>
                          Edit
                        </button>
                        <button className="sp-act-delete" onClick={() => handleDelete(service.id)}>
                          <svg width="11" height="11" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/>
                          </svg>
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>

      {/* Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingService ? 'Edit Service' : 'Add New Service'}
      >
        <ServiceForm
          onSubmit={handleSave}
          initialData={editingService}
          onCancel={() => setIsModalOpen(false)}
        />
      </Modal>
    </div>
  )
}

export default ServicesPage