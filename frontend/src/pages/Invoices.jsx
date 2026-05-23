import React, { useState } from 'react'
import Sidebar from '../components/layout/Sidebar'
import InvoiceForm from '../components/forms/InvoiceForm'
import PaymentForm from '../components/PaymentForm'
import invoiceService from '../services/invoiceService'

const STATUS = {
  paid:     { label: 'Paid',     bg: 'rgba(34,197,94,0.1)',   border: 'rgba(34,197,94,0.3)',   color: '#86efac' },
  pending:   { label: 'Pending',   bg: 'rgba(245,158,11,0.1)', border: 'rgba(245,158,11,0.3)',  color: '#fbbf24' },
  overdue:   { label: 'Overdue',   bg: 'rgba(192,57,43,0.1)',  border: 'rgba(192,57,43,0.25)', color: '#f87171' },
  draft:     { label: 'Draft',     bg: 'rgba(138,138,154,0.1)',border: 'rgba(138,138,154,0.3)',color: '#8a8a9a' },
}

const Invoices = () => {
  const [invoices, setInvoices] = useState([
    { id: 1, appointmentId: 1, customerName: 'John Doe', customerEmail: 'john@example.com',
      totalAmount: 149.99, taxAmount: 11.25, discountAmount: 0, paymentStatus: 'paid',
      notes: 'Brake service completed', createdAt: '2023-10-15', dueDate: '2023-10-22' },
    { id: 2, appointmentId: 2, customerName: 'Sarah Smith', customerEmail: 'sarah@example.com',
      totalAmount: 49.99, taxAmount: 3.75, discountAmount: 5.00, paymentStatus: 'pending',
      notes: 'Oil change', createdAt: '2023-10-16', dueDate: '2023-10-23' },
    { id: 3, appointmentId: 3, customerName: 'Mike Johnson', customerEmail: 'mike@example.com',
      totalAmount: 299.99, taxAmount: 22.50, discountAmount: 15.00, paymentStatus: 'overdue',
      notes: 'Engine repair and maintenance', createdAt: '2023-10-10', dueDate: '2023-10-17' },
  ])
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false)
  const [payingInvoice, setPayingInvoice] = useState(null)
  const [editingInvoice, setEditingInvoice] = useState(null)
  const [filterStatus, setFilterStatus] = useState('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [deletingId, setDeletingId] = useState(null)
  const [openMenu, setOpenMenu] = useState(null)
  const [notification, setNotification] = useState(null)

  const showNotification = (message, type = 'success') => {
    setNotification({ message, type })
    setTimeout(() => setNotification(null), 3000)
  }

  const openAdd = () => { setEditingInvoice(null); setIsModalOpen(true) }
  const openEdit = inv => { setEditingInvoice(inv); setIsModalOpen(true); setOpenMenu(null) }

  const openPayment = (inv) => {
    setPayingInvoice(inv)
    setIsPaymentModalOpen(true)
    setOpenMenu(null)
  }

  const handlePaymentComplete = (result) => {
    if (payingInvoice) {
      setInvoices(prev => prev.map(i =>
        i.id === payingInvoice.id ? { ...i, paymentStatus: 'paid' } : i
      ))
      const methodLabel = result.method === 'card' ? `Card (•••• ${result.cardLast4 || '****'})` : `Cash (Change: $${result.change || '0.00'})`
      showNotification(`Payment of $${parseFloat(result.amount).toFixed(2)} recorded via ${methodLabel}`)
    }
    setIsPaymentModalOpen(false)
    setPayingInvoice(null)
  }

  const handleSave = (data) => {
    if (editingInvoice) {
      setInvoices(prev => prev.map(i => i.id === editingInvoice.id ? {
        ...i, ...data,
        totalAmount: parseFloat(data.totalAmount),
        taxAmount: parseFloat(data.taxAmount),
        discountAmount: parseFloat(data.discountAmount || 0),
        appointmentId: parseInt(data.appointmentId)
      } : i))
      showNotification('Invoice updated successfully')
    } else {
      setInvoices(prev => [...prev, {
        ...data,
        id: Date.now(),
        totalAmount: parseFloat(data.totalAmount),
        taxAmount: parseFloat(data.taxAmount),
        discountAmount: parseFloat(data.discountAmount || 0),
        appointmentId: parseInt(data.appointmentId),
        createdAt: new Date().toISOString().split('T')[0]
      }])
      showNotification('Invoice created successfully')
    }
    setIsModalOpen(false)
  }

  const deleteInvoice = id => {
    setDeletingId(id)
    setOpenMenu(null)
    setTimeout(() => {
      setInvoices(prev => prev.filter(i => i.id !== id))
      setDeletingId(null)
      showNotification('Invoice deleted', 'warning')
    }, 300)
  }

  const changeStatus = (id, status) => {
    setInvoices(prev => prev.map(i => i.id === id ? { ...i, paymentStatus: status } : i))
    setOpenMenu(null)
    showNotification(`Status changed to ${STATUS[status]?.label || status}`)
  }

  const handleGeneratePDF = async (invoice) => {
    try {
      await invoiceService.generatePDF(invoice.id)
      showNotification('Invoice PDF generated')
    } catch {
      showNotification('PDF generation simulated — backend not connected', 'info')
    }
  }

  const filtered = invoices.filter(inv => {
    const matchesStatus = filterStatus === 'all' || inv.paymentStatus === filterStatus
    const q = searchQuery.toLowerCase()
    const matchesSearch = !q ||
      inv.customerName?.toLowerCase().includes(q) ||
      inv.customerEmail?.toLowerCase().includes(q) ||
      inv.appointmentId?.toString().includes(q) ||
      inv.id.toString().includes(q)
    return matchesStatus && matchesSearch
  })

  const totalRevenue = invoices.filter(i => i.paymentStatus === 'paid').reduce((a, i) => a + i.totalAmount, 0)
  const pendingAmount = invoices.filter(i => i.paymentStatus === 'pending' || i.paymentStatus === 'overdue').reduce((a, i) => a + i.totalAmount, 0)

  const kpis = [
    { label: 'Total Invoices', value: invoices.length,
      icon: <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>
      </svg> },
    { label: 'Paid', value: invoices.filter(i => i.paymentStatus === 'paid').length,
      icon: <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
      </svg> },
    { label: 'Pending/Overdue', value: `$${pendingAmount.toFixed(0)}`,
      sub: `${invoices.filter(i => i.paymentStatus === 'pending' || i.paymentStatus === 'overdue').length} invoices`,
      icon: <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>
      </svg> },
    { label: 'Total Revenue', value: `$${totalRevenue.toFixed(0)}`,
      icon: <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
      </svg> },
  ]

  const fmtDate = d => {
    if (!d) return '—'
    const [y, mo, day] = d.split('-')
    const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec']
    return `${months[parseInt(mo)-1]} ${parseInt(day)}, ${y}`
  }

  return (
    <div style={{ display: 'flex', height: '100vh', background: 'var(--ip-black)', overflow: 'hidden' }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:wght@300;400;500&display=swap');

        :root {
          --ip-black: #0a0a0b;
          --ip-charcoal: #141416;
          --ip-iron: #1e1e22;
          --ip-muted: #3a3a42;
          --ip-silver: #8a8a9a;
          --ip-light: #c8c8d4;
          --ip-white: #f4f4f6;
          --ip-amber: #e8810a;
          --ip-amber-h: #f59e0b;
          --ip-red: #c0392b;
          --ip-green: #198754;
          --ip-border: rgba(255,255,255,0.07);
          --ip-glow: rgba(232,129,10,0.10);
        }

        .ip-root { font-family: 'DM Sans', sans-serif; }
        .ip-scroll::-webkit-scrollbar { width: 4px; }
        .ip-scroll::-webkit-scrollbar-track { background: transparent; }
        .ip-scroll::-webkit-scrollbar-thumb { background: var(--ip-muted); border-radius: 2px; }

        .ip-topbar {
          height: 64px; flex-shrink: 0; background: var(--ip-charcoal);
          border-bottom: 1px solid var(--ip-border);
          display: flex; align-items: center; justify-content: space-between;
          padding: 0 32px; gap: 16px;
        }
        .ip-topbar-left { display: flex; flex-direction: column; justify-content: center; }
        .ip-page-eyebrow {
          font-family: 'Syne', sans-serif; font-size: 9px; font-weight: 700;
          letter-spacing: 0.18em; text-transform: uppercase;
          color: var(--ip-amber); line-height: 1; margin-bottom: 3px;
        }
        .ip-page-title {
          font-family: 'Syne', sans-serif; font-size: 16px; font-weight: 800;
          color: var(--ip-white); letter-spacing: -0.01em; line-height: 1;
        }
        .ip-topbar-right { display: flex; align-items: center; gap: 8px; }

        .ip-search-wrap { position: relative; display: flex; align-items: center; }
        .ip-search-icon { position: absolute; left: 10px; color: var(--ip-muted); pointer-events: none; }
        .ip-search {
          background: var(--ip-iron); border: 1px solid var(--ip-muted);
          border-radius: 4px; padding: 8px 12px 8px 32px;
          font-family: 'DM Sans', sans-serif; font-size: 12px; color: var(--ip-light);
          outline: none; width: 200px; transition: border-color 0.2s;
        }
        .ip-search::placeholder { color: var(--ip-muted); }
        .ip-search:focus { border-color: var(--ip-amber); }

        .ip-filter {
          background: var(--ip-iron); border: 1px solid var(--ip-muted);
          border-radius: 4px; color: var(--ip-light);
          font-family: 'Syne', sans-serif; font-size: 11px; font-weight: 600;
          letter-spacing: 0.06em; padding: 8px 12px;
          outline: none; cursor: pointer; appearance: none; -webkit-appearance: none;
          transition: border-color 0.2s;
        }
        .ip-filter:focus, .ip-filter:hover { border-color: var(--ip-amber); }
        .ip-filter option { background: var(--ip-iron); color: var(--ip-white); }

        .ip-btn-primary {
          font-family: 'Syne', sans-serif; font-weight: 700; font-size: 11px;
          letter-spacing: 0.1em; text-transform: uppercase;
          color: var(--ip-black); background: linear-gradient(135deg, var(--ip-amber-h), var(--ip-amber));
          border: none; padding: 10px 20px; border-radius: 3px; cursor: pointer;
          display: inline-flex; align-items: center; gap: 7px;
          transition: all 0.2s ease; box-shadow: 0 0 16px rgba(232,129,10,0.2);
          white-space: nowrap;
        }
        .ip-btn-primary:hover { transform: translateY(-1px); box-shadow: 0 6px 20px rgba(232,129,10,0.35); }
        .ip-btn-ghost {
          font-family: 'Syne', sans-serif; font-weight: 600; font-size: 11px;
          letter-spacing: 0.1em; text-transform: uppercase;
          color: var(--ip-light); background: none;
          border: 1px solid var(--ip-muted); padding: 9px 18px; border-radius: 3px;
          cursor: pointer; display: inline-flex; align-items: center; gap: 7px;
          transition: all 0.2s ease; white-space: nowrap;
        }
        .ip-btn-ghost:hover { border-color: var(--ip-light); color: var(--ip-white); background: rgba(255,255,255,0.04); }
        .ip-btn-pay {
          font-family: 'Syne', sans-serif; font-weight: 700; font-size: 9px;
          letter-spacing: 0.1em; text-transform: uppercase;
          color: #0a0a0b; background: linear-gradient(135deg, #198754, #146c43);
          border: none; padding: 6px 12px; border-radius: 3px; cursor: pointer;
          display: inline-flex; align-items: center; gap: 5px;
          transition: all 0.2s ease; white-space: nowrap;
        }
        .ip-btn-pay:hover { transform: translateY(-1px); box-shadow: 0 4px 12px rgba(25,135,84,0.35); }
        .ip-btn-pdf {
          font-family: 'Syne', sans-serif; font-weight: 700; font-size: 9px;
          letter-spacing: 0.1em; text-transform: uppercase;
          color: var(--ip-light); background: none;
          border: 1px solid var(--ip-muted); padding: 5px 10px; border-radius: 3px;
          cursor: pointer; display: inline-flex; align-items: center; gap: 5px;
          transition: all 0.2s ease; white-space: nowrap;
        }
        .ip-btn-pdf:hover { border-color: var(--ip-amber); color: var(--ip-amber); }

        .ip-kpi-strip {
          display: flex; gap: 1px; background: var(--ip-border);
          border-bottom: 1px solid var(--ip-border); flex-shrink: 0;
        }
        .ip-kpi {
          flex: 1; padding: 16px 24px; background: var(--ip-charcoal);
          display: flex; align-items: center; gap: 14px;
        }
        .ip-kpi-icon {
          width: 36px; height: 36px; flex-shrink: 0;
          border: 1px solid var(--ip-muted); border-radius: 4px;
          display: flex; align-items: center; justify-content: center;
          color: var(--ip-amber);
        }
        .ip-kpi-val {
          font-family: 'Syne', sans-serif; font-size: 20px; font-weight: 800;
          color: var(--ip-white); letter-spacing: -0.02em; line-height: 1;
        }
        .ip-kpi-label {
          font-size: 11px; color: var(--ip-muted);
          font-family: 'Syne', sans-serif; font-weight: 600;
          letter-spacing: 0.08em; text-transform: uppercase; margin-top: 2px;
        }
        .ip-kpi-sub {
          font-size: 10px; color: var(--ip-silver); margin-top: 1px;
        }

        .ip-table-wrap { flex: 1; overflow-y: auto; padding: 24px 32px 40px; }
        .ip-table {
          width: 100%; border-collapse: separate; border-spacing: 0;
          border: 1px solid var(--ip-border); border-radius: 6px;
          overflow: hidden; background: var(--ip-charcoal);
        }
        .ip-th {
          font-family: 'Syne', sans-serif; font-size: 9px; font-weight: 700;
          letter-spacing: 0.16em; text-transform: uppercase;
          color: var(--ip-muted); padding: 13px 18px;
          background: var(--ip-iron); border-bottom: 1px solid var(--ip-border);
          text-align: left; white-space: nowrap;
        }
        .ip-tr { border-bottom: 1px solid var(--ip-border); transition: background 0.15s, opacity 0.3s, transform 0.3s; }
        .ip-tr:last-child { border-bottom: none; }
        .ip-tr:hover { background: var(--ip-iron); }
        .ip-tr.deleting { opacity: 0; transform: translateX(20px); }
        .ip-td { padding: 15px 18px; font-size: 13px; color: var(--ip-light); vertical-align: middle; }

        .ip-inv-num {
          font-family: 'Syne', sans-serif; font-size: 13px; font-weight: 700;
          color: var(--ip-white);
        }
        .ip-inv-date { font-size: 11px; color: var(--ip-muted); margin-top: 1px; }

        .ip-customer-name {
          font-family: 'Syne', sans-serif; font-size: 13px; font-weight: 700;
          color: var(--ip-white);
        }
        .ip-customer-email { font-size: 11px; color: var(--ip-muted); margin-top: 1px; }

        .ip-amount {
          font-family: 'Syne', sans-serif; font-size: 14px; font-weight: 700;
          color: var(--ip-amber);
        }

        .ip-status {
          font-family: 'Syne', sans-serif; font-size: 9px; font-weight: 700;
          letter-spacing: 0.12em; text-transform: uppercase;
          border-radius: 3px; padding: 4px 9px;
          border-width: 1px; border-style: solid;
          white-space: nowrap; display: inline-block;
        }

        .ip-menu-wrap { position: relative; }
        .ip-menu-btn {
          width: 30px; height: 30px; border-radius: 3px;
          border: 1px solid var(--ip-muted); background: none;
          color: var(--ip-silver); cursor: pointer;
          display: flex; align-items: center; justify-content: center;
          transition: all 0.15s;
        }
        .ip-menu-btn:hover { border-color: var(--ip-amber); color: var(--ip-amber); }
        .ip-menu {
          position: absolute; top: calc(100% + 6px); right: 0;
          background: var(--ip-iron); border: 1px solid var(--ip-border);
          border-radius: 4px; min-width: 180px; overflow: hidden;
          box-shadow: 0 16px 40px rgba(0,0,0,0.5); z-index: 50;
          animation: ipDrop 0.15s ease;
        }
        @keyframes ipDrop { from { opacity:0; transform:translateY(-6px); } to { opacity:1; transform:none; } }
        .ip-menu-section { border-bottom: 1px solid var(--ip-border); padding: 4px 0; }
        .ip-menu-section:last-child { border-bottom: none; }
        .ip-menu-item {
          display: flex; align-items: center; gap: 9px; width: 100%;
          background: none; border: none; text-align: left;
          padding: 10px 14px; cursor: pointer;
          font-family: 'Syne', sans-serif; font-size: 11px; font-weight: 700;
          letter-spacing: 0.06em; text-transform: uppercase; color: var(--ip-light);
          transition: all 0.15s;
        }
        .ip-menu-item:hover { background: rgba(255,255,255,0.04); color: var(--ip-amber); }
        .ip-menu-item.danger { color: var(--ip-silver); }
        .ip-menu-item.danger:hover { background: rgba(192,57,43,0.08); color: #f87171; }
        .ip-menu-item.success { color: var(--ip-silver); }
        .ip-menu-item.success:hover { background: rgba(25,135,84,0.08); color: #86efac; }
        .ip-menu-dot { width: 6px; height: 6px; border-radius: 50%; flex-shrink: 0; }

        .ip-empty { text-align: center; padding: 60px 20px; }
        .ip-empty-icon {
          width: 48px; height: 48px; border-radius: 4px;
          border: 1px solid var(--ip-muted); margin: 0 auto 16px;
          display: flex; align-items: center; justify-content: center; color: var(--ip-muted);
        }
        .ip-empty-title {
          font-family: 'Syne', sans-serif; font-size: 14px; font-weight: 700;
          color: var(--ip-silver); margin-bottom: 6px;
        }
        .ip-empty-sub { font-size: 12px; color: var(--ip-muted); }

        .ip-modal-backdrop {
          position: fixed; inset: 0; z-index: 60;
          background: rgba(0,0,0,0.8); backdrop-filter: blur(8px);
          display: flex; align-items: center; justify-content: center;
          animation: ipFadeIn 0.2s ease;
        }
        @keyframes ipFadeIn { from { opacity:0; } to { opacity:1; } }
        .ip-modal {
          background: var(--ip-iron); border: 1px solid var(--ip-border); border-radius: 6px;
          box-shadow: 0 24px 80px rgba(0,0,0,0.7); width: 100%; max-width: 520px; margin: 24px;
          animation: ipSlideUp 0.25s ease;
        }
        @keyframes ipSlideUp { from { opacity:0; transform:translateY(16px); } to { opacity:1; transform:none; } }
        .ip-modal-header {
          padding: 22px 28px 18px; border-bottom: 1px solid var(--ip-border);
          display: flex; align-items: flex-start; justify-content: space-between;
        }
        .ip-modal-eyebrow {
          font-family: 'Syne', sans-serif; font-size: 9px; font-weight: 700;
          letter-spacing: 0.16em; text-transform: uppercase;
          color: var(--ip-amber); margin-bottom: 4px;
        }
        .ip-modal-title {
          font-family: 'Syne', sans-serif; font-size: 18px; font-weight: 800;
          color: var(--ip-white); letter-spacing: -0.01em; margin: 0;
        }
        .ip-modal-close {
          width: 32px; height: 32px; flex-shrink: 0;
          border: 1px solid var(--ip-muted); border-radius: 4px; background: none;
          color: var(--ip-silver); cursor: pointer;
          display: flex; align-items: center; justify-content: center;
          transition: all 0.15s; margin-top: 2px;
        }
        .ip-modal-close:hover { border-color: var(--ip-red); color: #f87171; }
        .ip-modal-body { padding: 22px 28px 28px; }

        .ip-field-label {
          display: block; font-family: 'Syne', sans-serif; font-size: 10px; font-weight: 700;
          letter-spacing: 0.12em; text-transform: uppercase;
          color: var(--ip-muted); margin-bottom: 6px;
        }
        .ip-field-input {
          width: 100%; box-sizing: border-box;
          background: var(--ip-charcoal); border: 1px solid var(--ip-muted);
          border-radius: 4px; padding: 10px 14px;
          font-family: 'DM Sans', sans-serif; font-size: 13px;
          color: var(--ip-white); outline: none; transition: border-color 0.2s;
        }
        .ip-field-input::placeholder { color: var(--ip-muted); }
        .ip-field-input:focus { border-color: var(--ip-amber); background: var(--ip-iron); }
        .ip-field-input[type=date]::-webkit-calendar-picker-indicator { filter: invert(0.4); }
        .ip-field-input[type=number]::-webkit-inner-spin-button,
        .ip-field-input[type=number]::-webkit-outer-spin-button { -webkit-appearance: none; }
        .ip-field-input[type=number] { -moz-appearance: textfield; }

        .ip-notification {
          position: fixed; top: 20px; right: 20px; z-index: 100;
          padding: 12px 20px; border-radius: 6px;
          font-family: 'Syne', sans-serif; font-size: 11px; font-weight: 700;
          letter-spacing: 0.06em; text-transform: uppercase;
          animation: ipSlideIn 0.3s ease; box-shadow: 0 8px 24px rgba(0,0,0,0.4);
        }
        @keyframes ipSlideIn { from { opacity:0; transform:translateX(40px); } to { opacity:1; transform:none; } }
        .ip-notification.success { background: #198754; color: #fff; }
        .ip-notification.warning { background: #e8810a; color: #0a0a0b; }
        .ip-notification.info { background: #0d6efd; color: #fff; }

        .ip-hide-mobile { }

        @media (max-width: 1100px) { .ip-kpi { flex: 1 1 45%; } }
        @media (max-width: 768px) {
          .ip-topbar { padding: 14px 16px; flex-wrap: wrap; height: auto; }
          .ip-topbar-right { flex-wrap: wrap; }
          .ip-table-wrap { padding: 16px; }
          .ip-kpi { flex: 1 1 100%; }
          .ip-hide-mobile { display: none; }
        }
      `}</style>

      <Sidebar />

      <div className="ip-root" style={{ flex:1, display:'flex', flexDirection:'column', overflow:'hidden', minWidth:0 }}
        onClick={() => openMenu && setOpenMenu(null)}>

        {/* Notification Toast */}
        {notification && (
          <div className={`ip-notification ${notification.type}`}>
            {notification.message}
          </div>
        )}

        {/* Top bar */}
        <div className="ip-topbar">
          <div className="ip-topbar-left">
            <div className="ip-page-eyebrow">Admin Panel</div>
            <div className="ip-page-title">Invoices & Payments</div>
          </div>
          <div className="ip-topbar-right">
            <div className="ip-search-wrap">
              <svg className="ip-search-icon" width="14" height="14" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
              </svg>
              <input type="text" className="ip-search" placeholder="Search invoices…"
                value={searchQuery} onChange={e => setSearchQuery(e.target.value)}/>
            </div>
            <select className="ip-filter" value={filterStatus} onChange={e => setFilterStatus(e.target.value)}>
              <option value="all">All Status</option>
              <option value="paid">Paid</option>
              <option value="pending">Pending</option>
              <option value="overdue">Overdue</option>
              <option value="draft">Draft</option>
            </select>
            <button className="ip-btn-primary" onClick={openAdd}>
              <svg width="13" height="13" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 4v16m8-8H4"/>
              </svg>
              New Invoice
            </button>
          </div>
        </div>

        {/* KPI strip */}
        <div className="ip-kpi-strip">
          {kpis.map(({ label, value, sub, icon }) => (
            <div key={label} className="ip-kpi">
              <div className="ip-kpi-icon">{icon}</div>
              <div>
                <div className="ip-kpi-val">{value}</div>
                <div className="ip-kpi-label">{label}</div>
                {sub && <div className="ip-kpi-sub">{sub}</div>}
              </div>
            </div>
          ))}
        </div>

        {/* Table */}
        <div className="ip-table-wrap ip-scroll">
          {filtered.length === 0 ? (
            <div style={{ background:'var(--ip-charcoal)', border:'1px solid var(--ip-border)', borderRadius:'6px' }}>
              <div className="ip-empty">
                <div className="ip-empty-icon">
                  <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>
                  </svg>
                </div>
                <div className="ip-empty-title">No invoices found</div>
                <div className="ip-empty-sub">{searchQuery || filterStatus !== 'all' ? 'Try adjusting your filters' : 'Create your first invoice above'}</div>
              </div>
            </div>
          ) : (
            <table className="ip-table">
              <thead>
                <tr>
                  <th className="ip-th">#</th>
                  <th className="ip-th">Invoice</th>
                  <th className="ip-th">Customer</th>
                  <th className="ip-th">Amount</th>
                  <th className="ip-th ip-hide-mobile">Tax</th>
                  <th className="ip-th ip-hide-mobile">Discount</th>
                  <th className="ip-th">Status</th>
                  <th className="ip-th">Due Date</th>
                  <th className="ip-th">Actions</th>
                  <th className="ip-th"></th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((inv, i) => {
                  const st = STATUS[inv.paymentStatus] || STATUS.pending
                  return (
                    <tr key={inv.id} className={`ip-tr${deletingId === inv.id ? ' deleting' : ''}`}>
                      <td className="ip-td" style={{ color:'var(--ip-muted)', fontFamily:'Syne', fontSize:'11px', fontWeight:700, width:'40px' }}>
                        {String(i+1).padStart(2,'0')}
                      </td>
                      <td className="ip-td">
                        <div className="ip-inv-num">INV-{String(inv.id).padStart(4,'0')}</div>
                        <div className="ip-inv-date">{fmtDate(inv.createdAt)}</div>
                      </td>
                      <td className="ip-td">
                        <div className="ip-customer-name">{inv.customerName}</div>
                        <div className="ip-customer-email">{inv.customerEmail}</div>
                      </td>
                      <td className="ip-td"><div className="ip-amount">${parseFloat(inv.totalAmount).toFixed(2)}</div></td>
                      <td className="ip-td ip-hide-mobile" style={{ color:'var(--ip-silver)', fontSize:'12px' }}>${parseFloat(inv.taxAmount).toFixed(2)}</td>
                      <td className="ip-td ip-hide-mobile" style={{ color:'rgba(134,239,172,0.8)', fontSize:'12px' }}>-${parseFloat(inv.discountAmount || 0).toFixed(2)}</td>
                      <td className="ip-td">
                        <span className="ip-status" style={{ background: st.bg, borderColor: st.border, color: st.color }}>
                          {st.label}
                        </span>
                      </td>
                      <td className="ip-td" style={{ color: inv.paymentStatus === 'overdue' ? '#f87171' : 'var(--ip-light)', fontSize:'12px' }}>
                        {fmtDate(inv.dueDate)}
                      </td>
                      <td className="ip-td">
                        <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                          {inv.paymentStatus !== 'paid' && (
                            <button className="ip-btn-pay" onClick={() => openPayment(inv)} title="Process Payment">
                              <svg width="10" height="10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1"/>
                              </svg>
                              Pay
                            </button>
                          )}
                          <button className="ip-btn-pdf" onClick={() => handleGeneratePDF(inv)} title="Generate PDF">
                            <svg width="10" height="10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>
                            </svg>
                            PDF
                          </button>
                        </div>
                      </td>
                      <td className="ip-td" style={{ width:'48px' }}>
                        <div className="ip-menu-wrap" onClick={e => e.stopPropagation()}>
                          <button className="ip-menu-btn" onClick={() => setOpenMenu(openMenu === inv.id ? null : inv.id)}>
                            <svg width="14" height="14" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z"/>
                            </svg>
                          </button>
                          {openMenu === inv.id && (
                            <div className="ip-menu">
                              <div className="ip-menu-section">
                                <button className="ip-menu-item" onClick={() => openEdit(inv)}>
                                  <svg width="11" height="11" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"/></svg>
                                  Edit
                                </button>
                                {inv.paymentStatus !== 'paid' && (
                                  <button className="ip-menu-item success" onClick={() => openPayment(inv)}>
                                    <svg width="11" height="11" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z"/></svg>
                                    Process Payment
                                  </button>
                                )}
                                <button className="ip-menu-item" onClick={() => handleGeneratePDF(inv)}>
                                  <svg width="11" height="11" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/></svg>
                                  Download PDF
                                </button>
                              </div>
                              <div className="ip-menu-section">
                                {['paid','pending','overdue','draft'].filter(s => s !== inv.paymentStatus).map(s => {
                                  const st = STATUS[s]
                                  return (
                                    <button key={s} className="ip-menu-item" onClick={() => changeStatus(inv.id, s)}>
                                      <div className="ip-menu-dot" style={{ background: st?.color || '#aaa' }}/>
                                      {STATUS[s]?.label || s}
                                    </button>
                                  )
                                })}
                              </div>
                              <div className="ip-menu-section">
                                <button className="ip-menu-item danger" onClick={() => deleteInvoice(inv.id)}>
                                  <svg width="11" height="11" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg>
                                  Delete
                                </button>
                              </div>
                            </div>
                          )}
                        </div>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          )}
        </div>
      </div>

      {/* Invoice Modal */}
      {isModalOpen && (
        <div className="ip-modal-backdrop" onClick={e => e.target === e.currentTarget && setIsModalOpen(false)}>
          <div className="ip-modal">
            <div className="ip-modal-header">
              <div>
                <div className="ip-modal-eyebrow">Invoices</div>
                <h2 className="ip-modal-title">{editingInvoice ? 'Edit Invoice' : 'New Invoice'}</h2>
              </div>
              <button className="ip-modal-close" onClick={() => setIsModalOpen(false)} aria-label="Close">
                <svg width="15" height="15" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"/>
                </svg>
              </button>
            </div>
            <div className="ip-modal-body">
              <InvoiceForm
                onSubmit={handleSave}
                initialData={editingInvoice}
                onCancel={() => setIsModalOpen(false)}
              />
            </div>
          </div>
        </div>
      )}

      {/* Payment Modal */}
      {isPaymentModalOpen && payingInvoice && (
        <PaymentForm
          amount={payingInvoice.totalAmount}
          service={payingInvoice.notes}
          invoiceId={payingInvoice.id}
          customerId={payingInvoice.appointmentId}
          customerName={payingInvoice.customerName}
          onPaymentComplete={handlePaymentComplete}
          onCancel={() => { setIsPaymentModalOpen(false); setPayingInvoice(null) }}
        />
      )}
    </div>
  )
}

export default Invoices
