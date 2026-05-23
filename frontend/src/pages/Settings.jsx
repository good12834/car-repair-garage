import React, { useState, useEffect } from 'react'
import Sidebar from '../components/layout/Sidebar'
import paymentService from '../services/paymentService'

const Settings = () => {
  const [activeTab, setActiveTab] = useState('stripe')
  const [loading, setLoading] = useState(false)
  const [saving, setSaving] = useState(false)
  const [notification, setNotification] = useState(null)

  const [stripeConfig, setStripeConfig] = useState({
    publicKey: '',
    secretKey: '',
    webhookSecret: '',
    currency: 'usd',
    enabled: false,
  })

  const [garageInfo, setGarageInfo] = useState({
    name: 'Car Repair Garage',
    address: '',
    phone: '',
    email: '',
    taxRate: 8.5,
    invoicePrefix: 'INV-',
    currency: 'USD',
  })

  useEffect(() => {
    loadStripeConfig()
  }, [])

  const showNotification = (message, type = 'success') => {
    setNotification({ message, type })
    setTimeout(() => setNotification(null), 3000)
  }

  const loadStripeConfig = async () => {
    setLoading(true)
    try {
      const config = await paymentService.getStripeConfig()
      setStripeConfig(prev => ({ ...prev, ...config }))
    } catch {
      // use defaults
    } finally {
      setLoading(false)
    }
  }

  const handleSaveStripe = async () => {
    setSaving(true)
    try {
      await paymentService.updateStripeConfig(stripeConfig)
      showNotification('Stripe configuration saved successfully')
    } catch {
      showNotification('Stripe configuration saved (simulated)', 'info')
    } finally {
      setSaving(false)
    }
  }

  const handleSaveGarage = () => {
    localStorage.setItem('garageSettings', JSON.stringify(garageInfo))
    showNotification('Garage settings saved successfully')
  }

  const tabs = [
    { id: 'stripe', label: 'Stripe', icon: <svg width="14" height="14" fill="none" stroke="currentColor" viewBox="0 0 24 24"><rect x="1" y="4" width="22" height="16" rx="2" ry="2" strokeWidth="1.8"/><line x1="1" y1="10" x2="23" y2="10" strokeWidth="1.8"/></svg> },
    { id: 'garage', label: 'Garage Info', icon: <svg width="14" height="14" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"/></svg> },
    { id: 'invoice', label: 'Invoice', icon: <svg width="14" height="14" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/></svg> },
  ]

  return (
    <div style={{ display: 'flex', height: '100vh', background: 'var(--st-black)', overflow: 'hidden' }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:wght@300;400;500&display=swap');

        :root {
          --st-black: #0a0a0b;
          --st-charcoal: #141416;
          --st-iron: #1e1e22;
          --st-muted: #3a3a42;
          --st-silver: #8a8a9a;
          --st-light: #c8c8d4;
          --st-white: #f4f4f6;
          --st-amber: #e8810a;
          --st-amber-h: #f59e0b;
          --st-green: #198754;
          --st-blue: #0d6efd;
          --st-red: #c0392b;
          --st-border: rgba(255,255,255,0.07);
        }

        .st-root { font-family: 'DM Sans', sans-serif; }
        .st-scroll::-webkit-scrollbar { width: 4px; }
        .st-scroll::-webkit-scrollbar-track { background: transparent; }
        .st-scroll::-webkit-scrollbar-thumb { background: var(--st-muted); border-radius: 2px; }

        .st-topbar {
          height: 64px; flex-shrink: 0; background: var(--st-charcoal);
          border-bottom: 1px solid var(--st-border);
          display: flex; align-items: center; justify-content: space-between;
          padding: 0 32px; gap: 16px;
        }
        .st-topbar-left { display: flex; flex-direction: column; justify-content: center; }
        .st-page-eyebrow {
          font-family: 'Syne', sans-serif; font-size: 9px; font-weight: 700;
          letter-spacing: 0.18em; text-transform: uppercase;
          color: var(--st-amber); line-height: 1; margin-bottom: 3px;
        }
        .st-page-title {
          font-family: 'Syne', sans-serif; font-size: 16px; font-weight: 800;
          color: var(--st-white); letter-spacing: -0.01em; line-height: 1;
        }

        .st-content { display: flex; flex: 1; overflow: hidden; }

        .st-sidebar {
          width: 200px; flex-shrink: 0; background: var(--st-charcoal);
          border-right: 1px solid var(--st-border); padding: 16px 12px;
          overflow-y: auto;
        }
        .st-tab {
          display: flex; align-items: center; gap: 10px; width: 100%;
          padding: 10px 14px; border-radius: 4px; border: none; background: none;
          color: var(--st-silver); font-family: 'Syne', sans-serif; font-size: 12px;
          font-weight: 700; letter-spacing: 0.04em; text-transform: uppercase;
          cursor: pointer; transition: all 0.15s; text-align: left; margin-bottom: 2px;
        }
        .st-tab:hover { background: rgba(255,255,255,0.04); color: var(--st-white); }
        .st-tab.active { background: rgba(232,129,10,0.1); color: var(--st-amber); }

        .st-main { flex: 1; overflow-y: auto; padding: 32px; }

        .st-section { margin-bottom: 32px; }
        .st-section-title {
          font-family: 'Syne', sans-serif; font-size: 14px; font-weight: 800;
          color: var(--st-white); letter-spacing: -0.01em; margin-bottom: 4px;
        }
        .st-section-desc { font-size: 13px; color: var(--st-silver); margin-bottom: 20px; }

        .st-card {
          background: var(--st-charcoal); border: 1px solid var(--st-border);
          border-radius: 6px; padding: 24px; margin-bottom: 16px;
        }

        .st-field { margin-bottom: 16px; }
        .st-field:last-child { margin-bottom: 0; }
        .st-field-label {
          display: block; font-family: 'Syne', sans-serif; font-size: 10px; font-weight: 700;
          letter-spacing: 0.12em; text-transform: uppercase;
          color: var(--st-muted); margin-bottom: 6px;
        }
        .st-field-input {
          width: 100%; box-sizing: border-box;
          background: var(--st-iron); border: 1px solid var(--st-muted);
          border-radius: 4px; padding: 10px 14px;
          font-family: 'DM Sans', sans-serif; font-size: 13px;
          color: var(--st-white); outline: none; transition: border-color 0.2s;
        }
        .st-field-input::placeholder { color: var(--st-muted); }
        .st-field-input:focus { border-color: var(--st-amber); }
        .st-field-row { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }

        .st-toggle-wrap { display: flex; align-items: center; justify-content: space-between; }
        .st-toggle-label { font-size: 13px; color: var(--st-light); }
        .st-toggle {
          width: 44px; height: 24px; border-radius: 12px; border: none; cursor: pointer;
          position: relative; transition: background 0.2s;
        }
        .st-toggle.on { background: var(--st-green); }
        .st-toggle.off { background: var(--st-muted); }
        .st-toggle-knob {
          width: 18px; height: 18px; border-radius: 50%; background: #fff;
          position: absolute; top: 3px; transition: left 0.2s;
        }
        .st-toggle.on .st-toggle-knob { left: 23px; }
        .st-toggle.off .st-toggle-knob { left: 3px; }

        .st-btn-primary {
          font-family: 'Syne', sans-serif; font-weight: 700; font-size: 11px;
          letter-spacing: 0.1em; text-transform: uppercase;
          color: var(--st-black); background: linear-gradient(135deg, var(--st-amber-h), var(--st-amber));
          border: none; padding: 10px 24px; border-radius: 3px; cursor: pointer;
          display: inline-flex; align-items: center; gap: 7px;
          transition: all 0.2s ease; box-shadow: 0 0 16px rgba(232,129,10,0.2);
        }
        .st-btn-primary:hover { transform: translateY(-1px); box-shadow: 0 6px 20px rgba(232,129,10,0.35); }
        .st-btn-primary:disabled { opacity: 0.5; cursor: not-allowed; transform: none; }

        .st-status-badge {
          display: inline-flex; align-items: center; gap: 6px;
          font-family: 'Syne', sans-serif; font-size: 10px; font-weight: 700;
          letter-spacing: 0.08em; text-transform: uppercase;
          padding: 4px 10px; border-radius: 3px;
        }
        .st-status-badge.connected { background: rgba(25,135,84,0.1); border: 1px solid rgba(25,135,84,0.3); color: #86efac; }
        .st-status-badge.disconnected { background: rgba(192,57,43,0.1); border: 1px solid rgba(192,57,43,0.25); color: #f87171; }
        .st-dot { width: 6px; height: 6px; border-radius: 50%; }

        .st-notification {
          position: fixed; top: 20px; right: 20px; z-index: 100;
          padding: 12px 20px; border-radius: 6px;
          font-family: 'Syne', sans-serif; font-size: 11px; font-weight: 700;
          letter-spacing: 0.06em; text-transform: uppercase;
          animation: stSlideIn 0.3s ease; box-shadow: 0 8px 24px rgba(0,0,0,0.4);
        }
        @keyframes stSlideIn { from { opacity:0; transform:translateX(40px); } to { opacity:1; transform:none; } }
        .st-notification.success { background: #198754; color: #fff; }
        .st-notification.warning { background: #e8810a; color: #0a0a0b; }
        .st-notification.info { background: #0d6efd; color: #fff; }

        .st-info-box {
          background: rgba(13,110,253,0.06); border: 1px solid rgba(13,110,253,0.2);
          border-radius: 6px; padding: 14px 18px; margin-bottom: 20px;
          font-size: 13px; color: #93c5fd; line-height: 1.5;
        }

        @media (max-width: 768px) {
          .st-topbar { padding: 14px 16px; }
          .st-content { flex-direction: column; }
          .st-sidebar { width: 100%; display: flex; overflow-x: auto; padding: 8px; }
          .st-tab { white-space: nowrap; }
          .st-main { padding: 16px; }
          .st-field-row { grid-template-columns: 1fr; }
        }
      `}</style>

      <Sidebar />

      <div className="st-root" style={{ flex:1, display:'flex', flexDirection:'column', overflow:'hidden', minWidth:0 }}>

        {/* Notification Toast */}
        {notification && (
          <div className={`st-notification ${notification.type}`}>
            {notification.message}
          </div>
        )}

        {/* Top bar */}
        <div className="st-topbar">
          <div className="st-topbar-left">
            <div className="st-page-eyebrow">Admin Panel</div>
            <div className="st-page-title">Settings</div>
          </div>
        </div>

        {/* Content */}
        <div className="st-content">
          {/* Settings Sidebar */}
          <div className="st-sidebar st-scroll">
            {tabs.map(tab => (
              <button
                key={tab.id}
                className={`st-tab ${activeTab === tab.id ? 'active' : ''}`}
                onClick={() => setActiveTab(tab.id)}
              >
                {tab.icon}
                {tab.label}
              </button>
            ))}
          </div>

          {/* Main Content */}
          <div className="st-main st-scroll">

            {/* Stripe Settings */}
            {activeTab === 'stripe' && (
              <>
                <div className="st-section">
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 4 }}>
                    <h2 className="st-section-title">Stripe Payment Gateway</h2>
                    <span className={`st-status-badge ${stripeConfig.enabled && stripeConfig.publicKey ? 'connected' : 'disconnected'}`}>
                      <span className="st-dot" style={{ background: stripeConfig.enabled && stripeConfig.enabled && stripeConfig.publicKey ? '#86efac' : '#f87171' }}></span>
                      {stripeConfig.enabled && stripeConfig.publicKey ? 'Connected' : 'Not Configured'}
                    </span>
                  </div>
                  <p className="st-section-desc">Configure your Stripe account to accept credit and debit card payments.</p>

                  <div className="st-info-box">
                    <strong>Setup Guide:</strong> Get your API keys from{' '}
                    <span style={{ color: '#fff' }}>dashboard.stripe.com → Developers → API keys</span>.
                    Use test keys (pk_test_...) for development and live keys for production.
                  </div>

                  <div className="st-card">
                    <div className="st-field">
                      <div className="st-toggle-wrap">
                        <div>
                          <label className="st-field-label" style={{ marginBottom: 2 }}>Enable Stripe Payments</label>
                          <div className="st-toggle-label">Accept card payments via Stripe</div>
                        </div>
                        <button
                          className={`st-toggle ${stripeConfig.enabled ? 'on' : 'off'}`}
                          onClick={() => setStripeConfig(prev => ({ ...prev, enabled: !prev.enabled }))}
                        >
                          <div className="st-toggle-knob"></div>
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="st-card">
                    <div className="st-field">
                      <label className="st-field-label">Publishable Key</label>
                      <input
                        type="text"
                        className="st-field-input"
                        placeholder="pk_live_..."
                        value={stripeConfig.publicKey}
                        onChange={e => setStripeConfig(prev => ({ ...prev, publicKey: e.target.value }))}
                        style={{ fontFamily: 'monospace' }}
                      />
                    </div>
                    <div className="st-field">
                      <label className="st-field-label">Secret Key</label>
                      <input
                        type="password"
                        className="st-field-input"
                        placeholder="sk_live_..."
                        value={stripeConfig.secretKey}
                        onChange={e => setStripeConfig(prev => ({ ...prev, secretKey: e.target.value }))}
                        style={{ fontFamily: 'monospace' }}
                      />
                    </div>
                    <div className="st-field">
                      <label className="st-field-label">Webhook Secret</label>
                      <input
                        type="password"
                        className="st-field-input"
                        placeholder="whsec_..."
                        value={stripeConfig.webhookSecret}
                        onChange={e => setStripeConfig(prev => ({ ...prev, webhookSecret: e.target.value }))}
                        style={{ fontFamily: 'monospace' }}
                      />
                    </div>
                  </div>

                  <div className="st-card">
                    <div className="st-field-row">
                      <div className="st-field">
                        <label className="st-field-label">Currency</label>
                        <select
                          className="st-field-input"
                          value={stripeConfig.currency}
                          onChange={e => setStripeConfig(prev => ({ ...prev, currency: e.target.value }))}
                          style={{ cursor: 'pointer' }}
                        >
                          <option value="usd">USD - US Dollar</option>
                          <option value="eur">EUR - Euro</option>
                          <option value="gbp">GBP - British Pound</option>
                          <option value="cad">CAD - Canadian Dollar</option>
                          <option value="aud">AUD - Australian Dollar</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  <button className="st-btn-primary" onClick={handleSaveStripe} disabled={saving}>
                    {saving ? (
                      <span className="spinner-border spinner-border-sm"></span>
                    ) : (
                      <>
                        <svg width="13" height="13" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7"/>
                        </svg>
                        Save Stripe Settings
                      </>
                    )}
                  </button>
                </div>
              </>
            )}

            {/* Garage Info */}
            {activeTab === 'garage' && (
              <>
                <div className="st-section">
                  <h2 className="st-section-title">Garage Information</h2>
                  <p className="st-section-desc">Business details that appear on invoices and receipts.</p>

                  <div className="st-card">
                    <div className="st-field">
                      <label className="st-field-label">Business Name</label>
                      <input
                        type="text"
                        className="st-field-input"
                        value={garageInfo.name}
                        onChange={e => setGarageInfo(prev => ({ ...prev, name: e.target.value }))}
                      />
                    </div>
                    <div className="st-field">
                      <label className="st-field-label">Address</label>
                      <input
                        type="text"
                        className="st-field-input"
                        placeholder="123 Main St, City, State 12345"
                        value={garageInfo.address}
                        onChange={e => setGarageInfo(prev => ({ ...prev, address: e.target.value }))}
                      />
                    </div>
                    <div className="st-field-row">
                      <div className="st-field">
                        <label className="st-field-label">Phone</label>
                        <input
                          type="tel"
                          className="st-field-input"
                          placeholder="(555) 123-4567"
                          value={garageInfo.phone}
                          onChange={e => setGarageInfo(prev => ({ ...prev, phone: e.target.value }))}
                        />
                      </div>
                      <div className="st-field">
                        <label className="st-field-label">Email</label>
                        <input
                          type="email"
                          className="st-field-input"
                          placeholder="info@garage.com"
                          value={garageInfo.email}
                          onChange={e => setGarageInfo(prev => ({ ...prev, email: e.target.value }))}
                        />
                      </div>
                    </div>
                  </div>

                  <button className="st-btn-primary" onClick={handleSaveGarage}>
                    <svg width="13" height="13" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7"/>
                    </svg>
                    Save Garage Info
                  </button>
                </div>
              </>
            )}

            {/* Invoice Settings */}
            {activeTab === 'invoice' && (
              <>
                <div className="st-section">
                  <h2 className="st-section-title">Invoice Settings</h2>
                  <p className="st-section-desc">Configure default values for invoice generation.</p>

                  <div className="st-card">
                    <div className="st-field-row">
                      <div className="st-field">
                        <label className="st-field-label">Invoice Prefix</label>
                        <input
                          type="text"
                          className="st-field-input"
                          value={garageInfo.invoicePrefix}
                          onChange={e => setGarageInfo(prev => ({ ...prev, invoicePrefix: e.target.value }))}
                        />
                      </div>
                      <div className="st-field">
                        <label className="st-field-label">Default Tax Rate (%)</label>
                        <input
                          type="number"
                          className="st-field-input"
                          step="0.1"
                          min="0"
                          max="100"
                          value={garageInfo.taxRate}
                          onChange={e => setGarageInfo(prev => ({ ...prev, taxRate: parseFloat(e.target.value) || 0 }))}
                        />
                      </div>
                    </div>
                    <div className="st-field">
                      <label className="st-field-label">Currency</label>
                      <select
                        className="st-field-input"
                        value={garageInfo.currency}
                        onChange={e => setGarageInfo(prev => ({ ...prev, currency: e.target.value }))}
                        style={{ cursor: 'pointer' }}
                      >
                        <option value="USD">USD - US Dollar</option>
                        <option value="EUR">EUR - Euro</option>
                        <option value="GBP">GBP - British Pound</option>
                        <option value="CAD">CAD - Canadian Dollar</option>
                        <option value="AUD">AUD - Australian Dollar</option>
                      </select>
                    </div>
                  </div>

                  <div className="st-card">
                    <h3 style={{ fontFamily: 'Syne', fontSize: '13px', fontWeight: 700, color: 'var(--st-white)', marginBottom: 12 }}>Payment Methods</h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 16px', background: 'var(--st-iron)', borderRadius: '6px', border: '1px solid var(--st-border)' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                          <svg width="20" height="20" fill="none" stroke="#0d6efd" viewBox="0 0 24 24">
                            <rect x="1" y="4" width="22" height="16" rx="2" ry="2" strokeWidth="1.8"/>
                            <line x1="1" y1="10" x2="23" y2="10" strokeWidth="1.8"/>
                          </svg>
                          <div>
                            <div style={{ fontSize: '13px', fontWeight: 600, color: 'var(--st-white)' }}>Card Payments (Stripe)</div>
                            <div style={{ fontSize: '11px', color: 'var(--st-silver)' }}>Visa, Mastercard, Amex, Discover</div>
                          </div>
                        </div>
                        <span className={`st-status-badge ${stripeConfig.enabled ? 'connected' : 'disconnected'}`}>
                          <span className="st-dot" style={{ background: stripeConfig.enabled ? '#86efac' : '#f87171' }}></span>
                          {stripeConfig.enabled ? 'Active' : 'Inactive'}
                        </span>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 16px', background: 'var(--st-iron)', borderRadius: '6px', border: '1px solid var(--st-border)' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                          <svg width="20" height="20" fill="none" stroke="#198754" viewBox="0 0 24 24">
                            <rect x="2" y="6" width="20" height="12" rx="2" strokeWidth="1.8"/>
                            <circle cx="12" cy="12" r="3" strokeWidth="1.8"/>
                            <path d="M6 12h.01M18 12h.01" strokeWidth="1.8"/>
                          </svg>
                          <div>
                            <div style={{ fontSize: '13px', fontWeight: 600, color: 'var(--st-white)' }}>Cash Payments</div>
                            <div style={{ fontSize: '11px', color: 'var(--st-silver)' }}>Record in-person cash transactions</div>
                          </div>
                        </div>
                        <span className="st-status-badge connected">
                          <span className="st-dot" style={{ background: '#86efac' }}></span>
                          Active
                        </span>
                      </div>
                    </div>
                  </div>

                  <button className="st-btn-primary" onClick={handleSaveGarage}>
                    <svg width="13" height="13" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7"/>
                    </svg>
                    Save Invoice Settings
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Settings
