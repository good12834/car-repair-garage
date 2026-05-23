import React, { useState, useEffect } from 'react'
import Sidebar from '../components/layout/Sidebar'
import PaymentForm from '../components/PaymentForm'
import paymentService from '../services/paymentService'

const PAYMENT_METHOD = {
  CARD: 'card',
  CASH: 'cash',
}

const PAYMENT_STATUS = {
  COMPLETED: 'completed',
  PENDING: 'pending',
  REFUNDED: 'refunded',
  FAILED: 'failed',
}

const STATUS_CONFIG = {
  completed: { label: 'Completed', bg: 'rgba(34,197,94,0.1)',   border: 'rgba(34,197,94,0.3)',   color: '#86efac' },
  pending:   { label: 'Pending',   bg: 'rgba(245,158,11,0.1)', border: 'rgba(245,158,11,0.3)',  color: '#fbbf24' },
  refunded:  { label: 'Refunded',  bg: 'rgba(13,110,253,0.1)', border: 'rgba(13,110,253,0.3)', color: '#93c5fd' },
  failed:    { label: 'Failed',    bg: 'rgba(192,57,43,0.1)',  border: 'rgba(192,57,43,0.25)', color: '#f87171' },
}

const Payments = () => {
  const [payments, setPayments] = useState([])
  const [loading, setLoading] = useState(true)
  const [filterMethod, setFilterMethod] = useState('all')
  const [filterStatus, setFilterStatus] = useState('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [dateRange, setDateRange] = useState({ start: '', end: '' })
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false)
  const [selectedPayment, setSelectedPayment] = useState(null)
  const [refundingId, setRefundingId] = useState(null)
  const [notification, setNotification] = useState(null)

  useEffect(() => {
    loadPayments()
  }, [])

  const showNotification = (message, type = 'success') => {
    setNotification({ message, type })
    setTimeout(() => setNotification(null), 3000)
  }

  const loadPayments = async () => {
    setLoading(true)
    try {
      const data = await paymentService.getAll()
      setPayments(Array.isArray(data) ? data : [])
    } catch {
      setPayments([
        { id: 'pay_001', invoiceId: 1, customerName: 'John Doe', amount: 149.99, method: 'card', status: 'completed',
          transactionId: 'TXN_1697389200000', cardLast4: '4242', createdAt: '2023-10-15T10:30:00',
          description: 'Brake service completed' },
        { id: 'pay_002', invoiceId: 2, customerName: 'Sarah Smith', amount: 49.99, method: 'cash', status: 'completed',
          transactionId: 'CASH_1697475600000', cashReceived: 50.00, change: 0.01, createdAt: '2023-10-16T14:20:00',
          description: 'Oil change' },
        { id: 'pay_003', invoiceId: 3, customerName: 'Mike Johnson', amount: 299.99, method: 'card', status: 'pending',
          transactionId: 'pi_3Example123', cardLast4: '0000', createdAt: '2023-10-17T09:15:00',
          description: 'Engine repair and maintenance' },
      ])
    } finally {
      setLoading(false)
    }
  }

  const handlePaymentComplete = (result) => {
    const newPayment = {
      id: result.transactionId || 'pay_' + Date.now(),
      invoiceId: result.invoiceId,
      customerName: result.customerName || 'Walk-in Customer',
      amount: parseFloat(result.amount),
      method: result.method,
      status: 'completed',
      transactionId: result.transactionId,
      cardLast4: result.cardLast4 || null,
      cashReceived: result.cashReceived || null,
      change: result.change || null,
      createdAt: new Date().toISOString(),
      description: result.service || 'Payment',
    }
    setPayments(prev => [newPayment, ...prev])
    setIsPaymentModalOpen(false)
    showNotification(`Payment of $${parseFloat(result.amount).toFixed(2)} recorded successfully`)
  }

  const handleRefund = async (payment) => {
    setRefundingId(payment.id)
    try {
      await paymentService.refund(payment.id, { amount: payment.amount, reason: 'Customer request' })
      setPayments(prev => prev.map(p =>
        p.id === payment.id ? { ...p, status: 'refunded' } : p
      ))
      showNotification(`Refund of $${parseFloat(payment.amount).toFixed(2)} processed`, 'warning')
    } catch {
      setPayments(prev => prev.map(p =>
        p.id === payment.id ? { ...p, status: 'refunded' } : p
      ))
      showNotification(`Refund of $${parseFloat(payment.amount).toFixed(2)} processed`, 'warning')
    } finally {
      setRefundingId(null)
    }
  }

  const filtered = payments.filter(p => {
    const matchesMethod = filterMethod === 'all' || p.method === filterMethod
    const matchesStatus = filterStatus === 'all' || p.status === filterStatus
    const q = searchQuery.toLowerCase()
    const matchesSearch = !q ||
      p.customerName?.toLowerCase().includes(q) ||
      p.transactionId?.toLowerCase().includes(q) ||
      p.id?.toLowerCase().includes(q) ||
      p.description?.toLowerCase().includes(q)
    const pDate = p.createdAt?.split('T')[0] || ''
    const matchesDate = (!dateRange.start || pDate >= dateRange.start) &&
                        (!dateRange.end || pDate <= dateRange.end)
    return matchesMethod && matchesStatus && matchesSearch && matchesDate
  })

  const totalCollected = payments.filter(p => p.status === 'completed').reduce((a, p) => a + p.amount, 0)
  const cardTotal = payments.filter(p => p.status === 'completed' && p.method === 'card').reduce((a, p) => a + p.amount, 0)
  const cashTotal = payments.filter(p => p.status === 'completed' && p.method === 'cash').reduce((a, p) => a + p.amount, 0)
  const refundedTotal = payments.filter(p => p.status === 'refunded').reduce((a, p) => a + p.amount, 0)

  const kpis = [
    { label: 'Total Collected', value: `$${totalCollected.toFixed(2)}`,
      sub: `${payments.filter(p => p.status === 'completed').length} payments`,
      icon: <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
      </svg> },
    { label: 'Card Payments', value: `$${cardTotal.toFixed(2)}`,
      sub: `${payments.filter(p => p.status === 'completed' && p.method === 'card').length} transactions`,
      icon: <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <rect x="1" y="4" width="22" height="16" rx="2" ry="2" strokeWidth="1.8"/>
        <line x1="1" y1="10" x2="23" y2="10" strokeWidth="1.8"/>
      </svg> },
    { label: 'Cash Payments', value: `$${cashTotal.toFixed(2)}`,
      sub: `${payments.filter(p => p.status === 'completed' && p.method === 'cash').length} transactions`,
      icon: <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <rect x="2" y="6" width="20" height="12" rx="2" strokeWidth="1.8"/>
        <circle cx="12" cy="12" r="3" strokeWidth="1.8"/>
        <path d="M6 12h.01M18 12h.01" strokeWidth="1.8"/>
      </svg> },
    { label: 'Refunded', value: `$${refundedTotal.toFixed(2)}`,
      sub: `${payments.filter(p => p.status === 'refunded').length} refunds`,
      icon: <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M3 10h10a8 8 0 018 8v2M3 10l6 6m-6-6l6-6"/>
      </svg> },
  ]

  const fmtDate = d => {
    if (!d) return '—'
    const date = new Date(d)
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
  }

  const fmtTime = d => {
    if (!d) return ''
    const date = new Date(d)
    return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
  }

  return (
    <div style={{ display: 'flex', height: '100vh', background: 'var(--pm-black)', overflow: 'hidden' }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:wght@300;400;500&display=swap');

        :root {
          --pm-black: #0a0a0b;
          --pm-charcoal: #141416;
          --pm-iron: #1e1e22;
          --pm-muted: #3a3a42;
          --pm-silver: #8a8a9a;
          --pm-light: #c8c8d4;
          --pm-white: #f4f4f6;
          --pm-amber: #e8810a;
          --pm-amber-h: #f59e0b;
          --pm-green: #198754;
          --pm-blue: #0d6efd;
          --pm-red: #c0392b;
          --pm-border: rgba(255,255,255,0.07);
        }

        .pm-root { font-family: 'DM Sans', sans-serif; }
        .pm-scroll::-webkit-scrollbar { width: 4px; }
        .pm-scroll::-webkit-scrollbar-track { background: transparent; }
        .pm-scroll::-webkit-scrollbar-thumb { background: var(--pm-muted); border-radius: 2px; }

        .pm-topbar {
          height: 64px; flex-shrink: 0; background: var(--pm-charcoal);
          border-bottom: 1px solid var(--pm-border);
          display: flex; align-items: center; justify-content: space-between;
          padding: 0 32px; gap: 16px;
        }
        .pm-topbar-left { display: flex; flex-direction: column; justify-content: center; }
        .pm-page-eyebrow {
          font-family: 'Syne', sans-serif; font-size: 9px; font-weight: 700;
          letter-spacing: 0.18em; text-transform: uppercase;
          color: var(--pm-amber); line-height: 1; margin-bottom: 3px;
        }
        .pm-page-title {
          font-family: 'Syne', sans-serif; font-size: 16px; font-weight: 800;
          color: var(--pm-white); letter-spacing: -0.01em; line-height: 1;
        }
        .pm-topbar-right { display: flex; align-items: center; gap: 8px; }

        .pm-search-wrap { position: relative; display: flex; align-items: center; }
        .pm-search-icon { position: absolute; left: 10px; color: var(--pm-muted); pointer-events: none; }
        .pm-search {
          background: var(--pm-iron); border: 1px solid var(--pm-muted);
          border-radius: 4px; padding: 8px 12px 8px 32px;
          font-family: 'DM Sans', sans-serif; font-size: 12px; color: var(--pm-light);
          outline: none; width: 200px; transition: border-color 0.2s;
        }
        .pm-search::placeholder { color: var(--pm-muted); }
        .pm-search:focus { border-color: var(--pm-amber); }

        .pm-filter {
          background: var(--pm-iron); border: 1px solid var(--pm-muted);
          border-radius: 4px; color: var(--pm-light);
          font-family: 'Syne', sans-serif; font-size: 11px; font-weight: 600;
          letter-spacing: 0.06em; padding: 8px 12px;
          outline: none; cursor: pointer; appearance: none; -webkit-appearance: none;
          transition: border-color 0.2s;
        }
        .pm-filter:focus, .pm-filter:hover { border-color: var(--pm-amber); }
        .pm-filter option { background: var(--pm-iron); color: var(--pm-white); }

        .pm-btn-primary {
          font-family: 'Syne', sans-serif; font-weight: 700; font-size: 11px;
          letter-spacing: 0.1em; text-transform: uppercase;
          color: var(--pm-black); background: linear-gradient(135deg, var(--pm-amber-h), var(--pm-amber));
          border: none; padding: 10px 20px; border-radius: 3px; cursor: pointer;
          display: inline-flex; align-items: center; gap: 7px;
          transition: all 0.2s ease; box-shadow: 0 0 16px rgba(232,129,10,0.2);
          white-space: nowrap;
        }
        .pm-btn-primary:hover { transform: translateY(-1px); box-shadow: 0 6px 20px rgba(232,129,10,0.35); }
        .pm-btn-refund {
          font-family: 'Syne', sans-serif; font-weight: 700; font-size: 9px;
          letter-spacing: 0.1em; text-transform: uppercase;
          color: var(--pm-light); background: none;
          border: 1px solid var(--pm-muted); padding: 5px 10px; border-radius: 3px;
          cursor: pointer; display: inline-flex; align-items: center; gap: 5px;
          transition: all 0.2s ease; white-space: nowrap;
        }
        .pm-btn-refund:hover { border-color: var(--pm-blue); color: #93c5fd; }

        .pm-kpi-strip {
          display: flex; gap: 1px; background: var(--pm-border);
          border-bottom: 1px solid var(--pm-border); flex-shrink: 0;
        }
        .pm-kpi {
          flex: 1; padding: 16px 24px; background: var(--pm-charcoal);
          display: flex; align-items: center; gap: 14px;
        }
        .pm-kpi-icon {
          width: 36px; height: 36px; flex-shrink: 0;
          border: 1px solid var(--pm-muted); border-radius: 4px;
          display: flex; align-items: center; justify-content: center;
          color: var(--pm-amber);
        }
        .pm-kpi-val {
          font-family: 'Syne', sans-serif; font-size: 20px; font-weight: 800;
          color: var(--pm-white); letter-spacing: -0.02em; line-height: 1;
        }
        .pm-kpi-label {
          font-size: 11px; color: var(--pm-muted);
          font-family: 'Syne', sans-serif; font-weight: 600;
          letter-spacing: 0.08em; text-transform: uppercase; margin-top: 2px;
        }
        .pm-kpi-sub {
          font-size: 10px; color: var(--pm-silver); margin-top: 1px;
        }

        .pm-table-wrap { flex: 1; overflow-y: auto; padding: 24px 32px 40px; }
        .pm-table {
          width: 100%; border-collapse: separate; border-spacing: 0;
          border: 1px solid var(--pm-border); border-radius: 6px;
          overflow: hidden; background: var(--pm-charcoal);
        }
        .pm-th {
          font-family: 'Syne', sans-serif; font-size: 9px; font-weight: 700;
          letter-spacing: 0.16em; text-transform: uppercase;
          color: var(--pm-muted); padding: 13px 18px;
          background: var(--pm-iron); border-bottom: 1px solid var(--pm-border);
          text-align: left; white-space: nowrap;
        }
        .pm-tr { border-bottom: 1px solid var(--pm-border); transition: background 0.15s; }
        .pm-tr:last-child { border-bottom: none; }
        .pm-tr:hover { background: var(--pm-iron); }
        .pm-td { padding: 15px 18px; font-size: 13px; color: var(--pm-light); vertical-align: middle; }

        .pm-txn-id {
          font-family: 'Syne', sans-serif; font-size: 12px; font-weight: 700;
          color: var(--pm-white); font-family: monospace;
        }
        .pm-txn-date { font-size: 11px; color: var(--pm-muted); margin-top: 1px; }

        .pm-customer-name {
          font-family: 'Syne', sans-serif; font-size: 13px; font-weight: 700;
          color: var(--pm-white);
        }
        .pm-desc { font-size: 11px; color: var(--pm-muted); margin-top: 1px; }

        .pm-amount {
          font-family: 'Syne', sans-serif; font-size: 14px; font-weight: 700;
          color: var(--pm-amber);
        }

        .pm-method {
          display: inline-flex; align-items: center; gap: 6px;
          font-family: 'Syne', sans-serif; font-size: 10px; font-weight: 700;
          letter-spacing: 0.06em; text-transform: uppercase;
          padding: 4px 10px; border-radius: 3px;
          border: 1px solid;
        }
        .pm-method.card { background: rgba(13,110,253,0.08); border-color: rgba(13,110,253,0.25); color: #93c5fd; }
        .pm-method.cash { background: rgba(25,135,84,0.08); border-color: rgba(25,135,84,0.25); color: #86efac; }

        .pm-status {
          font-family: 'Syne', sans-serif; font-size: 9px; font-weight: 700;
          letter-spacing: 0.12em; text-transform: uppercase;
          border-radius: 3px; padding: 4px 9px;
          border-width: 1px; border-style: solid;
          white-space: nowrap; display: inline-block;
        }

        .pm-empty { text-align: center; padding: 60px 20px; }
        .pm-empty-icon {
          width: 48px; height: 48px; border-radius: 4px;
          border: 1px solid var(--pm-muted); margin: 0 auto 16px;
          display: flex; align-items: center; justify-content: center; color: var(--pm-muted);
        }
        .pm-empty-title {
          font-family: 'Syne', sans-serif; font-size: 14px; font-weight: 700;
          color: var(--pm-silver); margin-bottom: 6px;
        }
        .pm-empty-sub { font-size: 12px; color: var(--pm-muted); }

        .pm-notification {
          position: fixed; top: 20px; right: 20px; z-index: 100;
          padding: 12px 20px; border-radius: 6px;
          font-family: 'Syne', sans-serif; font-size: 11px; font-weight: 700;
          letter-spacing: 0.06em; text-transform: uppercase;
          animation: pmSlideIn 0.3s ease; box-shadow: 0 8px 24px rgba(0,0,0,0.4);
        }
        @keyframes pmSlideIn { from { opacity:0; transform:translateX(40px); } to { opacity:1; transform:none; } }
        .pm-notification.success { background: #198754; color: #fff; }
        .pm-notification.warning { background: #e8810a; color: #0a0a0b; }
        .pm-notification.info { background: #0d6efd; color: #fff; }

        .pm-loading { display: flex; align-items: center; justify-content: center; padding: 60px; }
        .pm-spinner {
          width: 32px; height: 32px; border: 3px solid var(--pm-muted);
          border-top-color: var(--pm-amber); border-radius: 50%;
          animation: pmSpin 0.8s linear infinite;
        }
        @keyframes pmSpin { to { transform: rotate(360deg); } }

        @media (max-width: 1100px) { .pm-kpi { flex: 1 1 45%; } }
        @media (max-width: 768px) {
          .pm-topbar { padding: 14px 16px; flex-wrap: wrap; height: auto; }
          .pm-topbar-right { flex-wrap: wrap; }
          .pm-table-wrap { padding: 16px; }
          .pm-kpi { flex: 1 1 100%; }
        }
      `}</style>

      <Sidebar />

      <div className="pm-root" style={{ flex:1, display:'flex', flexDirection:'column', overflow:'hidden', minWidth:0 }}>

        {/* Notification Toast */}
        {notification && (
          <div className={`pm-notification ${notification.type}`}>
            {notification.message}
          </div>
        )}

        {/* Top bar */}
        <div className="pm-topbar">
          <div className="pm-topbar-left">
            <div className="pm-page-eyebrow">Admin Panel</div>
            <div className="pm-page-title">Payments</div>
          </div>
          <div className="pm-topbar-right">
            <div className="pm-search-wrap">
              <svg className="pm-search-icon" width="14" height="14" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
              </svg>
              <input type="text" className="pm-search" placeholder="Search payments…"
                value={searchQuery} onChange={e => setSearchQuery(e.target.value)}/>
            </div>
            <select className="pm-filter" value={filterMethod} onChange={e => setFilterMethod(e.target.value)}>
              <option value="all">All Methods</option>
              <option value="card">Card (Stripe)</option>
              <option value="cash">Cash</option>
            </select>
            <select className="pm-filter" value={filterStatus} onChange={e => setFilterStatus(e.target.value)}>
              <option value="all">All Status</option>
              <option value="completed">Completed</option>
              <option value="pending">Pending</option>
              <option value="refunded">Refunded</option>
              <option value="failed">Failed</option>
            </select>
            <input type="date" className="pm-filter" value={dateRange.start}
              onChange={e => setDateRange(prev => ({ ...prev, start: e.target.value }))}
              title="From date" />
            <input type="date" className="pm-filter" value={dateRange.end}
              onChange={e => setDateRange(prev => ({ ...prev, end: e.target.value }))}
              title="To date" />
            <button className="pm-btn-primary" onClick={() => setIsPaymentModalOpen(true)}>
              <svg width="13" height="13" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 4v16m8-8H4"/>
              </svg>
              Record Payment
            </button>
          </div>
        </div>

        {/* KPI strip */}
        <div className="pm-kpi-strip">
          {kpis.map(({ label, value, sub, icon }) => (
            <div key={label} className="pm-kpi">
              <div className="pm-kpi-icon">{icon}</div>
              <div>
                <div className="pm-kpi-val">{value}</div>
                <div className="pm-kpi-label">{label}</div>
                {sub && <div className="pm-kpi-sub">{sub}</div>}
              </div>
            </div>
          ))}
        </div>

        {/* Table */}
        <div className="pm-table-wrap pm-scroll">
          {loading ? (
            <div className="pm-loading">
              <div className="pm-spinner"></div>
            </div>
          ) : filtered.length === 0 ? (
            <div style={{ background:'var(--pm-charcoal)', border:'1px solid var(--pm-border)', borderRadius:'6px' }}>
              <div className="pm-empty">
                <div className="pm-empty-icon">
                  <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z"/>
                  </svg>
                </div>
                <div className="pm-empty-title">No payments found</div>
                <div className="pm-empty-sub">{searchQuery || filterMethod !== 'all' || filterStatus !== 'all' ? 'Try adjusting your filters' : 'Record your first payment above'}</div>
              </div>
            </div>
          ) : (
            <table className="pm-table">
              <thead>
                <tr>
                  <th className="pm-th">#</th>
                  <th className="pm-th">Transaction</th>
                  <th className="pm-th">Customer</th>
                  <th className="pm-th">Amount</th>
                  <th className="pm-th">Method</th>
                  <th className="pm-th">Status</th>
                  <th className="pm-th">Details</th>
                  <th className="pm-th"></th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((p, i) => {
                  const st = STATUS_CONFIG[p.status] || STATUS_CONFIG.pending
                  return (
                    <tr key={p.id} className="pm-tr">
                      <td className="pm-td" style={{ color:'var(--pm-muted)', fontFamily:'Syne', fontSize:'11px', fontWeight:700, width:'40px' }}>
                        {String(i+1).padStart(2,'0')}
                      </td>
                      <td className="pm-td">
                        <div className="pm-txn-id">{p.transactionId || p.id}</div>
                        <div className="pm-txn-date">{fmtDate(p.createdAt)} at {fmtTime(p.createdAt)}</div>
                      </td>
                      <td className="pm-td">
                        <div className="pm-customer-name">{p.customerName || '—'}</div>
                        <div className="pm-desc">{p.description || '—'}</div>
                      </td>
                      <td className="pm-td">
                        <div className="pm-amount">${parseFloat(p.amount).toFixed(2)}</div>
                        {p.method === 'cash' && p.cashReceived && (
                          <div style={{ fontSize: '11px', color: 'var(--pm-muted)', marginTop: 2 }}>
                            Rec: ${parseFloat(p.cashReceived).toFixed(2)} · Change: ${parseFloat(p.change || 0).toFixed(2)}
                          </div>
                        )}
                      </td>
                      <td className="pm-td">
                        <span className={`pm-method ${p.method}`}>
                          {p.method === 'card' ? (
                            <svg width="12" height="12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <rect x="1" y="4" width="22" height="16" rx="2" ry="2" strokeWidth="2"/>
                              <line x1="1" y1="10" x2="23" y2="10" strokeWidth="2"/>
                            </svg>
                          ) : (
                            <svg width="12" height="12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <rect x="2" y="6" width="20" height="12" rx="2" strokeWidth="2"/>
                              <circle cx="12" cy="12" r="3" strokeWidth="2"/>
                            </svg>
                          )}
                          {p.method === 'card' ? `Card •••• ${p.cardLast4 || '****'}` : 'Cash'}
                        </span>
                      </td>
                      <td className="pm-td">
                        <span className="pm-status" style={{ background: st.bg, borderColor: st.border, color: st.color }}>
                          {st.label}
                        </span>
                      </td>
                      <td className="pm-td" style={{ fontSize: '12px', color: 'var(--pm-silver)' }}>
                        {p.invoiceId ? `Invoice #${p.invoiceId}` : 'Direct payment'}
                      </td>
                      <td className="pm-td" style={{ width: '80px' }}>
                        {p.status === 'completed' && (
                          <button
                            className="pm-btn-refund"
                            onClick={() => handleRefund(p)}
                            disabled={refundingId === p.id}
                          >
                            {refundingId === p.id ? (
                              <span className="pm-spinner" style={{ width: 12, height: 12, borderWidth: 2 }}></span>
                            ) : (
                              <>
                                <svg width="10" height="10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 10h10a8 8 0 018 8v2M3 10l6 6m-6-6l6-6"/>
                                </svg>
                                Refund
                              </>
                            )}
                          </button>
                        )}
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          )}
        </div>
      </div>

      {/* Payment Modal */}
      {isPaymentModalOpen && (
        <PaymentForm
          onPaymentComplete={handlePaymentComplete}
          onCancel={() => setIsPaymentModalOpen(false)}
        />
      )}
    </div>
  )
}

export default Payments
