import React, { useState, useEffect } from 'react'
import paymentService from '../services/paymentService'
import invoiceService from '../services/invoiceService'

const PAYMENT_METHODS = {
  CARD: 'card',
  CASH: 'cash',
}

const PaymentForm = ({ amount, service, invoiceId, customerId, customerName, onPaymentComplete, onCancel }) => {
  const [paymentMethod, setPaymentMethod] = useState(PAYMENT_METHODS.CARD)
  const [cardNumber, setCardNumber] = useState('')
  const [expiryDate, setExpiryDate] = useState('')
  const [cvv, setCvv] = useState('')
  const [cardName, setCardName] = useState('')
  const [cashReceived, setCashReceived] = useState('')
  const [cashNotes, setCashNotes] = useState('')
  const [isProcessing, setIsProcessing] = useState(false)
  const [error, setError] = useState(null)
  const [stripeConfigured, setStripeConfigured] = useState(true)
  const [invoice, setInvoice] = useState(null)

  const totalAmount = amount || invoice?.totalAmount || 0
  const changeAmount = paymentMethod === PAYMENT_METHODS.CASH && cashReceived
    ? Math.max(0, parseFloat(cashReceived) - parseFloat(totalAmount)).toFixed(2)
    : '0.00'

  useEffect(() => {
    const loadStripeConfig = async () => {
      try {
        const config = await paymentService.getStripeConfig()
        setStripeConfigured(config.configured !== false)
      } catch {
        setStripeConfigured(false)
      }
    }
    loadStripeConfig()
  }, [])

  useEffect(() => {
    const loadInvoice = async () => {
      if (invoiceId) {
        try {
          const data = await invoiceService.getById(invoiceId)
          setInvoice(data)
        } catch (error) {
          // invoice not found or API error, use props instead
          console.warn('Could not load invoice from API, using props:', error.message)
        }
      }
    }
    loadInvoice()
  }, [invoiceId])

  const handleCardPayment = async (e) => {
    e.preventDefault()
    setIsProcessing(true)
    setError(null)

    try {
      const intent = await paymentService.createStripeIntent({
        amount: Math.round(parseFloat(totalAmount) * 100),
        currency: 'usd',
        invoiceId,
        customerId,
        metadata: {
          service: service || invoice?.notes || '',
          customerName: customerName || invoice?.customerName || '',
        },
      })

      const result = await paymentService.processStripePayment({
        amount: Math.round(parseFloat(totalAmount) * 100),
        currency: 'usd',
        cardToken: intent.id,
        description: service || invoice?.notes || 'Car repair service',
        invoiceId,
        customerId,
        metadata: {
          cardLast4: cardNumber.replace(/\s/g, '').slice(-4),
          cardName,
        },
      })

      if (invoiceId) {
        try {
          await invoiceService.updatePaymentStatus(invoiceId, 'paid')
        } catch {
          // Invoice update failed (might be mock data), continue anyway
        }
      }

      onPaymentComplete({
        success: true,
        method: 'card',
        transactionId: result.transactionId || result.id || 'TXN_' + Date.now(),
        amount: totalAmount,
        service: service || invoice?.notes || '',
        cardLast4: cardNumber.replace(/\s/g, '').slice(-4),
        invoiceId,
        customerName: customerName || invoice?.customerName,
      })
    } catch (err) {
      setError(err.message || 'Payment failed. Please try again.')
    } finally {
      setIsProcessing(false)
    }
  }

  const handleCashPayment = async (e) => {
    e.preventDefault()
    const received = parseFloat(cashReceived)
    if (isNaN(received) || received < totalAmount) {
      setError(`Cash received ($${received || 0}) must be at least $${parseFloat(totalAmount).toFixed(2)}`)
      return
    }

    setIsProcessing(true)
    setError(null)

    try {
      const result = await paymentService.processCashPayment({
        amount: parseFloat(totalAmount),
        invoiceId,
        customerId,
        receivedBy: 'Staff',
        notes: cashNotes || `Cash payment for ${service || invoice?.notes || 'service'}`,
      })

      if (invoiceId) {
        try {
          await invoiceService.updatePaymentStatus(invoiceId, 'paid')
        } catch {
          // Invoice update failed (might be mock data), continue anyway
        }
      }

      onPaymentComplete({
        success: true,
        method: 'cash',
        transactionId: result.transactionId || result.id || 'CASH_' + Date.now(),
        amount: totalAmount,
        cashReceived: received,
        change: parseFloat(changeAmount),
        service: service || invoice?.notes || '',
        invoiceId,
        customerName: customerName || invoice?.customerName,
      })
    } catch (err) {
      setError(err.message || 'Cash payment recording failed.')
    } finally {
      setIsProcessing(false)
    }
  }

  const formatCardNumber = (value) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '')
    const matches = v.match(/\d{4,16}/g)
    const match = (matches && matches[0]) || ''
    const parts = []
    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4))
    }
    return parts.length ? parts.join(' ') : v
  }

  const formatExpiryDate = (value) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '')
    if (v.length >= 2) {
      return v.substring(0, 2) + '/' + v.substring(2, 4)
    }
    return v
  }

  const getCardBrand = (num) => {
    const n = num.replace(/\s/g, '')
    if (/^4/.test(n)) return 'Visa'
    if (/^5[1-5]/.test(n) || /^2[2-7]/.test(n)) return 'Mastercard'
    if (/^3[47]/.test(n)) return 'Amex'
    if (/^6(?:011|5)/.test(n)) return 'Discover'
    return null
  }

  const cardBrand = getCardBrand(cardNumber)

  const inputStyle = {
    width: '100%',
    boxSizing: 'border-box',
    background: '#1e1e22',
    border: '1px solid #3a3a42',
    borderRadius: '8px',
    padding: '10px 14px',
    fontFamily: "'DM Sans', sans-serif",
    fontSize: '14px',
    color: '#f4f4f6',
    outline: 'none',
    transition: 'border-color 0.2s',
  }

  const labelStyle = {
    display: 'block',
    fontFamily: "'Syne', sans-serif",
    fontSize: '10px',
    fontWeight: 700,
    letterSpacing: '0.12em',
    textTransform: 'uppercase',
    color: '#8a8a9a',
    marginBottom: '6px',
  }

  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      zIndex: 9999,
      background: 'rgba(0,0,0,0.75)',
      backdropFilter: 'blur(8px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '20px',
      animation: 'pfFadeIn 0.2s ease',
    }}>
      <div style={{
        background: '#1e1e22',
        border: '1px solid rgba(255,255,255,0.07)',
        borderRadius: '16px',
        boxShadow: '0 24px 80px rgba(0,0,0,0.7)',
        width: '100%',
        maxWidth: '560px',
        maxHeight: '90vh',
        overflowY: 'auto',
        animation: 'pfSlideUp 0.25s ease',
      }}>
        {/* Header */}
        <div style={{
          background: 'linear-gradient(135deg, #1a1a2e, #16213e)',
          borderBottom: '1px solid rgba(255,255,255,0.07)',
          padding: '24px 28px',
          borderRadius: '16px 16px 0 0',
          display: 'flex',
          alignItems: 'flex-start',
          justifyContent: 'space-between',
        }}>
          <div>
            <h2 style={{ margin: 0, fontFamily: "'Syne', sans-serif", fontSize: '20px', fontWeight: 800, color: '#f4f4f6' }}>
              Complete Payment
            </h2>
            <p style={{ margin: '4px 0 0', fontSize: '13px', color: 'rgba(255,255,255,0.5)' }}>
              {invoice ? `Invoice #INV-${String(invoice.id).padStart(4, '0')}` : 'Secure payment processing'}
            </p>
          </div>
          <button
            onClick={onCancel}
            style={{
              width: 36, height: 36, flexShrink: 0,
              border: '1px solid rgba(255,255,255,0.15)',
              borderRadius: '8px', background: 'rgba(255,255,255,0.05)',
              color: '#8a8a9a', cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              transition: 'all 0.15s',
            }}
          >
            <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"/>
            </svg>
          </button>
        </div>

        {/* Body */}
        <div style={{ padding: '28px' }}>

          {/* Order Summary */}
          <div style={{
            background: 'rgba(255,255,255,0.03)',
            border: '1px solid rgba(255,255,255,0.07)',
            borderRadius: '12px',
            padding: '20px',
            marginBottom: '24px',
          }}>
            <h3 style={{
              margin: '0 0 12px',
              fontFamily: "'Syne', sans-serif",
              fontSize: '11px',
              fontWeight: 700,
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              color: '#8a8a9a',
            }}>Order Summary</h3>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
              <span style={{ fontSize: '14px', color: '#8a8a9a' }}>Service:</span>
              <span style={{ fontSize: '14px', fontWeight: 600, color: '#f4f4f6' }}>{service || invoice?.notes || '—'}</span>
            </div>
            {invoice && (
              <>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                  <span style={{ fontSize: '14px', color: '#8a8a9a' }}>Customer:</span>
                  <span style={{ fontSize: '14px', color: '#c8c8d4' }}>{invoice.customerName}</span>
                </div>
                {invoice.taxAmount > 0 && (
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                    <span style={{ fontSize: '14px', color: '#8a8a9a' }}>Tax:</span>
                    <span style={{ fontSize: '14px', color: '#c8c8d4' }}>${parseFloat(invoice.taxAmount).toFixed(2)}</span>
                  </div>
                )}
                {invoice.discountAmount > 0 && (
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                    <span style={{ fontSize: '14px', color: '#8a8a9a' }}>Discount:</span>
                    <span style={{ fontSize: '14px', color: '#86efac' }}>-${parseFloat(invoice.discountAmount).toFixed(2)}</span>
                  </div>
                )}
              </>
            )}
            <div style={{ borderTop: '1px solid rgba(255,255,255,0.07)', margin: '12px 0' }}></div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontWeight: 700, fontSize: '15px', color: '#f4f4f6' }}>Total Amount:</span>
              <span style={{ fontWeight: 700, fontSize: '22px', color: '#e8810a' }}>${parseFloat(totalAmount).toFixed(2)}</span>
            </div>
          </div>

          {/* Error */}
          {error && (
            <div style={{
              background: 'rgba(192,57,43,0.1)',
              border: '1px solid rgba(192,57,43,0.25)',
              borderRadius: '8px',
              padding: '12px 16px',
              marginBottom: '20px',
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              fontSize: '13px',
              color: '#f87171',
            }}>
              <svg width="16" height="16" fill="currentColor" viewBox="0 0 16 16" style={{ flexShrink: 0 }}>
                <path d="M8 0a8 8 0 100 16A8 8 0 008 0zm0 12a1 1 0 110-2 1 1 0 010 2zm0-3a1 1 0 01-1-1V4a1 1 0 012 0v4a1 1 0 01-1 1z"/>
              </svg>
              {error}
              <button onClick={() => setError(null)} style={{ marginLeft: 'auto', background: 'none', border: 'none', color: '#f87171', cursor: 'pointer', fontSize: '16px', padding: 0 }}>×</button>
            </div>
          )}

          {/* Payment Method Selection */}
          <div style={{ marginBottom: '24px' }}>
            <label style={labelStyle}>Payment Method</label>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
              {/* Card Option */}
              <div
                onClick={() => { setPaymentMethod(PAYMENT_METHODS.CARD); setError(null) }}
                style={{
                  border: paymentMethod === PAYMENT_METHODS.CARD ? '2px solid #e8810a' : '1px solid #3a3a42',
                  borderRadius: '10px',
                  padding: '16px',
                  cursor: 'pointer',
                  background: paymentMethod === PAYMENT_METHODS.CARD ? 'rgba(232,129,10,0.06)' : 'rgba(255,255,255,0.02)',
                  transition: 'all 0.2s',
                  textAlign: 'center',
                }}
              >
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke={paymentMethod === PAYMENT_METHODS.CARD ? '#e8810a' : '#8a8a9a'} strokeWidth="1.5" style={{ margin: '0 auto 8px', display: 'block' }}>
                  <rect x="1" y="4" width="22" height="16" rx="2" ry="2"/>
                  <line x1="1" y1="10" x2="23" y2="10"/>
                </svg>
                <div style={{ fontWeight: 700, fontSize: '13px', color: '#f4f4f6', marginBottom: '4px' }}>Card (Stripe)</div>
                <div style={{ display: 'flex', justifyContent: 'center', gap: '4px' }}>
                  <span style={{ fontSize: '9px', padding: '2px 6px', borderRadius: '3px', background: 'rgba(13,110,253,0.15)', color: '#93c5fd' }}>Visa</span>
                  <span style={{ fontSize: '9px', padding: '2px 6px', borderRadius: '3px', background: 'rgba(220,53,69,0.15)', color: '#f87171' }}>MC</span>
                  <span style={{ fontSize: '9px', padding: '2px 6px', borderRadius: '3px', background: 'rgba(13,202,240,0.15)', color: '#67e8f9' }}>Amex</span>
                </div>
              </div>

              {/* Cash Option */}
              <div
                onClick={() => { setPaymentMethod(PAYMENT_METHODS.CASH); setError(null) }}
                style={{
                  border: paymentMethod === PAYMENT_METHODS.CASH ? '2px solid #198754' : '1px solid #3a3a42',
                  borderRadius: '10px',
                  padding: '16px',
                  cursor: 'pointer',
                  background: paymentMethod === PAYMENT_METHODS.CASH ? 'rgba(25,135,84,0.06)' : 'rgba(255,255,255,0.02)',
                  transition: 'all 0.2s',
                  textAlign: 'center',
                }}
              >
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke={paymentMethod === PAYMENT_METHODS.CASH ? '#198754' : '#8a8a9a'} strokeWidth="1.5" style={{ margin: '0 auto 8px', display: 'block' }}>
                  <rect x="2" y="6" width="20" height="12" rx="2"/>
                  <circle cx="12" cy="12" r="3"/>
                  <path d="M6 12h.01M18 12h.01"/>
                </svg>
                <div style={{ fontWeight: 700, fontSize: '13px', color: '#f4f4f6', marginBottom: '4px' }}>Cash</div>
                <div style={{ fontSize: '10px', color: '#8a8a9a' }}>In-person payment</div>
              </div>
            </div>
          </div>

          {/* Card Payment Form */}
          {paymentMethod === PAYMENT_METHODS.CARD && (
            <form onSubmit={handleCardPayment}>
              {!stripeConfigured && (
                <div style={{
                  background: 'rgba(245,158,11,0.08)',
                  border: '1px solid rgba(245,158,11,0.25)',
                  borderRadius: '8px',
                  padding: '10px 14px',
                  marginBottom: '16px',
                  fontSize: '12px',
                  color: '#fbbf24',
                }}>
                  <strong>Stripe not configured.</strong> Payment will be simulated. Configure in Settings → Stripe.
                </div>
              )}

              <div style={{ marginBottom: '14px' }}>
                <label style={labelStyle}>Card Number</label>
                <div style={{ display: 'flex' }}>
                  <input
                    type="text"
                    placeholder="1234 5678 9012 3456"
                    value={cardNumber}
                    onChange={(e) => setCardNumber(formatCardNumber(e.target.value))}
                    maxLength={19}
                    required
                    style={{ ...inputStyle, borderRadius: '8px 0 0 8px' }}
                  />
                  {cardBrand && (
                    <span style={{
                      display: 'flex', alignItems: 'center', padding: '0 12px',
                      background: '#141416', border: '1px solid #3a3a42', borderLeft: 'none',
                      borderRadius: '0 8px 8px 0', fontSize: '11px', fontWeight: 700, color: '#8a8a9a',
                    }}>{cardBrand}</span>
                  )}
                </div>
              </div>

              <div style={{ marginBottom: '14px' }}>
                <label style={labelStyle}>Cardholder Name</label>
                <input
                  type="text"
                  placeholder="John Doe"
                  value={cardName}
                  onChange={(e) => setCardName(e.target.value)}
                  required
                  style={inputStyle}
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '14px' }}>
                <div>
                  <label style={labelStyle}>Expiry Date</label>
                  <input
                    type="text"
                    placeholder="MM/YY"
                    value={expiryDate}
                    onChange={(e) => setExpiryDate(formatExpiryDate(e.target.value))}
                    maxLength={5}
                    required
                    style={inputStyle}
                  />
                </div>
                <div>
                  <label style={labelStyle}>CVV</label>
                  <input
                    type="text"
                    placeholder="123"
                    value={cvv}
                    onChange={(e) => setCvv(e.target.value.replace(/[^0-9]/g, ''))}
                    maxLength={4}
                    required
                    style={inputStyle}
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={isProcessing}
                style={{
                  width: '100%',
                  padding: '14px',
                  borderRadius: '10px',
                  border: 'none',
                  background: isProcessing ? '#3a3a42' : 'linear-gradient(135deg, #e8810a, #c0392b)',
                  color: '#fff',
                  fontFamily: "'Syne', sans-serif",
                  fontSize: '15px',
                  fontWeight: 700,
                  cursor: isProcessing ? 'not-allowed' : 'pointer',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
                  transition: 'all 0.3s',
                }}
              >
                {isProcessing ? (
                  <>
                    <span style={{
                      width: 18, height: 18, border: '2px solid rgba(255,255,255,0.3)',
                      borderTopColor: '#fff', borderRadius: '50%',
                      display: 'inline-block', animation: 'pfSpin 0.6s linear infinite',
                    }}></span>
                    Processing Payment...
                  </>
                ) : (
                  <>
                    <svg width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/>
                    </svg>
                    Pay ${parseFloat(totalAmount).toFixed(2)} via Stripe
                  </>
                )}
              </button>
            </form>
          )}

          {/* Cash Payment Form */}
          {paymentMethod === PAYMENT_METHODS.CASH && (
            <form onSubmit={handleCashPayment}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '14px' }}>
                <div>
                  <label style={labelStyle}>Amount Due</label>
                  <input
                    type="text"
                    value={`$${parseFloat(totalAmount).toFixed(2)}`}
                    disabled
                    style={{ ...inputStyle, background: '#141416', fontWeight: 700, color: '#e8810a' }}
                  />
                </div>
                <div>
                  <label style={labelStyle}>Cash Received ($)</label>
                  <input
                    type="number"
                    placeholder="0.00"
                    step="0.01"
                    min={totalAmount}
                    value={cashReceived}
                    onChange={(e) => setCashReceived(e.target.value)}
                    required
                    style={inputStyle}
                  />
                </div>
              </div>

              {cashReceived && parseFloat(cashReceived) >= parseFloat(totalAmount) && (
                <div style={{
                  background: 'rgba(25,135,84,0.1)',
                  border: '1px solid rgba(25,135,84,0.25)',
                  borderRadius: '8px',
                  padding: '12px 16px',
                  marginBottom: '14px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                }}>
                  <span style={{ fontSize: '14px', color: '#86efac' }}>Change to return:</span>
                  <span style={{ fontWeight: 700, fontSize: '20px', color: '#86efac' }}>${changeAmount}</span>
                </div>
              )}

              <div style={{ marginBottom: '14px' }}>
                <label style={labelStyle}>Notes (optional)</label>
                <input
                  type="text"
                  placeholder="e.g., Paid by customer at counter"
                  value={cashNotes}
                  onChange={(e) => setCashNotes(e.target.value)}
                  style={inputStyle}
                />
              </div>

              <button
                type="submit"
                disabled={isProcessing || !cashReceived || parseFloat(cashReceived) < parseFloat(totalAmount)}
                style={{
                  width: '100%',
                  padding: '14px',
                  borderRadius: '10px',
                  border: 'none',
                  background: (isProcessing || !cashReceived || parseFloat(cashReceived) < parseFloat(totalAmount))
                    ? '#3a3a42' : 'linear-gradient(135deg, #198754, #146c43)',
                  color: '#fff',
                  fontFamily: "'Syne', sans-serif",
                  fontSize: '15px',
                  fontWeight: 700,
                  cursor: (isProcessing || !cashReceived || parseFloat(cashReceived) < parseFloat(totalAmount))
                    ? 'not-allowed' : 'pointer',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
                  transition: 'all 0.3s',
                }}
              >
                {isProcessing ? (
                  <>
                    <span style={{
                      width: 18, height: 18, border: '2px solid rgba(255,255,255,0.3)',
                      borderTopColor: '#fff', borderRadius: '50%',
                      display: 'inline-block', animation: 'pfSpin 0.6s linear infinite',
                    }}></span>
                    Recording Payment...
                  </>
                ) : (
                  <>
                    <svg width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
                    </svg>
                    Record Cash Payment — ${parseFloat(totalAmount).toFixed(2)}
                  </>
                )}
              </button>
            </form>
          )}

          {/* Security Footer */}
          <div style={{
            marginTop: '20px',
            paddingTop: '16px',
            borderTop: '1px solid rgba(255,255,255,0.07)',
            display: 'flex',
            justifyContent: 'center',
            gap: '32px',
          }}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px' }}>
              <svg width="18" height="18" fill="#198754" viewBox="0 0 16 16">
                <path d="M8 1a2 2 0 012 2v4H6V3a2 2 0 012-2zm3 6V3a3 3 0 00-6 0v4a2 2 0 00-2 2v5a2 2 0 002 2h6a2 2 0 002-2V9a2 2 0 00-2-2z"/>
              </svg>
              <span style={{ fontSize: '10px', color: '#8a8a9a' }}>SSL Encrypted</span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px' }}>
              <svg width="18" height="18" fill="#0d6efd" viewBox="0 0 16 16">
                <path d="M5.338 1.59a61.44 61.44 0 00-2.837.856.481.481 0 00-.328.39c-.554 4.157.726 7.19 2.253 9.188a10.725 10.725 0 002.287 2.233c.346.244.652.42.893.533.12.057.218.095.293.118a.55.55 0 00.101.025.615.615 0 00.1-.025c.076-.023.174-.061.294-.118.24-.113.547-.29.893-.533a10.726 10.726 0 002.287-2.233c1.527-1.997 2.807-5.031 2.253-9.188a.48.48 0 00-.328-.39c-.651-.213-1.75-.56-2.837-.855C9.552 1.29 8.531 1.067 8 1.067c-.53 0-1.552.223-2.662.524zM5.072.56C6.157.265 7.31 0 8 0s1.843.265 2.928.56c1.11.3 2.229.655 2.887.87a1.54 1.54 0 011.044 1.262c.596 4.477-.787 7.795-2.465 9.99a11.775 11.775 0 01-2.517 2.453 7.159 7.159 0 01-1.048.625c-.28.132-.581.24-.829.24s-.548-.108-.829-.24a7.158 7.158 0 01-1.048-.625 11.777 11.777 0 01-2.517-2.453C1.928 10.487.545 7.169 1.141 2.692A1.54 1.54 0 012.185 1.43 62.456 62.456 0 015.072.56z"/>
              </svg>
              <span style={{ fontSize: '10px', color: '#8a8a9a' }}>PCI Compliant</span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px' }}>
              <svg width="18" height="18" fill="#e8810a" viewBox="0 0 16 16">
                <path d="M2.5.5A.5.5 0 013 0h10a.5.5 0 01.5.5c0 .538-.012 1.05-.034 1.536a3 3 0 11-1.133 5.89c-.79 1.865-1.878 2.777-2.833 3.011v2.173l1.425.356c.194.048.377.135.537.255L13.3 15.1a.5.5 0 01-.3.9H3a.5.5 0 01-.3-.9l1.838-1.379c.16-.12.343-.207.537-.255L6.5 13.11v-2.173c-.955-.234-2.043-1.146-2.833-3.012a3 3 0 11-1.132-5.89A33.076 33.076 0 012.5.5zm.099 2.54a2 2 0 00.72 3.935c-.333-1.05-.588-2.346-.72-3.935zm10.083 3.935a2 2 0 00.72-3.935c-.133 1.59-.388 2.885-.72 3.935z"/>
              </svg>
              <span style={{ fontSize: '10px', color: '#8a8a9a' }}>Stripe Secured</span>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes pfFadeIn { from { opacity:0; } to { opacity:1; } }
        @keyframes pfSlideUp { from { opacity:0; transform:translateY(20px); } to { opacity:1; transform:none; } }
        @keyframes pfSpin { to { transform: rotate(360deg); } }
      `}</style>
    </div>
  )
}

export default PaymentForm
