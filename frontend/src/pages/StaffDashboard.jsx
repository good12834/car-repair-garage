import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import Sidebar from '../components/layout/Sidebar'
import ApiService from '../services/api'
import { useAuth } from '../contexts/AuthContext'

/* ── STAFF DASHBOARD ─────────────────────────── */
const StaffDashboard = () => {
  const { user } = useAuth()
  const [loading, setLoading] = useState(true)
  const [appointments, setAppointments] = useState([])
  const [selectedAppointment, setSelectedAppointment] = useState(null)
  const [activeTab, setActiveTab] = useState('appointments')

  useEffect(() => { loadData() }, [])

  const loadData = async () => {
    try {
      const res = await ApiService.get('/appointments')
      setAppointments(res.data || [])
    } catch (error) {
      console.error('Error loading appointments:', error)
    } finally {
      setLoading(false)
    }
  }

  const statusColors = {
    scheduled: { bg: 'rgba(99,102,241,0.1)', border: 'rgba(99,102,241,0.25)', color: '#a5b4fc' },
    'in-progress': { bg: 'rgba(232,129,10,0.1)', border: 'rgba(232,129,10,0.25)', color: '#fbbf24' },
    completed: { bg: 'rgba(34,197,94,0.1)', border: 'rgba(34,197,94,0.25)', color: '#86efac' },
    cancelled: { bg: 'rgba(192,57,43,0.1)', border: 'rgba(192,57,43,0.25)', color: '#f87171' },
  }

  const getStatusStyle = (status) => statusColors[status] || statusColors.scheduled

  const initials = (name) => name ? name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase() : '??'

  const todayAppointments = appointments.filter(a => {
    const today = new Date().toISOString().split('T')[0]
    return (a.appointment_date || a.date) === today
  })

  const tabs = [
    { id: 'appointments', label: "Today's Appointments", count: todayAppointments.length,
      icon: <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg> },
    { id: 'all', label: 'All Appointments', count: appointments.length,
      icon: <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M4 6h16M4 10h16M4 14h16M4 18h16"/></svg> },
  ]

  const displayAppointments = activeTab === 'appointments' ? todayAppointments : appointments

  if (loading) {
    return (
      <div style={{ display: 'flex', height: '100vh', background: 'var(--sd-black)', overflow: 'hidden' }}>
        <Sidebar />
        <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ textAlign: 'center' }}>
            <div style={{ width: '40px', height: '40px', margin: '0 auto 16px', border: '3px solid var(--sd-muted)', borderTopColor: 'var(--sd-amber)', borderRadius: '50%', animation: 'sdSpin 0.8s linear infinite' }}/>
            <style>{`@keyframes sdSpin { to { transform: rotate(360deg); } }`}</style>
            <p style={{ color: 'var(--sd-silver)', fontFamily: 'DM Sans, sans-serif', fontSize: '13px' }}>Loading...</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div style={{ display: 'flex', height: '100vh', background: 'var(--sd-black)', overflow: 'hidden' }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:wght@300;400;500&display=swap');
        :root {
          --sd-black: #0a0a0b; --sd-charcoal: #141416; --sd-iron: #1e1e22;
          --sd-muted: #3a3a42; --sd-silver: #8a8a9a; --sd-light: #c8c8d4;
          --sd-white: #f4f4f6; --sd-amber: #e8810a; --sd-amber-h: #f59e0b;
          --sd-red: #c0392b; --sd-border: rgba(255,255,255,0.07); --sd-glow: rgba(232,129,10,0.10);
        }
        .sd { font-family: 'DM Sans', sans-serif; color: var(--sd-silver); }
        .sd-page-header { background: var(--sd-charcoal); border-bottom: 1px solid var(--sd-border); padding: 40px 0 36px; flex-shrink: 0; }
        .sd-header-inner { max-width: 1280px; margin: 0 auto; padding: 0 40px; display: flex; align-items: flex-end; justify-content: space-between; gap: 24px; }
        .sd-eyebrow { font-family: 'Syne', sans-serif; font-size: 10px; font-weight: 700; letter-spacing: 0.18em; text-transform: uppercase; color: var(--sd-amber); margin-bottom: 8px; display: flex; align-items: center; gap: 10px; }
        .sd-eyebrow::before { content: ''; width: 20px; height: 1px; background: var(--sd-amber); }
        .sd-page-title { font-family: 'Syne', sans-serif; font-size: clamp(28px, 4vw, 44px); font-weight: 800; letter-spacing: -0.03em; color: var(--sd-white); line-height: 1.0; }
        .sd-page-title span { color: var(--sd-amber); }
        .sd-page-sub { font-size: 13px; color: var(--sd-silver); font-weight: 300; margin-top: 6px; }
        .sd-content { flex: 1; padding: 40px 0 64px; background: var(--sd-black); overflow-y: auto; }
        .sd-inner { max-width: 1280px; margin: 0 auto; padding: 0 40px; }
        .sd-section-label { font-family: 'Syne', sans-serif; font-size: 10px; font-weight: 700; letter-spacing: 0.16em; text-transform: uppercase; color: var(--sd-muted); margin-bottom: 16px; display: flex; align-items: center; gap: 10px; }
        .sd-section-label::after { content: ''; flex: 1; height: 1px; background: linear-gradient(to right, var(--sd-muted), transparent); }
        .sd-tabs { display: flex; gap: 4px; margin-bottom: 32px; }
        .sd-tab { font-family: 'Syne', sans-serif; font-size: 11px; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; padding: 10px 20px; border-radius: 4px; border: 1px solid var(--sd-muted); background: none; color: var(--sd-silver); cursor: pointer; display: flex; align-items: center; gap: 8px; transition: all 0.2s; }
        .sd-tab:hover { border-color: var(--sd-amber); color: var(--sd-amber); }
        .sd-tab.active { background: var(--sd-amber); border-color: var(--sd-amber); color: var(--sd-black); }
        .sd-tab-count { font-size: 9px; padding: 2px 6px; border-radius: 3px; background: rgba(255,255,255,0.1); }
        .sd-tab.active .sd-tab-count { background: rgba(0,0,0,0.2); }
        .sd-panel { background: var(--sd-charcoal); border: 1px solid var(--sd-border); border-radius: 6px; overflow: hidden; }
        .sd-panel-header { padding: 20px 24px; border-bottom: 1px solid var(--sd-border); display: flex; align-items: center; justify-content: space-between; }
        .sd-panel-title { font-family: 'Syne', sans-serif; font-size: 13px; font-weight: 800; color: var(--sd-white); letter-spacing: -0.01em; }
        .sd-panel-body { padding: 0; }
        .sd-appt-row { display: flex; align-items: center; justify-content: space-between; gap: 16px; padding: 16px 24px; border-bottom: 1px solid var(--sd-border); transition: background 0.15s; }
        .sd-appt-row:last-child { border-bottom: none; }
        .sd-appt-row:hover { background: var(--sd-iron); }
        .sd-appt-left { display: flex; align-items: center; gap: 14px; flex: 1; min-width: 0; }
        .sd-appt-avatar { width: 36px; height: 36px; border-radius: 4px; flex-shrink: 0; background: linear-gradient(135deg, var(--sd-amber), var(--sd-red)); display: flex; align-items: center; justify-content: center; font-family: 'Syne', sans-serif; font-size: 12px; font-weight: 800; color: var(--sd-black); }
        .sd-appt-name { font-family: 'Syne', sans-serif; font-size: 14px; font-weight: 700; color: var(--sd-white); }
        .sd-appt-meta { font-size: 11px; color: var(--sd-muted); margin-top: 2px; }
        .sd-appt-right { display: flex; align-items: center; gap: 10px; flex-shrink: 0; }
        .sd-status-pill { font-family: 'Syne', sans-serif; font-size: 9px; font-weight: 700; letter-spacing: 0.1em; text-transform: uppercase; border-radius: 3px; padding: 4px 9px; border-width: 1px; border-style: solid; }
        .sd-btn-update { font-family: 'Syne', sans-serif; font-weight: 600; font-size: 10px; letter-spacing: 0.08em; text-transform: uppercase; color: var(--sd-light); background: none; border: 1px solid var(--sd-muted); padding: 6px 14px; border-radius: 3px; cursor: pointer; transition: all 0.15s; display: inline-flex; align-items: center; gap: 5px; }
        .sd-btn-update:hover { border-color: var(--sd-amber); color: var(--sd-amber); background: var(--sd-glow); }
        .sd-btn-call { font-family: 'Syne', sans-serif; font-weight: 600; font-size: 10px; letter-spacing: 0.08em; text-transform: uppercase; color: var(--sd-silver); background: none; border: 1px solid var(--sd-muted); padding: 6px 14px; border-radius: 3px; cursor: pointer; transition: all 0.15s; display: inline-flex; align-items: center; gap: 5px; text-decoration: none; }
        .sd-btn-call:hover { border-color: #22c55e; color: #22c55e; background: rgba(34,197,94,0.08); }
        .sd-empty { text-align: center; padding: 60px 20px; }
        .sd-empty-icon { width: 48px; height: 48px; border-radius: 4px; border: 1px solid var(--sd-muted); margin: 0 auto 16px; display: flex; align-items: center; justify-content: center; color: var(--sd-muted); }
        .sd-empty-title { font-family: 'Syne', sans-serif; font-size: 14px; font-weight: 700; color: var(--sd-silver); margin-bottom: 6px; }
        .sd-empty-sub { font-size: 12px; color: var(--sd-muted); }
        .sd-kpi-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1px; background: var(--sd-border); border: 1px solid var(--sd-border); border-radius: 6px; overflow: hidden; margin-bottom: 32px; }
        .sd-kpi { background: var(--sd-charcoal); padding: 24px; display: flex; flex-direction: column; gap: 12px; position: relative; overflow: hidden; transition: background 0.2s; }
        .sd-kpi:hover { background: var(--sd-iron); }
        .sd-kpi::before { content: ''; position: absolute; top: 0; left: 0; right: 0; height: 2px; background: linear-gradient(to right, var(--sd-amber), var(--sd-red)); transform: scaleX(0); transform-origin: left; transition: transform 0.35s ease; }
        .sd-kpi:hover::before { transform: scaleX(1); }
        .sd-kpi-label { font-family: 'Syne', sans-serif; font-size: 10px; font-weight: 700; letter-spacing: 0.1em; text-transform: uppercase; color: var(--sd-muted); }
        .sd-kpi-value { font-family: 'Syne', sans-serif; font-size: 28px; font-weight: 800; color: var(--sd-white); letter-spacing: -0.03em; line-height: 1; }
        .sd-kpi-icon { width: 36px; height: 36px; flex-shrink: 0; border: 1px solid var(--sd-muted); border-radius: 4px; display: flex; align-items: center; justify-content: center; color: var(--sd-amber); position: absolute; top: 24px; right: 24px; transition: all 0.2s; }
        .sd-kpi:hover .sd-kpi-icon { border-color: var(--sd-amber); background: var(--sd-glow); }
        .sd-scroll::-webkit-scrollbar { width: 4px; }
        .sd-scroll::-webkit-scrollbar-track { background: transparent; }
        .sd-scroll::-webkit-scrollbar-thumb { background: var(--sd-muted); border-radius: 2px; }
        .sd-modal-backdrop { position: fixed; inset: 0; z-index: 60; background: rgba(0,0,0,0.75); backdrop-filter: blur(8px); display: flex; align-items: center; justify-content: center; animation: sdFadeIn 0.2s ease; }
        @keyframes sdFadeIn { from { opacity:0; } to { opacity:1; } }
        .sd-modal { background: var(--sd-iron); border: 1px solid var(--sd-border); border-radius: 6px; box-shadow: 0 24px 80px rgba(0,0,0,0.7); width: 100%; max-width: 420px; margin: 24px; animation: sdSlideUp 0.25s ease; }
        @keyframes sdSlideUp { from { opacity:0; transform:translateY(16px); } to { opacity:1; transform:none; } }
        .sd-modal-header { padding: 20px 24px; border-bottom: 1px solid var(--sd-border); }
        .sd-modal-title { font-family: 'Syne', sans-serif; font-size: 16px; font-weight: 800; color: var(--sd-white); }
        .sd-modal-sub { font-size: 12px; color: var(--sd-muted); margin-top: 4px; }
        .sd-modal-body { padding: 24px; }
        .sd-status-btn { width: 100%; padding: 12px; border-radius: 4px; border: 1px solid var(--sd-muted); background: var(--sd-charcoal); color: var(--sd-light); font-family: 'Syne', sans-serif; font-size: 11px; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; cursor: pointer; transition: all 0.15s; margin-bottom: 8px; text-align: left; }
        .sd-status-btn:hover { border-color: var(--sd-amber); color: var(--sd-amber); }
        .sd-status-btn.active { background: var(--sd-amber); border-color: var(--sd-amber); color: var(--sd-black); }
        @media (max-width: 768px) { .sd-header-inner, .sd-inner { padding: 0 20px; } .sd-kpi-grid { grid-template-columns: 1fr; } }
      `}</style>

      <Sidebar />

      <div className="sd" style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden', minWidth: 0 }}>
        {/* Page Header */}
        <div className="sd-page-header">
          <div className="sd-header-inner">
            <div>
              <div className="sd-eyebrow">Staff Panel</div>
              <h1 className="sd-page-title">Staff <span>Dashboard</span></h1>
              <p className="sd-page-sub">Welcome back{user?.name ? `, ${user.name}` : ''}. Manage your appointments and tasks.</p>
            </div>
          </div>
        </div>

        <div className="sd-content sd-scroll">
          <div className="sd-inner">

            {/* KPI ROW */}
            <div className="sd-section-label">Overview</div>
            <div className="sd-kpi-grid">
              <div className="sd-kpi">
                <div className="sd-kpi-label">Today's Appointments</div>
                <div className="sd-kpi-value">{todayAppointments.length}</div>
                <div className="sd-kpi-icon">
                  <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg>
                </div>
              </div>
              <div className="sd-kpi">
                <div className="sd-kpi-label">In Progress</div>
                <div className="sd-kpi-value">{appointments.filter(a => a.status === 'in-progress').length}</div>
                <div className="sd-kpi-icon">
                  <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
                </div>
              </div>
              <div className="sd-kpi">
                <div className="sd-kpi-label">Completed</div>
                <div className="sd-kpi-value">{appointments.filter(a => a.status === 'completed').length}</div>
                <div className="sd-kpi-icon">
                  <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
                </div>
              </div>
            </div>

            {/* TABS */}
            <div className="sd-section-label">Appointments</div>
            <div className="sd-tabs">
              {tabs.map(tab => (
                <button key={tab.id} className={`sd-tab ${activeTab === tab.id ? 'active' : ''}`} onClick={() => setActiveTab(tab.id)}>
                  {tab.icon}
                  {tab.label}
                  <span className="sd-tab-count">{tab.count}</span>
                </button>
              ))}
            </div>

            {/* APPOINTMENTS LIST */}
            <div className="sd-panel">
              <div className="sd-panel-header">
                <div className="sd-panel-title">{activeTab === 'appointments' ? "Today's Appointments" : 'All Appointments'}</div>
              </div>
              <div className="sd-panel-body">
                {displayAppointments.length === 0 ? (
                  <div className="sd-empty">
                    <div className="sd-empty-icon">
                      <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg>
                    </div>
                    <div className="sd-empty-title">No appointments</div>
                    <div className="sd-empty-sub">{activeTab === 'appointments' ? 'No appointments scheduled for today' : 'No appointments found'}</div>
                  </div>
                ) : displayAppointments.map((a, i) => {
                  const st = getStatusStyle(a.status)
                  const name = a.customer_name || a.customerName || 'Unknown'
                  return (
                    <div key={a.id || i} className="sd-appt-row">
                      <div className="sd-appt-left">
                        <div className="sd-appt-avatar">{initials(name)}</div>
                        <div>
                          <div className="sd-appt-name">{name}</div>
                          <div className="sd-appt-meta">
                            {a.vehicle || a.vehicle_info || 'Vehicle'} · {a.service_name || a.service || 'Service'} · {a.appointment_time || a.time || ''}
                          </div>
                        </div>
                      </div>
                      <div className="sd-appt-right">
                        <span className="sd-status-pill" style={{ background: st.bg, borderColor: st.border, color: st.color }}>
                          {a.status || 'scheduled'}
                        </span>
                        <button className="sd-btn-update" onClick={() => setSelectedAppointment(a)}>
                          <svg width="11" height="11" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"/></svg>
                          Update
                        </button>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Status Update Modal */}
      {selectedAppointment && (
        <div className="sd-modal-backdrop" onClick={e => e.target === e.currentTarget && setSelectedAppointment(null)}>
          <div className="sd-modal">
            <div className="sd-modal-header">
              <div className="sd-modal-title">Update Status</div>
              <div className="sd-modal-sub">{selectedAppointment.customer_name || selectedAppointment.customerName} — {selectedAppointment.service_name || selectedAppointment.service}</div>
            </div>
            <div className="sd-modal-body">
              {['scheduled', 'in-progress', 'completed', 'cancelled'].map(status => (
                <button
                  key={status}
                  className={`sd-status-btn ${selectedAppointment.status === status ? 'active' : ''}`}
                  onClick={() => setSelectedAppointment(null)}
                >
                  {status.charAt(0).toUpperCase() + status.slice(1).replace('-', ' ')}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default StaffDashboard
