import React, { useState, useEffect } from 'react'
import Sidebar from '../components/layout/Sidebar'
import ApiService from '../services/api'

/* ── CUSTOMER FORM ──────────────────────── */
const CustomerForm = ({ onSubmit, initialData, onCancel }) => {
  const [form, setForm] = useState({
    name: initialData?.name || '',
    email: initialData?.email || '',
    phone: initialData?.phone || '',
    address: initialData?.address || '',
  })
  const set = k => e => setForm(p => ({ ...p, [k]: e.target.value }))

  return (
    <form onSubmit={e => { e.preventDefault(); onSubmit(form) }}
      style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      {[
        { key: 'name', label: 'Full Name', placeholder: 'John Doe', type: 'text' },
        { key: 'email', label: 'Email', placeholder: 'john@example.com', type: 'email' },
        { key: 'phone', label: 'Phone', placeholder: '(555) 123-4567', type: 'tel' },
        { key: 'address', label: 'Address', placeholder: '123 Main St, City, State', type: 'text' },
      ].map(({ key, label, placeholder, type }) => (
        <div key={key}>
          <label className="cp-field-label">{label}</label>
          <input type={type} className="cp-field-input" placeholder={placeholder}
            value={form[key]} onChange={set(key)} required />
        </div>
      ))}
      <div style={{ display: 'flex', gap: '10px', marginTop: '8px' }}>
        <button type="submit" className="cp-btn-primary" style={{ flex: 1 }}>
          {initialData ? 'Save Changes' : 'Add Customer'}
        </button>
        <button type="button" className="cp-btn-ghost" onClick={onCancel} style={{ flex: 1 }}>
          Cancel
        </button>
      </div>
    </form>
  )
}

/* ── MAIN PAGE ─────────────────────────── */
const Customers = () => {
  const [customers, setCustomers] = useState([])
  const [loading, setLoading] = useState(true)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingCustomer, setEditingCustomer] = useState(null)
  const [deletingId, setDeletingId] = useState(null)
  const [searchQuery, setSearchQuery] = useState('')

  useEffect(() => { loadCustomers() }, [])

  const loadCustomers = async () => {
    try {
      const response = await ApiService.get('/customers')
      setCustomers(response.data || [])
    } catch (error) {
      console.error('Error loading customers:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleAdd = () => { setEditingCustomer(null); setIsModalOpen(true) }
  const handleEdit = c => { setEditingCustomer(c); setIsModalOpen(true) }

  const handleSave = async (data) => {
    try {
      if (editingCustomer) {
        await ApiService.put(`/customers/${editingCustomer.id}`, data)
      } else {
        await ApiService.post('/customers', data)
      }
      loadCustomers()
      setIsModalOpen(false)
    } catch (error) {
      console.error('Error saving customer:', error)
    }
  }

  const deleteCustomer = async (id) => {
    if (!window.confirm('Are you sure you want to delete this customer?')) return
    setDeletingId(id)
    setTimeout(async () => {
      try {
        await ApiService.delete(`/customers/${id}`)
        loadCustomers()
      } catch (error) {
        console.error('Error deleting customer:', error)
      }
      setDeletingId(null)
    }, 300)
  }

  const filtered = customers.filter(c => {
    const q = searchQuery.toLowerCase()
    return !q ||
      c.name?.toLowerCase().includes(q) ||
      c.email?.toLowerCase().includes(q) ||
      c.phone?.includes(q) ||
      c.address?.toLowerCase().includes(q)
  })

  const initials = name => name ? name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0,2) : '??'

  const kpis = [
    {
      label: 'Total Customers', value: customers.length,
      icon: <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"/>
      </svg>
    },
    {
      label: 'Active', value: customers.filter(c => c.status === 'active').length,
      icon: <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
      </svg>
    },
    {
      label: 'New This Month', value: customers.filter(c => {
        const d = new Date(c.createdAt || c.dateAdded)
        const m = new Date(); m.setMonth(m.getMonth() - 1)
        return d > m
      }).length,
      icon: <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z"/>
      </svg>
    },
  ]

  if (loading) {
    return (
      <div style={{ display: 'flex', height: '100vh', background: 'var(--cp-black)', overflow: 'hidden' }}>
        <Sidebar />
        <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ textAlign: 'center' }}>
            <div style={{
              width: '40px', height: '40px', margin: '0 auto 16px',
              border: '3px solid var(--cp-muted)', borderTopColor: 'var(--cp-amber)',
              borderRadius: '50%', animation: 'cpSpin 0.8s linear infinite'
            }}/>
            <style>{`
              @keyframes cpSpin { to { transform: rotate(360deg); } }
            `}</style>
            <p style={{ color: 'var(--cp-silver)', fontFamily: 'DM Sans, sans-serif', fontSize: '13px' }}>
              Loading customers...
            </p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div style={{ display: 'flex', height: '100vh', background: 'var(--cp-black)', overflow: 'hidden' }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:wght@300;400;500&display=swap');

        :root {
          --cp-black: #0a0a0b;
          --cp-charcoal: #141416;
          --cp-iron: #1e1e22;
          --cp-muted: #3a3a42;
          --cp-silver: #8a8a9a;
          --cp-light: #c8c8d4;
          --cp-white: #f4f4f6;
          --cp-amber: #e8810a;
          --cp-amber-h: #f59e0b;
          --cp-red: #c0392b;
          --cp-border: rgba(255,255,255,0.07);
          --cp-glow: rgba(232,129,10,0.10);
        }

        .cp-root { font-family: 'DM Sans', sans-serif; }

        .cp-scroll::-webkit-scrollbar { width: 4px; }
        .cp-scroll::-webkit-scrollbar-track { background: transparent; }
        .cp-scroll::-webkit-scrollbar-thumb { background: var(--cp-muted); border-radius: 2px; }

        /* Top bar */
        .cp-topbar {
          height: 64px; flex-shrink: 0;
          background: var(--cp-charcoal);
          border-bottom: 1px solid var(--cp-border);
          display: flex; align-items: center; justify-content: space-between;
          padding: 0 32px; gap: 16px;
        }
        .cp-topbar-left { display: flex; flex-direction: column; justify-content: center; }
        .cp-page-eyebrow {
          font-family: 'Syne', sans-serif; font-size: 9px; font-weight: 700;
          letter-spacing: 0.18em; text-transform: uppercase;
          color: var(--cp-amber); line-height: 1; margin-bottom: 3px;
        }
        .cp-page-title {
          font-family: 'Syne', sans-serif; font-size: 16px; font-weight: 800;
          color: var(--cp-white); letter-spacing: -0.01em; line-height: 1;
        }
        .cp-topbar-right { display: flex; align-items: center; gap: 12px; }

        /* Search */
        .cp-search-wrap { position: relative; display: flex; align-items: center; }
        .cp-search-icon { position: absolute; left: 10px; color: var(--cp-muted); pointer-events: none; }
        .cp-search {
          background: var(--cp-iron); border: 1px solid var(--cp-muted);
          border-radius: 4px; padding: 8px 12px 8px 32px;
          font-family: 'DM Sans', sans-serif; font-size: 12px; color: var(--cp-light);
          outline: none; width: 220px; transition: border-color 0.2s;
        }
        .cp-search::placeholder { color: var(--cp-muted); }
        .cp-search:focus { border-color: var(--cp-amber); }

        /* Buttons */
        .cp-btn-primary {
          font-family: 'Syne', sans-serif; font-weight: 700; font-size: 11px;
          letter-spacing: 0.1em; text-transform: uppercase;
          color: var(--cp-black); background: linear-gradient(135deg, var(--cp-amber-h), var(--cp-amber));
          border: none; padding: 10px 20px; border-radius: 3px; cursor: pointer;
          display: inline-flex; align-items: center; gap: 7px;
          transition: all 0.2s ease; box-shadow: 0 0 16px rgba(232,129,10,0.2);
          white-space: nowrap;
        }
        .cp-btn-primary:hover { transform: translateY(-1px); box-shadow: 0 6px 20px rgba(232,129,10,0.35); }
        .cp-btn-ghost {
          font-family: 'Syne', sans-serif; font-weight: 600; font-size: 11px;
          letter-spacing: 0.1em; text-transform: uppercase;
          color: var(--cp-light); background: none;
          border: 1px solid var(--cp-muted); padding: 9px 18px; border-radius: 3px;
          cursor: pointer; display: inline-flex; align-items: center; gap: 7px;
          transition: all 0.2s ease; white-space: nowrap;
        }
        .cp-btn-ghost:hover { border-color: var(--cp-light); color: var(--cp-white); background: rgba(255,255,255,0.04); }

        /* KPI strip */
        .cp-kpi-strip {
          display: flex; gap: 1px; background: var(--cp-border);
          border-bottom: 1px solid var(--cp-border); flex-shrink: 0;
        }
        .cp-kpi {
          flex: 1; padding: 16px 24px; background: var(--cp-charcoal);
          display: flex; align-items: center; gap: 14px;
        }
        .cp-kpi-icon {
          width: 36px; height: 36px; flex-shrink: 0;
          border: 1px solid var(--cp-muted); border-radius: 4px;
          display: flex; align-items: center; justify-content: center;
          color: var(--cp-amber);
        }
        .cp-kpi-val {
          font-family: 'Syne', sans-serif; font-size: 20px; font-weight: 800;
          color: var(--cp-white); letter-spacing: -0.02em; line-height: 1;
        }
        .cp-kpi-label {
          font-size: 11px; color: var(--cp-muted);
          font-family: 'Syne', sans-serif; font-weight: 600;
          letter-spacing: 0.08em; text-transform: uppercase; margin-top: 2px;
        }

        /* Table */
        .cp-table-wrap { flex: 1; overflow-y: auto; padding: 24px 32px 32px; }
        .cp-table {
          width: 100%; border-collapse: separate; border-spacing: 0;
          border: 1px solid var(--cp-border); border-radius: 6px;
          overflow: hidden; background: var(--cp-charcoal);
        }
        .cp-th {
          font-family: 'Syne', sans-serif; font-size: 9px; font-weight: 700;
          letter-spacing: 0.16em; text-transform: uppercase;
          color: var(--cp-muted); padding: 14px 20px;
          text-align: left; background: var(--cp-iron);
          border-bottom: 1px solid var(--cp-border); white-space: nowrap;
        }
        .cp-tr { transition: background 0.15s ease; border-bottom: 1px solid var(--cp-border); }
        .cp-tr:last-child { border-bottom: none; }
        .cp-tr:hover { background: var(--cp-iron); }
        .cp-tr.deleting { opacity: 0; transform: translateX(20px); transition: all 0.3s ease; }
        .cp-td { padding: 16px 20px; font-size: 13px; color: var(--cp-light); vertical-align: middle; }

        /* Customer cell */
        .cp-customer { display: flex; align-items: center; gap: 10px; }
        .cp-avatar {
          width: 30px; height: 30px; border-radius: 3px; flex-shrink: 0;
          background: linear-gradient(135deg, var(--cp-amber), var(--cp-red));
          display: flex; align-items: center; justify-content: center;
          font-family: 'Syne', sans-serif; font-size: 10px; font-weight: 800;
          color: var(--cp-black);
        }
        .cp-customer-name {
          font-family: 'Syne', sans-serif; font-size: 13px; font-weight: 700;
          color: var(--cp-white);
        }
        .cp-customer-id { font-size: 11px; color: var(--cp-muted); margin-top: 1px; }

        /* Status pill */
        .cp-status {
          font-family: 'Syne', sans-serif; font-size: 9px; font-weight: 700;
          letter-spacing: 0.12em; text-transform: uppercase;
          border-radius: 3px; padding: 4px 9px;
          border-width: 1px; border-style: solid;
          white-space: nowrap; display: inline-block;
        }
        .cp-status-active {
          background: rgba(34,197,94,0.1); border-color: rgba(34,197,94,0.3);
          color: #86efac;
        }
        .cp-status-inactive {
          background: rgba(192,57,43,0.1); border-color: rgba(192,57,43,0.25);
          color: #f87171;
        }

        /* Action buttons */
        .cp-td-actions { display: flex; gap: 6px; }
        .cp-act-edit {
          font-family: 'Syne', sans-serif; font-weight: 600; font-size: 10px;
          letter-spacing: 0.08em; text-transform: uppercase;
          color: var(--cp-light); background: none;
          border: 1px solid var(--cp-muted); padding: 6px 12px; border-radius: 3px;
          cursor: pointer; transition: all 0.15s ease;
          display: inline-flex; align-items: center; gap: 5px;
        }
        .cp-act-edit:hover { border-color: var(--cp-amber); color: var(--cp-amber); background: var(--cp-glow); }
        .cp-act-delete {
          font-family: 'Syne', sans-serif; font-weight: 600; font-size: 10px;
          letter-spacing: 0.08em; text-transform: uppercase;
          color: var(--cp-silver); background: none;
          border: 1px solid var(--cp-muted); padding: 6px 12px; border-radius: 3px;
          cursor: pointer; transition: all 0.15s ease;
          display: inline-flex; align-items: center; gap: 5px;
        }
        .cp-act-delete:hover { border-color: var(--cp-red); color: var(--cp-red); background: rgba(192,57,43,0.08); }

        /* Empty state */
        .cp-empty { text-align: center; padding: 60px 20px; }
        .cp-empty-icon {
          width: 48px; height: 48px; border-radius: 4px;
          border: 1px solid var(--cp-muted); margin: 0 auto 16px;
          display: flex; align-items: center; justify-content: center; color: var(--cp-muted);
        }
        .cp-empty-title {
          font-family: 'Syne', sans-serif; font-size: 14px; font-weight: 700;
          color: var(--cp-silver); margin-bottom: 6px;
        }
        .cp-empty-sub { font-size: 12px; color: var(--cp-muted); }

        /* Modal */
        .cp-modal-backdrop {
          position: fixed; inset: 0; z-index: 60;
          background: rgba(0,0,0,0.75); backdrop-filter: blur(8px);
          display: flex; align-items: center; justify-content: center;
          animation: cpFadeIn 0.2s ease;
        }
        @keyframes cpFadeIn { from { opacity:0; } to { opacity:1; } }
        .cp-modal {
          background: var(--cp-iron); border: 1px solid var(--cp-border);
          border-radius: 6px; box-shadow: 0 24px 80px rgba(0,0,0,0.7);
          width: 100%; max-width: 520px; margin: 24px;
          animation: cpSlideUp 0.25s ease;
        }
        @keyframes cpSlideUp { from { opacity:0; transform:translateY(16px); } to { opacity:1; transform:none; } }
        .cp-modal-header {
          display: flex; align-items: flex-start; justify-content: space-between;
          padding: 24px 28px 20px; border-bottom: 1px solid var(--cp-border);
        }
        .cp-modal-eyebrow {
          font-family: 'Syne', sans-serif; font-size: 9px; font-weight: 700;
          letter-spacing: 0.16em; text-transform: uppercase;
          color: var(--cp-amber); margin-bottom: 4px;
        }
        .cp-modal-title {
          font-family: 'Syne', sans-serif; font-size: 18px; font-weight: 800;
          color: var(--cp-white); letter-spacing: -0.01em; margin: 0;
        }
        .cp-modal-close {
          width: 32px; height: 32px; flex-shrink: 0;
          border: 1px solid var(--cp-muted); border-radius: 4px;
          background: none; color: var(--cp-silver); cursor: pointer;
          display: flex; align-items: center; justify-content: center;
          transition: all 0.15s ease; margin-top: 2px;
        }
        .cp-modal-close:hover { border-color: var(--cp-red); color: #f87171; }
        .cp-modal-body { padding: 24px 28px 28px; }

        /* Form fields */
        .cp-field-label {
          display: block; font-family: 'Syne', sans-serif; font-size: 10px; font-weight: 700;
          letter-spacing: 0.12em; text-transform: uppercase;
          color: var(--cp-muted); margin-bottom: 6px;
        }
        .cp-field-input {
          width: 100%; box-sizing: border-box; background: var(--cp-charcoal);
          border: 1px solid var(--cp-muted); border-radius: 4px;
          padding: 10px 14px; font-family: 'DM Sans', sans-serif; font-size: 13px;
          color: var(--cp-white); outline: none; transition: border-color 0.2s;
        }
        .cp-field-input::placeholder { color: var(--cp-muted); }
        .cp-field-input:focus { border-color: var(--cp-amber); background: var(--cp-iron); }

        /* Responsive */
        @media (max-width: 1100px) { .cp-kpi { flex: 1 1 45%; } }
        @media (max-width: 768px) {
          .cp-topbar { padding: 14px 16px; flex-wrap: wrap; height: auto; }
          .cp-topbar-right { flex-wrap: wrap; }
          .cp-table-wrap { padding: 16px; }
          .cp-kpi { flex: 1 1 100%; }
        }
      `}</style>

      <Sidebar />

      <div className="cp-root" style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden', minWidth: 0 }}>
        {/* Top bar */}
        <div className="cp-topbar">
          <div className="cp-topbar-left">
            <div className="cp-page-eyebrow">Admin Panel</div>
            <div className="cp-page-title">Customers</div>
          </div>
          <div className="cp-topbar-right">
            <div className="cp-search-wrap">
              <svg className="cp-search-icon" width="14" height="14" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
              </svg>
              <input
                type="text"
                className="cp-search"
                placeholder="Search customers…"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
              />
            </div>
            <button className="cp-btn-primary" onClick={handleAdd}>
              <svg width="13" height="13" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 4v16m8-8H4"/>
              </svg>
              Add Customer
            </button>
          </div>
        </div>

        {/* KPI strip */}
        <div className="cp-kpi-strip">
          {kpis.map(({ label, value, icon }) => (
            <div key={label} className="cp-kpi">
              <div className="cp-kpi-icon">{icon}</div>
              <div>
                <div className="cp-kpi-val">{value}</div>
                <div className="cp-kpi-label">{label}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Table area */}
        <div className="cp-table-wrap cp-scroll">
          {filtered.length === 0 ? (
            <div className="cp-empty">
              <div className="cp-empty-icon">
                <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
                </svg>
              </div>
              <div className="cp-empty-title">{searchQuery ? 'No matching customers' : 'No customers yet'}</div>
              <div className="cp-empty-sub">{searchQuery ? 'Try a different search term' : 'Add your first customer using the button above'}</div>
            </div>
          ) : (
            <table className="cp-table">
              <thead>
                <tr>
                  {['#', 'Customer', 'Email', 'Phone', 'Address', 'Status', 'Actions'].map(h => (
                    <th key={h} className="cp-th">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.map((customer, i) => (
                  <tr
                    key={customer.id}
                    className={`cp-tr${deletingId === customer.id ? ' deleting' : ''}`}
                  >
                    <td className="cp-td" style={{ color: 'var(--cp-muted)', fontFamily: 'Syne, sans-serif', fontSize: '11px', fontWeight: 700, width: '40px' }}>
                      {String(i + 1).padStart(2, '0')}
                    </td>
                    <td className="cp-td">
                      <div className="cp-customer">
                        <div className="cp-avatar">{initials(customer.name)}</div>
                        <div>
                          <div className="cp-customer-name">{customer.name}</div>
                          <div className="cp-customer-id">ID {customer.id}</div>
                        </div>
                      </div>
                    </td>
                    <td className="cp-td">{customer.email}</td>
                    <td className="cp-td">{customer.phone}</td>
                    <td className="cp-td" style={{ maxWidth: '200px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      {customer.address}
                    </td>
                    <td className="cp-td">
                      <span className={`cp-status ${customer.status === 'active' ? 'cp-status-active' : 'cp-status-inactive'}`}>
                        {(customer.status || 'active').charAt(0).toUpperCase() + (customer.status || 'active').slice(1)}
                      </span>
                    </td>
                    <td className="cp-td">
                      <div className="cp-td-actions">
                        <button className="cp-act-edit" onClick={() => handleEdit(customer)}>
                          <svg width="11" height="11" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"/>
                          </svg>
                          Edit
                        </button>
                        <button className="cp-act-delete" onClick={() => deleteCustomer(customer.id)}>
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
      {isModalOpen && (
        <div className="cp-modal-backdrop" onClick={e => e.target === e.currentTarget && setIsModalOpen(false)}>
          <div className="cp-modal">
            <div className="cp-modal-header">
              <div>
                <div className="cp-modal-eyebrow">Customers</div>
                <h2 className="cp-modal-title">{editingCustomer ? 'Edit Customer' : 'Add New Customer'}</h2>
              </div>
              <button className="cp-modal-close" onClick={() => setIsModalOpen(false)} aria-label="Close">
                <svg width="15" height="15" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"/>
                </svg>
              </button>
            </div>
            <div className="cp-modal-body">
              <CustomerForm
                onSubmit={handleSave}
                initialData={editingCustomer}
                onCancel={() => setIsModalOpen(false)}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Customers
