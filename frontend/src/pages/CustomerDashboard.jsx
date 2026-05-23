import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import Sidebar from '../components/layout/Sidebar'
import ApiService from '../services/api'
import { useAuth } from '../contexts/AuthContext'

/* ── CUSTOMER DASHBOARD ──────────────────────── */
const CustomerDashboard = () => {
  const { user } = useAuth()
  const [loading, setLoading] = useState(true)
  const [appointments, setAppointments] = useState([])
  const [serviceHistory, setServiceHistory] = useState([])
  const [activeTab, setActiveTab] = useState('appointments')

  useEffect(() => { loadData() }, [])

  const loadData = async () => {
    try {
      const apptRes = await ApiService.get('/appointments')
      setAppointments(apptRes.data || [])
      setServiceHistory([])
    } catch (error) {
      console.error('Error loading data:', error)
    } finally {
      setLoading(false)
    }
  }

  const statusColors = {
    confirmed: { bg: 'rgba(34,197,94,0.1)', border: 'rgba(34,197,94,0.25)', color: '#86efac' },
    pending: { bg: 'rgba(232,129,10,0.1)', border: 'rgba(232,129,10,0.25)', color: '#fbbf24' },
    completed: { bg: 'rgba(99,102,241,0.1)', border: 'rgba(99,102,241,0.25)', color: '#a5b4fc' },
    cancelled: { bg: 'rgba(192,57,43,0.1)', border: 'rgba(192,57,43,0.25)', color: '#f87171' },
  }

  const getStatusStyle = (status) => statusColors[status] || statusColors.pending

  const initials = (name) => name ? name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase() : '??'

  const upcomingAppointments = appointments.filter(a => a.status === 'pending' || a.status === 'confirmed' || a.status === 'scheduled')
  const pastAppointments = appointments.filter(a => a.status === 'completed' || a.status === 'cancelled')

  const tabs = [
    { id: 'appointments', label: 'Upcoming', count: upcomingAppointments.length,
      icon: <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg> },
    { id: 'history', label: 'History', count: pastAppointments.length,
      icon: <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg> },
  ]

  const displayAppointments = activeTab === 'appointments' ? upcomingAppointments : pastAppointments

  if (loading) {
    return (
      <div style={{ display: 'flex', height: '100vh', background: 'var(--cd-black)', overflow: 'hidden' }}>
        <Sidebar />
        <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ textAlign: 'center' }}>
            <div style={{ width: '40px', height: '40px', margin: '0 auto 16px', border: '3px solid var(--cd-muted)', borderTopColor: 'var(--cd-amber)', borderRadius: '50%', animation: 'cdSpin 0.8s linear infinite' }}/>
            <style>{`@keyframes cdSpin { to { transform: rotate(360deg); } }`}</style>
            <p style={{ color: 'var(--cd-silver)', fontFamily: 'DM Sans, sans-serif', fontSize: '13px' }}>Loading...</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div style={{ display: 'flex', height: '100vh', background: 'var(--cd-black)', overflow: 'hidden' }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:wght@300;400;500&display=swap');
        :root {
          --cd-black: #0a0a0b; --cd-charcoal: #141416; --cd-iron: #1e1e22;
          --cd-muted: #3a3a42; --cd-silver: #8a8a9a; --cd-light: #c8c8d4;
          --cd-white: #f4f4f6; --cd-amber: #e8810a; --cd-amber-h: #f59e0b;
          --cd-red: #c0392b; --cd-border: rgba(255,255,255,0.07); --cd-glow: rgba(232,129,10,0.10);
        }
        .cd { font-family: 'DM Sans', sans-serif; color: var(--cd-silver); }
        .cd-page-header { background: var(--cd-charcoal); border-bottom: 1px solid var(--cd-border); padding: 40px 0 36px; flex-shrink: 0; }
        .cd-header-inner { max-width: 1280px; margin: 0 auto; padding: 0 40px; display: flex; align-items: flex-end; justify-content: space-between; gap: 24px; }
        .cd-eyebrow { font-family: 'Syne', sans-serif; font-size: 10px; font-weight: 700; letter-spacing: 0.18em; text-transform: uppercase; color: var(--cd-amber); margin-bottom: 8px; display: flex; align-items: center; gap: 10px; }
        .cd-eyebrow::before { content: ''; width: 20px; height: 1px; background: var(--cd-amber); }
        .cd-page-title { font-family: 'Syne', sans-serif; font-size: clamp(28px, 4vw, 44px); font-weight: 800; letter-spacing: -0.03em; color: var(--cd-white); line-height: 1.0; }
        .cd-page-title span { color: var(--cd-amber); }
        .cd-page-sub { font-size: 13px; color: var(--cd-silver); font-weight: 300; margin-top: 6px; }
        .cd-content { flex: 1; padding: 40px 0 64px; background: var(--cd-black); overflow-y: auto; }
        .cd-inner { max-width: 1280px; margin: 0 auto; padding: 0 40px; }
        .cd-section-label { font-family: 'Syne', sans-serif; font-size: 10px; font-weight: 700; letter-spacing: 0.16em; text-transform: uppercase; color: var(--cd-muted); margin-bottom: 16px; display: flex; align-items: center; gap: 10px; }
        .cd-section-label::after { content: ''; flex: 1; height: 1px; background: linear-gradient(to right, var(--cd-muted), transparent); }
        .cd-tabs { display: flex; gap: 4px; margin-bottom: 32px; }
        .cd-tab { font-family: 'Syne', sans-serif; font-size: 11px; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; padding: 10px 20px; border-radius: 4px; border: 1px solid var(--cd-muted); background: none; color: var(--cd-silver); cursor: pointer; display: flex; align-items: center; gap: 8px; transition: all 0.2s; }
        .cd-tab:hover { border-color: var(--cd-amber); color: var(--cd-amber); }
        .cd-tab.active { background: var(--cd-amber); border-color: var(--cd-amber); color: var(--cd-black); }
        .cd-tab-count { font-size: 9px; padding: 2px 6px; border-radius: 3px; background: rgba(255,255,255,0.1); }
        .cd-tab.active .cd-tab-count { background: rgba(0,0,0,0.2); }
        .cd-kpi-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1px; background: var(--cd-border); border: 1px solid var(--cd-border); border-radius: 6px; overflow: hidden; margin-bottom: 32px; }
        .cd-kpi { background: var(--cd-charcoal); padding: 24px; display: flex; flex-direction: column; gap: 12px; position: relative; overflow: hidden; transition: background 0.2s; }
        .cd-kpi:hover { background: var(--cd-iron); }
        .cd-kpi::before { content: ''; position: absolute; top: 0; left: 0; right: 0; height: 2px; background: linear-gradient(to right, var(--cd-amber), var(--cd-red)); transform: scaleX(0); transform-origin: left; transition: transform 0.35s ease; }
        .cd-kpi:hover::before { transform: scaleX(1); }
        .cd-kpi-label { font-family: 'Syne', sans-serif; font-size: 10px; font-weight: 700; letter-spacing: 0.1em; text-transform: uppercase; color: var(--cd-muted); }
        .cd-kpi-value { font-family: 'Syne', sans-serif; font-size: 28px; font-weight: 800; color: var(--cd-white); letter-spacing: -0.03em; line-height: 1; }
        .cd-kpi-icon { width: 36px; height: 36px; flex-shrink: 0; border: 1px solid var(--cd-muted); border-radius: 4px; display: flex; align-items: center; justify-content: center; color: var(--cd-amber); position: absolute; top: 24px; right: 24px; transition: all 0.2s; }
        .cd-kpi:hover .cd-kpi-icon { border-color: var(--cd-amber); background: var(--cd-glow); }
        .cd-panel { background: var(--cd-charcoal); border: 1px solid var(--cd-border); border-radius: 6px; overflow: hidden; }
        .cd-panel-header { padding: 20px 24px; border-bottom: 1px solid var(--cd-border); display: flex; align-items: center; justify-content: space-between; }
        .cd-panel-title { font-family: 'Syne', sans-serif; font-size: 13px; font-weight: 800; color: var(--cd-white); letter-spacing: -0.01em; }
        .cd-panel-body { padding: 0; }
        .cd-appt-row { display: flex; align-items: center; justify-content: space-between; gap: 16px; padding: 16px 24px; border-bottom: 1px solid var(--cd-border); transition: background 0.15s; }
        .cd-appt-row:last-child { border-bottom: none; }
        .cd-appt-row:hover { background: var(--cd-iron); }
        .cd-appt-left { display: flex; align-items: center; gap: 14px; flex: 1; minWidth: 0; }
        .cd-appt-avatar { width: 36px; height: 36px; border-radius: 4px; flex-shrink: 0; background: linear-gradient(135deg, var(--cd-amber), var(--cd-red)); display: flex; align-items: center; justify-content: center; font-family: 'Syne', sans-serif; font-size: 12px; font-weight: 800; color: var(--cd-black); }
        .cd-appt-name { font-family: 'Syne', sans-serif; font-size: 14px; font-weight: 700; color: var(--cd-white); }
        .cd-appt-meta { font-size: 11px; color: var(--cd-muted); margin-top: 2px; }
        .cd-appt-right { display: flex; align-items: center; gap: 10px; flex-shrink: 0; }
        .cd-status-pill { font-family: 'Syne', sans-serif; font-size: 9px; font-weight: 700; letter-spacing: 0.1em; text-transform: uppercase; border-radius: 3px; padding: 4px 9px; border-width: 1px; border-style: solid; }
        .cd-btn { font-family: 'Syne', sans-serif; font-weight: 600; font-size: 10px; letter-spacing: 0.08em; text-transform: uppercase; color: var(--cd-light); background: none; border: 1px solid var(--cd-muted); padding: 6px 14px; border-radius: 3px; cursor: pointer; transition: all 0.15s; display: inline-flex; align-items: center; gap: 5px; text-decoration: none; }
        .cd-btn:hover { border-color: var(--cd-amber); color: var(--cd-amber); background: var(--cd-glow); }
        .cd-btn-danger:hover { border-color: var(--cd-red); color: var(--cd-red); background: rgba(192,57,43,0.08); }
        .cd-empty { text-align: center; padding: 60px 20px; }
        .cd-empty-icon { width: 48px; height: 48px; border-radius: 4px; border: 1px solid var(--cd-muted); margin: 0 auto 16px; display: flex; align-items: center; justify-content: center; color: var(--cd-muted); }
        .cd-empty-title { font-family: 'Syne', sans-serif; font-size: 14px; font-weight: 700; color: var(--cd-silver); margin-bottom: 6px; }
        .cd-empty-sub { font-size: 12px; color: var(--cd-muted); }
        .cd-scroll::-webkit-scrollbar { width: 4px; }
        .cd-scroll::-webkit-scrollbar-track { background: transparent; }
        .cd-scroll::-webkit-scrollbar-thumb { background: var(--cd-muted); border-radius: 2px; }
        @media (max-width: 768px) { .cd-header-inner, .cd-inner { padding: 0 20px; } .cd-kpi-grid { grid-template-columns: 1fr; } }
      `}</style>

      <Sidebar />

      <div className="cd" style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden', minWidth: 0 }}>
        {/* Page Header */}
        <div className="cd-page-header">
          <div className="cd-header-inner">
            <div>
              <div className="cd-eyebrow">Customer Portal</div>
              <h1 className="cd-page-title">My <span>Dashboard</span></h1>
              <p className="cd-page-sub">Welcome back{user?.name ? `, ${user.name}` : ''}. View your appointments and service history.</p>
            </div>
          </div>
        </div>

        <div className="cd-content cd-scroll">
          <div className="cd-inner">

            {/* KPI ROW */}
            <div className="cd-section-label">Overview</div>
            <div className="cd-kpi-grid">
              <div className="cd-kpi">
                <div className="cd-kpi-label">Upcoming</div>
                <div className="cd-kpi-value">{upcomingAppointments.length}</div>
                <div className="cd-kpi-icon">
                  <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg>
                </div>
              </div>
              <div className="cd-kpi">
                <div className="cd-kpi-label">Completed</div>
                <div className="cd-kpi-value">{pastAppointments.length}</div>
                <div className="cd-kpi-icon">
                  <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
                </div>
              </div>
              <div className="cd-kpi">
                <div className="cd-kpi-label">Total Services</div>
                <div className="cd-kpi-value">{appointments.length}</div>
                <div className="cd-kpi-icon">
                  <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"/></svg>
                </div>
              </div>
            </div>

            {/* TABS */}
            <div className="cd-section-label">Appointments</div>
            <div className="cd-tabs">
              {tabs.map(tab => (
                <button key={tab.id} className={`cd-tab ${activeTab === tab.id ? 'active' : ''}`} onClick={() => setActiveTab(tab.id)}>
                  {tab.icon}
                  {tab.label}
                  <span className="cd-tab-count">{tab.count}</span>
                </button>
              ))}
            </div>

            {/* APPOINTMENTS LIST */}
            <div className="cd-panel">
              <div className="cd-panel-header">
                <div className="cd-panel-title">{activeTab === 'appointments' ? 'Upcoming Appointments' : 'Service History'}</div>
                <Link to="/booking" className="cd-btn">
                  <svg width="11" height="11" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 4v16m8-8H4"/></svg>
                  Book New
                </Link>
              </div>
              <div className="cd-panel-body">
                {displayAppointments.length === 0 ? (
                  <div className="cd-empty">
                    <div className="cd-empty-icon">
                      <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg>
                    </div>
                    <div className="cd-empty-title">No appointments</div>
                    <div className="cd-empty-sub">{activeTab === 'appointments' ? 'Book your first appointment to get started' : 'No past appointments found'}</div>
                  </div>
                ) : displayAppointments.map((a, i) => {
                  const st = getStatusStyle(a.status)
                  return (
                    <div key={a.id || i} className="cd-appt-row">
                      <div className="cd-appt-left">
                        <div className="cd-appt-avatar">{initials(a.service_name || a.service || 'S')}</div>
                        <div>
                          <div className="cd-appt-name">{a.service_name || a.service || 'Service'}</div>
                          <div className="cd-appt-meta">
                            {a.vehicle || a.vehicle_info || 'Vehicle'} · {a.appointment_date || a.date || ''} {a.appointment_time || a.time || ''}
                          </div>
                        </div>
                      </div>
                      <div className="cd-appt-right">
                        <span className="cd-status-pill" style={{ background: st.bg, borderColor: st.border, color: st.color }}>
                          {a.status || 'pending'}
                        </span>
                        {activeTab === 'appointments' && (
                          <>
                            <button className="cd-btn">
                              <svg width="11" height="11" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg>
                              Reschedule
                            </button>
                            <button className="cd-btn cd-btn-danger">
                              <svg width="11" height="11" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"/></svg>
                              Cancel
                            </button>
                          </>
                        )}
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CustomerDashboard
