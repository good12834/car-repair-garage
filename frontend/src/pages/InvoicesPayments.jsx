import React, { useState, useEffect } from 'react'
import Sidebar from '../components/layout/Sidebar'
import PaymentForm from '../components/PaymentForm'
import invoiceService from '../services/invoiceService'
import paymentService from '../services/paymentService'
import { useAuth } from '../contexts/AuthContext'

const INVOICE_STATUS = {
  paid:     { label: 'Paid',     bg: 'rgba(34,197,94,0.1)',   border: 'rgba(34,197,94,0.3)',   color: '#86efac' },
  pending:  { label: 'Pending',  bg: 'rgba(245,158,11,0.1)', border: 'rgba(245,158,11,0.3)',  color: '#fbbf24' },
  overdue:  { label: 'Overdue',  bg: 'rgba(192,57,43,0.1)',  border: 'rgba(192,57,43,0.25)', color: '#f87171' },
  draft:    { label: 'Draft',    bg: 'rgba(138,138,154,0.1)',border: 'rgba(138,138,154,0.3)',color: '#8a8a9a' },
}

const PAYMENT_STATUS = {
  completed: { label: 'Completed', bg: 'rgba(34,197,94,0.1)',   border: 'rgba(34,197,94,0.3)',   color: '#86efac' },
  pending:   { label: 'Pending',   bg: 'rgba(245,158,11,0.1)', border: 'rgba(245,158,11,0.3)',  color: '#fbbf24' },
  refunded:  { label: 'Refunded',  bg: 'rgba(13,110,253,0.1)', border: 'rgba(13,110,253,0.3)', color: '#93c5fd' },
  failed:    { label: 'Failed',    bg: 'rgba(192,57,43,0.1)',  border: 'rgba(192,57,43,0.25)', color: '#f87171' },
}

const InvoicesPayments = () => {
  const { user } = useAuth()
  const [activeTab, setActiveTab] = useState('invoices')
  const [invoices, setInvoices] = useState([])
  const [payments, setPayments] = useState([])
  const [loading, setLoading] = useState(true)
  const [payingInvoice, setPayingInvoice] = useState(null)
  const [notification, setNotification] = useState(null)

  useEffect(() => {
    loadData()
  }, [])

  const showNotification = (message, type = 'success') => {
    setNotification({ message, type })
    setTimeout(() => setNotification(null), 3500)
  }

  const loadData = async () => {
    setLoading(true)
    try {
      const [invoiceData, paymentData] = await Promise.all([
        invoiceService.getByCustomer(user?.id || 3),
        paymentService.getByCustomer(user?.id || 3)
      ])
      setInvoices(Array.isArray(invoiceData) ? invoiceData : [])
      setPayments(Array.isArray(paymentData) ? paymentData : [])
    } catch {
      setInvoices([
        { id: 1, appointmentId: 101, customerName: user?.name || 'Customer', customerEmail: user?.email || '',
          totalAmount: 149.99, taxAmount: 11.25, discountAmount: 0, paymentStatus: 'paid',
          notes: 'Brake pad replacement and rotor resurfacing', createdAt: '2024-01-15', dueDate: '2024-01-22' },
        { id: 2, appointmentId: 102, customerName: user?.name || 'Customer', customerEmail: user?.email || '',
          totalAmount: 49.99, taxAmount: 3.75, discountAmount: 5.00, paymentStatus: 'pending',
          notes: 'Oil change and filter replacement', createdAt: '2024-02-10', dueDate: '2024-02-17' },
        { id: 3, appointmentId: 103, customerName: user?.name || 'Customer', customerEmail: user?.email || '',
          totalAmount: 299.99, taxAmount: 22.50, discountAmount: 15.00, paymentStatus: 'overdue',
          notes: 'Engine diagnostic and spark plug replacement', createdAt: '2024-02-20', dueDate: '2024-02-27' },
      ])
      setPayments([
        { id: 'pay_001', invoiceId: 1, amount: 149.99, method: 'card', status: 'completed',
          transactionId: 'TXN_1697389200000', cardLast4: '4242', createdAt: '2024-01-15T10:30:00',
          description: 'Brake pad replacement and rotor resurfacing' },
        { id: 'pay_002', invoiceId: 2, amount: 49.99, method: 'cash', status: 'pending',
          transactionId: 'CASH_1697475600000', cashReceived: 50.00, change: 0.01, createdAt: '2024-02-10T14:20:00',
          description: 'Oil change and filter replacement' },
      ])
    } finally {
      setLoading(false)
    }
  }

  const handlePaymentComplete = (result) => {
    if (payingInvoice) {
      setInvoices(prev => prev.map(inv =>
        inv.id === payingInvoice.id ? { ...inv, paymentStatus: 'paid' } : inv
      ))
      const methodLabel = result.method === 'card' ? `Card ending in ${result.cardLast4 || '****'}` : `Cash (change: $${result.change || '0.00'})`
      showNotification(`Payment of $${parseFloat(result.amount).toFixed(2)} successful via ${methodLabel}`)
    }
    setPayingInvoice(null)
  }

  const handleDownloadPDF = async (invoice) => {
    try {
      await invoiceService.generatePDF(invoice.id)
      showNotification('Invoice PDF downloaded')
    } catch {
      showNotification('Invoice PDF generated (simulated)', 'info')
    }
  }

  const tabs = [
    { id: 'invoices', label: 'Invoices' },
    { id: 'payments', label: 'Payment History' },
  ]

  const totalDue = invoices.filter(i => i.paymentStatus === 'pending' || i.paymentStatus === 'overdue').reduce((a, i) => a + i.totalAmount, 0)
  const totalPaid = invoices.filter(i => i.paymentStatus === 'paid').reduce((a, i) => a + i.totalAmount, 0)
  const totalPaidPayments = payments.filter(p => p.status === 'completed').reduce((a, p) => a + p.amount, 0)

  const fmtDate = d => {
    if (!d) return '—'
    const [y, mo, day] = d.split('-')
    const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec']
    return `${months[parseInt(mo)-1]} ${parseInt(day)}, ${y}`
  }

  const fmtDateTime = d => {
    if (!d) return '—'
    const date = new Date(d)
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit' })
  }

  return (
    <div style={{ display: 'flex', height: '100vh', background: '#0a0a0b', overflow: 'hidden' }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:wght@300;400;500&display=swap');
        .ip { font-family: 'DM Sans', sans-serif; }
        .ip-scroll::-webkit-scrollbar { width: 4px; }
        .ip-scroll::-webkit-scrollbar-track { background: transparent; }
        .ip-scroll::-webkit-scrollbar-thumb { background: #3a3a42; border-radius: 2px; }
        .ip-notification { position: fixed; top: 20px; right: 20px; z-index: 100; padding: 12px 20px; border-radius: 8px; font-family: 'Syne', sans-serif; font-size: 11px; font-weight: 700; letter-spacing: 0.06em; text-transform: uppercase; animation: ipSlideIn 0.3s ease; box-shadow: 0 8px 24px rgba(0,0,0,0.4); }
        .ip-notification.success { background: #198754; color: #fff; }
        .ip-notification.info { background: #0d6efd; color: #fff; }
        @keyframes ipSlideIn { from { opacity:0; transform:translateX(40px); } to { opacity:1; transform:none; } }
        @keyframes ipSpin { to { transform: rotate(360deg); } }
      `}</style>

      <Sidebar />

      <div className="ip" style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden', minWidth: 0 }}>

        {/* Notification */}
        {notification && (
          <div className={`ip-notification ${notification.type}`}>{notification.message}</div>
        )}

        {/* Page Header */}
        <div style={{ background: '#141416', borderBottom: '1px solid rgba(255,255,255,0.07)', padding: '32px 40px 28px', flexShrink: 0 }}>
          <div style={{ maxWidth: 1280, margin: '0 auto' }}>
            <div style={{ fontFamily: "'Syne', sans-serif", fontSize: '10px', fontWeight: 700, letterSpacing: '0.18em', textTransform: 'uppercase', color: '#e8810a', marginBottom: 8, display: 'flex', alignItems: 'center', gap: 10 }}>
              <span style={{ width: 20, height: 1, background: '#e8810a', display: 'inline-block' }}></span>
              Customer Portal
            </div>
            <h1 style={{ fontFamily: "'Syne', sans-serif", fontSize: 'clamp(24px, 3vw, 36px)', fontWeight: 800, letterSpacing: '-0.03em', color: '#f4f4f6', margin: 0, lineHeight: 1 }}>
              Invoices & <span style={{ color: '#e8810a' }}>Payments</span>
            </h1>
            <p style={{ fontSize: '13px', color: '#8a8a9a', margin: '6px 0 0' }}>View your invoices and payment history</p>
          </div>
        </div>

        {/* Content */}
        <div className="ip-scroll" style={{ flex: 1, overflowY: auto, padding: '32px 0 60px' }}>
          <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 40px' }}>

            {/* KPI Cards */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 1, background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 8, overflow: 'hidden', marginBottom: 28 }}>
              <div style={{ background: '#141416', padding: '24px 28px', position: 'relative' }}>
                <div style={{ fontFamily: "'Syne', sans-serif", fontSize: '10px', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#3a3a42', marginBottom: 8 }}>Total Invoices</div>
                <div style={{ fontFamily: "'Syne', sans-serif", fontSize: '32px', fontWeight: 800, color: '#f4f4f6', letterSpacing: '-0.03em' }}>{invoices.length}</div>
                <div style={{ position: 'absolute', top: 24, right: 24, width: 40, height: 40, border: '1px solid #3a3a42', borderRadius: 6, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#e8810a' }}>
                  <svg width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/></svg>
                </div>
              </div>
              <div style={{ background: '#141416', padding: '24px 28px', position: 'relative' }}>
                <div style={{ fontFamily: "'Syne', sans-serif", fontSize: '10px', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#3a3a42', marginBottom: 8 }}>Amount Due</div>
                <div style={{ fontFamily: "'Syne', sans-serif", fontSize: '32px', fontWeight: 800, color: '#fbbf24', letterSpacing: '-0.03em' }}>${totalDue.toFixed(2)}</div>
                <div style={{ position: 'absolute', top: 24, right: 24, width: 40, height: 40, border: '1px solid #3a3a42', borderRadius: 6, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fbbf24' }}>
                  <svg width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
                </div>
              </div>
              <div style={{ background: '#141416', padding: '24px 28px', position: 'relative' }}>
                <div style={{ fontFamily: "'Syne', sans-serif", fontSize: '10px', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#3a3a42', marginBottom: 8 }}>Total Paid</div>
                <div style={{ fontFamily: "'Syne', sans-serif", fontSize: '32px', fontWeight: 800, color: '#86efac', letterSpacing: '-0.03em' }}>${totalPaid.toFixed(2)}</div>
                <div style={{ position: 'absolute', top: 24, right: 24, width: 40, height: 40, border: '1px solid #3a3a42', borderRadius: 6, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#86efac' }}>
                  <svg width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
                </div>
              </div>
            </div>

            {/* Tabs */}
            <div style={{ display: 'flex', gap: 4, marginBottom: 20 }}>
              {tabs.map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  style={{
                    fontFamily: "'Syne', sans-serif",
                    fontSize: '11px',
                    fontWeight: 700,
                    letterSpacing: '0.08em',
                    textTransform: 'uppercase',
                    padding: '8px 18px',
                    borderRadius: 4,
                    border: activeTab === tab.id ? '1px solid #e8810a' : '1px solid #3a3a42',
                    background: activeTab === tab.id ? 'rgba(232,129,10,0.1)' : 'transparent',
                    color: activeTab === tab.id ? '#e8810a' : '#8a8a9a',
                    cursor: 'pointer',
                    transition: 'all 0.2s',
                  }}
                >
                  {tab.label}
                  <span style={{
                    marginLeft: 6, fontSize: '9px', padding: '1px 6px', borderRadius: 3,
                    background: activeTab === tab.id ? 'rgba(232,129,10,0.2)' : 'rgba(255,255,255,0.08)',
                  }}>
                    {tab.id === 'invoices' ? invoices.length : payments.length}
                  </span>
                </button>
              ))}
            </div>

            {/* Tab Content */}
            {activeTab === 'invoices' ? (
              /* Invoices Tab */
              loading ? (
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 80 }}>
                  <div style={{ textAlign: 'center' }}>
                    <div style={{ width: 36, height: 36, margin: '0 auto 16px', border: '3px solid #3a3a42', borderTopColor: '#e8810a', borderRadius: '50%', animation: 'ipSpin 0.8s linear infinite' }}></div>
                    <p style={{ color: '#8a8a9a', fontSize: '13px' }}>Loading invoices...</p>
                  </div>
                </div>
              ) : invoices.length === 0 ? (
                <div style={{ background: '#141416', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 8, padding: 60, textAlign: 'center' }}>
                  <div style={{ width: 48, height: 48, borderRadius: 6, border: '1px solid #3a3a42', margin: '0 auto 16px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#3a3a42' }}>
                    <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/></svg>
                  </div>
                  <div style={{ fontFamily: "'Syne', sans-serif", fontSize: '14px', fontWeight: 700, color: '#8a8a9a', marginBottom: 6 }}>No invoices found</div>
                  <div style={{ fontSize: '12px', color: '#3a3a42' }}>Your invoices will appear here</div>
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                  {invoices.map(inv => {
                    const st = INVOICE_STATUS[inv.paymentStatus] || INVOICE_STATUS.pending
                    const isUnpaid = inv.paymentStatus === 'pending' || inv.paymentStatus === 'overdue'
                    return (
                      <div
                        key={inv.id}
                        style={{
                          background: '#141416',
                          border: `1px solid ${inv.paymentStatus === 'overdue' ? 'rgba(192,57,43,0.2)' : 'rgba(255,255,255,0.07)'}`,
                          borderRadius: 8,
                          overflow: 'hidden',
                          transition: 'all 0.2s',
                        }}
                      >
                        <div style={{ padding: '20px 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16, flexWrap: 'wrap' }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: 16, flex: 1, minWidth: 200 }}>
                            <div style={{
                              width: 44, height: 48, borderRadius: 6,
                              background: isUnpaid ? 'rgba(245,158,11,0.08)' : 'rgba(34,197,94,0.08)',
                              border: `1px solid ${isUnpaid ? 'rgba(245,158,11,0.2)' : 'rgba(34,197,94,0.2)'}`,
                              display: 'flex', alignItems: 'center', justifyContent: 'center',
                              flexShrink: 0,
                            }}>
                              {isUnpaid ? (
                                <svg width="20" height="20" fill="none" stroke="#fbbf24" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
                              ) : (
                                <svg width="20" height="20" fill="none" stroke="#86efac" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
                              )}
                            </div>
                            <div>
                              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 3 }}>
                                <span style={{ fontFamily: "'Syne', sans-serif", fontSize: '15px', fontWeight: 800, color: '#f4f4f6' }}>
                                  INV-{String(inv.id).padStart(4, '0')}
                                </span>
                                <span style={{
                                  fontFamily: "'Syne', sans-serif", fontSize: '9px', fontWeight: 700,
                                  letterSpacing: '0.12em', textTransform: 'uppercase',
                                  borderRadius: 3, padding: '3px 8px',
                                  background: st.bg, borderColor: st.border, color: st.color,
                                  border: '1px solid',
                                }}>
                                  {st.label}
                                </span>
                              </div>
                              <div style={{ fontSize: '13px', color: '#c8c8d4' }}>{inv.notes}</div>
                              <div style={{ fontSize: '11px', color: '#3a3a42', marginTop: 3 }}>
                                {fmtDate(inv.createdAt)} · Due: {fmtDate(inv.dueDate)}
                              </div>
                            </div>
                          </div>
                          <div style={{ display: 'flex', alignItems: 'center', gap: 16, flexShrink: 0 }}>
                            <div style={{ textAlign: 'right' }}>
                              <div style={{ fontFamily: "'Syne', sans-serif", fontSize: '20px', fontWeight: 800, color: '#e8810a' }}>
                                ${parseFloat(inv.totalAmount).toFixed(2)}
                              </div>
                              {inv.taxAmount > 0 && (
                                <div style={{ fontSize: '10px', color: '#3a3a42' }}>Tax: ${parseFloat(inv.taxAmount).toFixed(2)}</div>
                              )}
                              {inv.discountAmount > 0 && (
                                <div style={{ fontSize: '10px', color: '#86efac' }}>-${parseFloat(inv.discountAmount).toFixed(2)} off</div>
                              )}
                            </div>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                              {isUnpaid && (
                                <button
                                  onClick={() => setPayingInvoice(inv)}
                                  style={{
                                    fontFamily: "'Syne', sans-serif", fontSize: '10px', fontWeight: 700,
                                    letterSpacing: '0.1em', textTransform: 'uppercase',
                                    color: '#0a0a0b',
                                    background: 'linear-gradient(135deg, #198754, #146c43)',
                                    border: 'none', padding: '8px 16px', borderRadius: 4,
                                    cursor: 'pointer', whiteSpace: 'nowrap',
                                    display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 5,
                                    transition: 'all 0.2s',
                                  }}
                                >
                                  <svg width="12" height="12" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z"/></svg>
                                  Pay Now
                                </button>
                              )}
                              <button
                                onClick={() => handleDownloadPDF(inv)}
                                style={{
                                  fontFamily: "'Syne', sans-serif", fontSize: '10px', fontWeight: 700,
                                  letterSpacing: '0.1em', textTransform: 'uppercase',
                                  color: '#8a8a9a', background: 'transparent',
                                  border: '1px solid #3a3a42', padding: '6px 14px', borderRadius: 4,
                                  cursor: 'pointer', whiteSpace: 'nowrap',
                                  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 5,
                                  transition: 'all 0.2s',
                                }}
                              >
                                <svg width="12" height="12" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/></svg>
                                PDF
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    )
                  })}
                </div>
              )
            ) : (
              /* Payments Tab */
              loading ? (
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 80 }}>
                  <div style={{ textAlign: 'center' }}>
                    <div style={{ width: 36, height: 36, margin: '0 auto 16px', border: '3px solid #3a3a42', borderTopColor: '#e8810a', borderRadius: '50%', animation: 'ipSpin 0.8s linear infinite' }}></div>
                    <p style={{ color: '#8a8a9a', fontSize: '13px' }}>Loading payment history...</p>
                  </div>
                </div>
              ) : payments.length === 0 ? (
                <div style={{ background: '#141416', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 8, padding: 60, textAlign: 'center' }}>
                  <div style={{ width: 48, height: 48, borderRadius: 6, border: '1px solid #3a3a42', margin: '0 auto 16px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#3a3a42' }}>
                    <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z"/></svg>
                  </div>
                  <div style={{ fontFamily: "'Syne', sans-serif", fontSize: '14px', fontWeight: 700, color: '#8a8a9a', marginBottom: 6 }}>No payment history</div>
                  <div style={{ fontSize: '12px', color: '#3a3a42' }}>Your payment history will appear here</div>
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                  {payments.map(payment => {
                    const st = PAYMENT_STATUS[payment.status] || PAYMENT_STATUS.pending
                    return (
                      <div
                        key={payment.id}
                        style={{
                          background: '#141416',
                          border: '1px solid rgba(255,255,255,0.07)',
                          borderRadius: 8,
                          overflow: 'hidden',
                          transition: 'all 0.2s',
                        }}
                      >
                        <div style={{ padding: '20px 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16, flexWrap: 'wrap' }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: 16, flex: 1, minWidth: 200 }}>
                            <div style={{
                              width: 44, height: 48, borderRadius: 6,
                              background: payment.status === 'completed' ? 'rgba(34,197,94,0.08)' : 'rgba(245,158,11,0.08)',
                              border: `1px solid ${payment.status === 'completed' ? 'rgba(34,197,94,0.2)' : 'rgba(245,158,11,0.2)'}`,
                              display: 'flex', alignItems: 'center', justifyContent: 'center',
                              flexShrink: 0,
                            }}>
                              {payment.status === 'completed' ? (
                                <svg width="20" height="20" fill="none" stroke="#86efac" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
                              ) : (
                                <svg width="20" height="20" fill="none" stroke="#fbbf24" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
                              )}
                            </div>
                            <div>
                              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 3 }}>
                                <span style={{ fontFamily: "'Syne', sans-serif", fontSize: '15px', fontWeight: 800, color: '#f4f4f6' }}>
                                  {payment.transactionId || payment.id}
                                </span>
                                <span style={{
                                  fontFamily: "'Syne', sans-serif", fontSize: '9px', fontWeight: 700,
                                  letterSpacing: '0.12em', textTransform: 'uppercase',
                                  borderRadius: 3, padding: '3px 8px',
                                  background: st.bg, borderColor: st.border, color: st.color,
                                  border: '1px solid',
                                }}>
                                  {st.label}
                                </span>
                              </div>
                              <div style={{ fontSize: '13px', color: '#c8c8d4' }}>{payment.description}</div>
                              <div style={{ fontSize: '11px', color: '#3a3a42', marginTop: 3 }}>
                                {fmtDateTime(payment.createdAt)}
                              </div>
                            </div>
                          </div>
                          <div style={{ display: 'flex', alignItems: 'center', gap: 16, flexShrink: 0 }}>
                            <div style={{ textAlign: 'right' }}>
                              <div style={{ fontFamily: "'Syne', sans-serif", fontSize: '20px', fontWeight: 800, color: '#e8810a' }}>
                                ${parseFloat(payment.amount).toFixed(2)}
                              </div>
                              <div style={{ fontSize: '11px', color: '#8a8a9a', marginTop: 2 }}>
                                {payment.method === 'card' ? `Card •••• ${payment.cardLast4 || '****'}` : 'Cash'}
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    )
                  })}
                </div>
              )
            )}

            {/* Bottom summary */}
            {(activeTab === 'invoices' && invoices.length > 0) && (
              <div style={{ marginTop: 20, padding: '16px 24px', background: '#141416', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <span style={{ fontFamily: "'Syne', sans-serif", fontSize: '11px', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#3a3a42' }}>
                  Showing {invoices.length} invoice{invoices.length !== 1 ? 's' : ''}
                </span>
                <div style={{ display: 'flex', gap: 24 }}>
                  <div>
                    <span style={{ fontSize: '11px', color: '#3a3a42' }}>Due: </span>
                    <span style={{ fontFamily: "'Syne', sans-serif", fontSize: '14px', fontWeight: 700, color: '#fbbf24' }}>
                      ${invoices.filter(i => i.paymentStatus === 'pending' || i.paymentStatus === 'overdue').reduce((a, i) => a + i.totalAmount, 0).toFixed(2)}
                    </span>
                  </div>
                  <div>
                    <span style={{ fontSize: '11px', color: '#3a3a42' }}>Paid: </span>
                    <span style={{ fontFamily: "'Syne', sans-serif", fontSize: '14px', fontWeight: 700, color: '#86efac' }}>
                      ${invoices.filter(i => i.paymentStatus === 'paid').reduce((a, i) => a + i.totalAmount, 0).toFixed(2)}
                    </span>
                  </div>
                </div>
              </div>
            )}

            {(activeTab === 'payments' && payments.length > 0) && (
              <div style={{ marginTop: 20, padding: '16px 24px', background: '#141416', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <span style={{ fontFamily: "'Syne', sans-serif", fontSize: '11px', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#3a3a42' }}>
                  Showing {payments.length} payment{payments.length !== 1 ? 's' : ''}
                </span>
                <div>
                  <span style={{ fontSize: '11px', color: '#3a3a42' }}>Total: </span>
                  <span style={{ fontFamily: "'Syne', sans-serif", fontSize: '14px', fontWeight: 700, color: '#86efac' }}>
                    ${payments.filter(p => p.status === 'completed').reduce((a, p) => a + p.amount, 0).toFixed(2)}
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Payment Modal */}
      {payingInvoice && (
        <PaymentForm
          amount={payingInvoice.totalAmount}
          service={payingInvoice.notes}
          invoiceId={payingInvoice.id}
          customerId={user?.id || 3}
          customerName={user?.name || payingInvoice.customerName}
          onPaymentComplete={handlePaymentComplete}
          onCancel={() => setPayingInvoice(null)}
        />
      )}
    </div>
  )
}

export default InvoicesPayments