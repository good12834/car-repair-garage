import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import Sidebar from '../components/layout/Sidebar'
import ApiService from '../services/api'
import { useAuth } from '../contexts/AuthContext'

/* ── REVENUE SPARKLINE ──────────────────────── */
const RevenueSparkline = ({ data }) => {
  if (!data || data.length === 0) return null
  const max = Math.max(...data.map(d => d.revenue))
  const w = 400; const h = 80
  const pts = data.map((d, i) => {
    const x = (i / (data.length - 1)) * (w - 20) + 10
    const y = h - ((d.revenue / max) * (h - 16)) - 8
    return `${x},${y}`
  }).join(' ')

  return (
    <svg viewBox={`0 0 ${w} ${h}`} style={{ width: '100%', height: '80px', overflow: 'visible' }}>
      <defs>
        <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#e8810a" stopOpacity="0.3"/>
          <stop offset="100%" stopColor="#e8810a" stopOpacity="0"/>
        </linearGradient>
      </defs>
      <polygon points={`10,${h} ${pts} ${w - 10},${h}`} fill="url(#revGrad)" />
      <polyline points={pts} fill="none" stroke="#e8810a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      {data.map((d, i) => {
        const x = (i / (data.length - 1)) * (w - 20) + 10
        const y = h - ((d.revenue / max) * (h - 16)) - 8
        return <circle key={i} cx={x} cy={y} r="3" fill="#e8810a" />
      })}
    </svg>
  )
}

/* ── MAIN DASHBOARD ─────────────────────────── */
const Dashboard = () => {
  const { user } = useAuth()
  const [loading, setLoading] = useState(true)
  const [stats, setStats] = useState({ totalCustomers: 0, monthlyRevenue: 0, appointmentsToday: 0, pendingInvoices: 0 })
  const [revenueData, setRevenueData] = useState([])
  const [recentAppointments, setRecentAppointments] = useState([])
  const [serviceBreakdown, setServiceBreakdown] = useState([])

  const alerts = [
    { type: 'warn', title: 'Low Inventory', body: 'Oil filters running low — reorder soon' },
    { type: 'info', title: 'Staff Update', body: 'New mechanic starting next week' },
    { type: 'success', title: 'Goal Achieved', body: 'Revenue target exceeded by 15%' },
  ]

  useEffect(() => { loadDashboard() }, [])

  const loadDashboard = async () => {
    try {
      const [customersRes, appointmentsRes] = await Promise.all([
        ApiService.get('/customers'),
        ApiService.get('/appointments')
      ])
      const customers = customersRes.data || []
      const appointments = appointmentsRes.data || []
      setStats({
        totalCustomers: customers.length,
        monthlyRevenue: 28000,
        appointmentsToday: appointments.filter(a => a.appointment_date === new Date().toISOString().split('T')[0]).length,
        pendingInvoices: 8
      })
      setRecentAppointments(appointments.slice(0, 4))
      setRevenueData([
        { month: 'Jan', revenue: 12000 }, { month: 'Feb', revenue: 15000 },
        { month: 'Mar', revenue: 18000 }, { month: 'Apr', revenue: 22000 },
        { month: 'May', revenue: 25000 }, { month: 'Jun', revenue: 28000 },
      ])
      setServiceBreakdown([
        { name: 'Oil Change', count: 45 }, { name: 'Brake Service', count: 23 },
        { name: 'Tire Rotation', count: 18 }, { name: 'Engine Tune-up', count: 12 },
        { name: 'Diagnostic Scan', count: 15 },
      ])
    } catch (error) {
      console.error('Error loading dashboard:', error)
    } finally {
      setLoading(false)
    }
  }

  const statusStyle = (status) => {
    if (status === 'completed') return { bg: 'rgba(34,197,94,0.1)', border: 'rgba(34,197,94,0.25)', color: '#86efac' }
    if (status === 'in-progress') return { bg: 'rgba(232,129,10,0.1)', border: 'rgba(232,129,10,0.25)', color: '#fbbf24' }
    return { bg: 'rgba(99,102,241,0.1)', border: 'rgba(99,102,241,0.25)', color: '#a5b4fc' }
  }

  const alertStyle = (type) => {
    if (type === 'warn') return { dot: '#f59e0b', bg: 'rgba(245,158,11,0.07)', border: 'rgba(245,158,11,0.2)' }
    if (type === 'info') return { dot: '#60a5fa', bg: 'rgba(96,165,250,0.07)', border: 'rgba(96,165,250,0.2)' }
    return { dot: '#22c55e', bg: 'rgba(34,197,94,0.07)', border: 'rgba(34,197,94,0.2)' }
  }

  const kpis = [
    { label: 'Total Customers', value: stats.totalCustomers, change: '+12%', positive: true,
      icon: <svg width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"/></svg> },
    { label: 'Monthly Revenue', value: `$${stats.monthlyRevenue.toLocaleString()}`, change: '+8%', positive: true,
      icon: <svg width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"/></svg> },
    { label: 'Appointments Today', value: stats.appointmentsToday, change: '+3', positive: true,
      icon: <svg width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg> },
    { label: 'Pending Invoices', value: stats.pendingInvoices, change: '-2', positive: false,
      icon: <svg width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/></svg> },
  ]

  const quickActions = [
    { title: 'Appointments', description: 'View and schedule customer appointments', link: '/appointments',
      icon: <svg width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg> },
    { title: 'Customers', description: 'Access customer information and history', link: '/customers',
      icon: <svg width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"/></svg> },
    { title: 'Vehicles', description: 'Manage vehicle records and service history', link: '/vehicles',
      icon: <svg width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1m-6-1a1 1 0 001 1h1M5 17a2 2 0 104 0m-4 0a2 2 0 114 0m6 0a2 2 0 104 0m-4 0a2 2 0 114 0"/></svg> },
    { title: 'Reports', description: 'View revenue, expenses and profit reports', link: '/reports',
      icon: <svg width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M16 8v8m-4-5v5m-4-2v2m-2 4h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg> },
    { title: 'Invoices', description: 'Manage invoices and payments', link: '/invoices',
      icon: <svg width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/></svg> },
    { title: 'Settings', description: 'Configure system settings and staff', link: '/settings',
      icon: <svg width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"/><circle cx="12" cy="12" r="3" strokeWidth="1.8"/></svg> },
  ]

  const maxServiceCount = serviceBreakdown.length > 0 ? Math.max(...serviceBreakdown.map(s => s.count)) : 1

  if (loading) {
    return (
      <div style={{ display: 'flex', height: '100vh', background: 'var(--db-black)', overflow: 'hidden' }}>
        <Sidebar />
        <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ textAlign: 'center' }}>
            <div style={{ width: '40px', height: '40px', margin: '0 auto 16px', border: '3px solid var(--db-muted)', borderTopColor: 'var(--db-amber)', borderRadius: '50%', animation: 'dbSpin 0.8s linear infinite' }}/>
            <style>{`@keyframes dbSpin { to { transform: rotate(360deg); } }`}</style>
            <p style={{ color: 'var(--db-silver)', fontFamily: 'DM Sans, sans-serif', fontSize: '13px' }}>Loading dashboard...</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div style={{ display: 'flex', height: '100vh', background: 'var(--db-black)', overflow: 'hidden' }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:wght@300;400;500&display=swap');
        :root {
          --db-black: #0a0a0b; --db-charcoal: #141416; --db-iron: #1e1e22;
          --db-muted: #3a3a42; --db-silver: #8a8a9a; --db-light: #c8c8d4;
          --db-white: #f4f4f6; --db-amber: #e8810a; --db-amber-h: #f59e0b;
          --db-red: #c0392b; --db-border: rgba(255,255,255,0.07); --db-glow: rgba(232,129,10,0.10);
        }
        .db { font-family: 'DM Sans', sans-serif; color: var(--db-silver); }
        .db-page-header { background: var(--db-charcoal); border-bottom: 1px solid var(--db-border); padding: 40px 0 36px; flex-shrink: 0; }
        .db-header-inner { max-width: 1280px; margin: 0 auto; padding: 0 40px; display: flex; align-items: flex-end; justify-content: space-between; gap: 24px; }
        .db-eyebrow { font-family: 'Syne', sans-serif; font-size: 10px; font-weight: 700; letter-spacing: 0.18em; text-transform: uppercase; color: var(--db-amber); margin-bottom: 8px; display: flex; align-items: center; gap: 10px; }
        .db-eyebrow::before { content: ''; width: 20px; height: 1px; background: var(--db-amber); }
        .db-page-title { font-family: 'Syne', sans-serif; font-size: clamp(28px, 4vw, 44px); font-weight: 800; letter-spacing: -0.03em; color: var(--db-white); line-height: 1.0; }
        .db-page-title span { color: var(--db-amber); }
        .db-page-sub { font-size: 13px; color: var(--db-silver); font-weight: 300; margin-top: 6px; }
        .db-header-time { text-align: right; flex-shrink: 0; }
        .db-header-date { font-family: 'Syne', sans-serif; font-size: 13px; font-weight: 600; color: var(--db-light); letter-spacing: 0.02em; }
        .db-header-live { display: flex; align-items: center; gap: 6px; justify-content: flex-end; margin-top: 4px; font-family: 'Syne', sans-serif; font-size: 10px; font-weight: 700; letter-spacing: 0.12em; text-transform: uppercase; color: #22c55e; }
        .db-live-dot { width: 6px; height: 6px; border-radius: 50%; background: #22c55e; box-shadow: 0 0 8px rgba(34,197,94,0.5); animation: dbPulse 2s infinite; }
        @keyframes dbPulse { 0%,100%{opacity:1} 50%{opacity:0.4} }
        .db-content { flex: 1; padding: 48px 0 64px; background: var(--db-black); overflow-y: auto; }
        .db-inner { max-width: 1280px; margin: 0 auto; padding: 0 40px; }
        .db-section-label { font-family: 'Syne', sans-serif; font-size: 10px; font-weight: 700; letter-spacing: 0.16em; text-transform: uppercase; color: var(--db-muted); margin-bottom: 16px; display: flex; align-items: center; gap: 10px; }
        .db-section-label::after { content: ''; flex: 1; height: 1px; background: linear-gradient(to right, var(--db-muted), transparent); }
        .db-kpi-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 1px; background: var(--db-border); border: 1px solid var(--db-border); border-radius: 6px; overflow: hidden; margin-bottom: 48px; }
        .db-kpi { background: var(--db-charcoal); padding: 28px 24px; display: flex; flex-direction: column; gap: 16px; position: relative; overflow: hidden; transition: background 0.2s; }
        .db-kpi:hover { background: var(--db-iron); }
        .db-kpi::before { content: ''; position: absolute; top: 0; left: 0; right: 0; height: 2px; background: linear-gradient(to right, var(--db-amber), var(--db-red)); transform: scaleX(0); transform-origin: left; transition: transform 0.35s ease; }
        .db-kpi:hover::before { transform: scaleX(1); }
        .db-kpi-top { display: flex; align-items: flex-start; justify-content: space-between; }
        .db-kpi-icon { width: 38px; height: 38px; flex-shrink: 0; border: 1px solid var(--db-muted); border-radius: 4px; display: flex; align-items: center; justify-content: center; color: var(--db-amber); transition: all 0.2s; }
        .db-kpi:hover .db-kpi-icon { border-color: var(--db-amber); background: var(--db-glow); }
        .db-kpi-label { font-family: 'Syne', sans-serif; font-size: 10px; font-weight: 700; letter-spacing: 0.1em; text-transform: uppercase; color: var(--db-muted); }
        .db-kpi-value { font-family: 'Syne', sans-serif; font-size: 32px; font-weight: 800; color: var(--db-white); letter-spacing: -0.03em; line-height: 1; margin-top: 8px; }
        .db-kpi-change { font-family: 'Syne', sans-serif; font-size: 10px; font-weight: 700; letter-spacing: 0.08em; display: flex; align-items: center; gap: 4px; }
        .db-kpi-change.pos { color: #22c55e; }
        .db-kpi-change.neg { color: var(--db-red); }
        .db-chart-card { background: var(--db-charcoal); border: 1px solid var(--db-border); border-radius: 6px; padding: 28px; margin-bottom: 48px; overflow: hidden; }
        .db-chart-header { display: flex; align-items: flex-start; justify-content: space-between; margin-bottom: 24px; gap: 16px; }
        .db-chart-title { font-family: 'Syne', sans-serif; font-size: 15px; font-weight: 800; color: var(--db-white); letter-spacing: -0.01em; }
        .db-chart-total { font-family: 'Syne', sans-serif; font-size: 24px; font-weight: 800; color: var(--db-amber); letter-spacing: -0.02em; }
        .db-chart-period { font-size: 11px; color: var(--db-muted); margin-top: 2px; font-family: 'Syne', sans-serif; font-weight: 600; letter-spacing: 0.08em; text-transform: uppercase; }
        .db-chart-months { display: flex; justify-content: space-between; padding: 0 10px; font-family: 'Syne', sans-serif; font-size: 10px; font-weight: 700; letter-spacing: 0.1em; text-transform: uppercase; color: var(--db-muted); margin-top: 8px; }
        .db-actions-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1px; background: var(--db-border); border: 1px solid var(--db-border); border-radius: 6px; overflow: hidden; margin-bottom: 48px; }
        .db-action-card { background: var(--db-charcoal); padding: 24px 24px 28px; position: relative; overflow: hidden; text-decoration: none; display: block; transition: background 0.2s ease; }
        .db-action-card::before { content: ''; position: absolute; top: 0; left: 0; right: 0; height: 2px; background: linear-gradient(to right, var(--db-amber), var(--db-red)); transform: scaleX(0); transform-origin: left; transition: transform 0.35s ease; }
        .db-action-card:hover { background: var(--db-iron); }
        .db-action-card:hover::before { transform: scaleX(1); }
        .db-action-icon { width: 40px; height: 40px; flex-shrink: 0; border: 1px solid var(--db-muted); border-radius: 4px; display: flex; align-items: center; justify-content: center; color: var(--db-amber); margin-bottom: 16px; transition: all 0.2s; }
        .db-action-card:hover .db-action-icon { border-color: var(--db-amber); background: var(--db-glow); }
        .db-action-title { font-family: 'Syne', sans-serif; font-size: 14px; font-weight: 800; color: var(--db-white); margin-bottom: 6px; letter-spacing: -0.01em; }
        .db-action-desc { font-size: 12px; color: var(--db-silver); line-height: 1.6; }
        .db-action-arrow { position: absolute; bottom: 24px; right: 20px; color: var(--db-muted); transition: color 0.2s, transform 0.2s; }
        .db-action-card:hover .db-action-arrow { color: var(--db-amber); transform: translateX(3px); }
        .db-bottom-grid { display: grid; grid-template-columns: 1.4fr 1fr 1fr; gap: 16px; }
        .db-panel { background: var(--db-charcoal); border: 1px solid var(--db-border); border-radius: 6px; overflow: hidden; }
        .db-panel-header { padding: 20px 24px; border-bottom: 1px solid var(--db-border); display: flex; align-items: center; justify-content: space-between; }
        .db-panel-title { font-family: 'Syne', sans-serif; font-size: 13px; font-weight: 800; color: var(--db-white); letter-spacing: -0.01em; }
        .db-panel-link { font-family: 'Syne', sans-serif; font-size: 10px; font-weight: 700; letter-spacing: 0.1em; text-transform: uppercase; color: var(--db-amber); text-decoration: none; display: flex; align-items: center; gap: 4px; transition: opacity 0.2s; }
        .db-panel-link:hover { opacity: 0.75; }
        .db-panel-body { padding: 0; }
        .db-appt-row { display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 14px 24px; border-bottom: 1px solid var(--db-border); transition: background 0.15s; }
        .db-appt-row:last-child { border-bottom: none; }
        .db-appt-row:hover { background: var(--db-iron); }
        .db-appt-avatar { width: 30px; height: 30px; border-radius: 3px; flex-shrink: 0; background: linear-gradient(135deg, var(--db-amber), var(--db-red)); display: flex; align-items: center; justify-content: center; font-family: 'Syne', sans-serif; font-size: 11px; font-weight: 800; color: var(--db-black); }
        .db-appt-name { font-family: 'Syne', sans-serif; font-size: 13px; font-weight: 700; color: var(--db-white); }
        .db-appt-meta { font-size: 11px; color: var(--db-muted); margin-top: 1px; }
        .db-status-pill { font-family: 'Syne', sans-serif; font-size: 9px; font-weight: 700; letter-spacing: 0.1em; text-transform: uppercase; border-radius: 3px; padding: 4px 8px; border-width: 1px; border-style: solid; flex-shrink: 0; }
        .db-alert-row { display: flex; align-items: flex-start; gap: 12px; padding: 14px 20px; border-bottom: 1px solid var(--db-border); border-radius: 0; margin: 0 4px; }
        .db-alert-row:last-child { border-bottom: none; margin-bottom: 4px; }
        .db-alert-inner { border-radius: 4px; padding: 12px 14px; border-width: 1px; border-style: solid; display: flex; gap: 10px; align-items: flex-start; width: 100%; }
        .db-alert-dot { width: 6px; height: 6px; border-radius: 50%; flex-shrink: 0; margin-top: 3px; }
        .db-alert-title { font-family: 'Syne', sans-serif; font-size: 12px; font-weight: 700; color: var(--db-light); margin-bottom: 2px; }
        .db-alert-body { font-size: 11px; color: var(--db-silver); line-height: 1.5; }
        .db-service-row { padding: 12px 20px; border-bottom: 1px solid var(--db-border); }
        .db-service-row:last-child { border-bottom: none; }
        .db-service-row-head { display: flex; justify-content: space-between; align-items: baseline; margin-bottom: 6px; }
        .db-service-name { font-size: 12px; font-weight: 500; color: var(--db-light); }
        .db-service-count { font-family: 'Syne', sans-serif; font-size: 11px; font-weight: 700; color: var(--db-amber); }
        .db-service-bar-bg { height: 3px; background: var(--db-iron); border-radius: 2px; overflow: hidden; }
        .db-service-bar-fill { height: 100%; border-radius: 2px; background: linear-gradient(to right, var(--db-amber-h), var(--db-amber)); transition: width 0.6s ease; }
        .db-scroll::-webkit-scrollbar { width: 4px; }
        .db-scroll::-webkit-scrollbar-track { background: transparent; }
        .db-scroll::-webkit-scrollbar-thumb { background: var(--db-muted); border-radius: 2px; }
        @media (max-width: 1200px) { .db-bottom-grid { grid-template-columns: 1fr 1fr; } .db-actions-grid { grid-template-columns: repeat(2, 1fr); } .db-kpi-grid { grid-template-columns: repeat(2, 1fr); } }
        @media (max-width: 768px) { .db-header-inner, .db-inner { padding: 0 20px; } .db-kpi-grid { grid-template-columns: 1fr 1fr; } .db-actions-grid { grid-template-columns: 1fr; } .db-bottom-grid { grid-template-columns: 1fr; } }
      `}</style>

      <Sidebar />

      <div className="db" style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden', minWidth: 0 }}>
        {/* Page Header */}
        <div className="db-page-header">
          <div className="db-header-inner">
            <div>
              <div className="db-eyebrow">Admin Panel</div>
              <h1 className="db-page-title">Operations <span>Dashboard</span></h1>
              <p className="db-page-sub">Welcome back{user?.name ? `, ${user.name}` : ''}. Here's your garage overview.</p>
            </div>
            <div className="db-header-time">
              <div className="db-header-date">{new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })}</div>
              <div className="db-header-live"><div className="db-live-dot" />Live data</div>
            </div>
          </div>
        </div>

        <div className="db-content db-scroll">
          <div className="db-inner">

            {/* KPI ROW */}
            <div className="db-section-label">Key Metrics</div>
            <div className="db-kpi-grid">
              {kpis.map((s) => (
                <div key={s.label} className="db-kpi">
                  <div className="db-kpi-top">
                    <div>
                      <div className="db-kpi-label">{s.label}</div>
                      <div className="db-kpi-value">{s.value}</div>
                    </div>
                    <div className="db-kpi-icon">{s.icon}</div>
                  </div>
                  <div className={`db-kpi-change ${s.positive ? 'pos' : 'neg'}`}>
                    <svg width="11" height="11" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d={s.positive ? "M5 15l7-7 7 7" : "M19 9l-7 7-7-7"} />
                    </svg>
                    {s.change} from last month
                  </div>
                </div>
              ))}
            </div>

            {/* REVENUE CHART */}
            <div className="db-section-label">Revenue Trend</div>
            <div className="db-chart-card">
              <div className="db-chart-header">
                <div>
                  <div className="db-chart-title">Monthly Revenue</div>
                  <div className="db-chart-period">Jan – Jun 2024</div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div className="db-chart-total">$120,000</div>
                  <div className="db-chart-period">6-month total</div>
                </div>
              </div>
              <RevenueSparkline data={revenueData} />
              <div className="db-chart-months">
                {revenueData.map(d => <span key={d.month}>{d.month}</span>)}
              </div>
            </div>

            {/* QUICK ACTIONS */}
            <div className="db-section-label">Quick Actions</div>
            <div className="db-actions-grid">
              {quickActions.map((a) => (
                <Link key={a.title} to={a.link} className="db-action-card">
                  <div className="db-action-icon">{a.icon}</div>
                  <div className="db-action-title">{a.title}</div>
                  <div className="db-action-desc">{a.description}</div>
                  <div className="db-action-arrow">
                    <svg width="14" height="14" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"/>
                    </svg>
                  </div>
                </Link>
              ))}
            </div>

            {/* BOTTOM PANELS */}
            <div className="db-section-label">Activity &amp; Alerts</div>
            <div className="db-bottom-grid">

              {/* Recent Appointments */}
              <div className="db-panel">
                <div className="db-panel-header">
                  <div className="db-panel-title">Recent Appointments</div>
                  <Link to="/appointments" className="db-panel-link">
                    View all
                    <svg width="11" height="11" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7"/>
                    </svg>
                  </Link>
                </div>
                <div className="db-panel-body">
                  {recentAppointments.length === 0 ? (
                    <div style={{ padding: '24px', textAlign: 'center', color: 'var(--db-muted)', fontSize: '13px' }}>No appointments found</div>
                  ) : recentAppointments.map((a, i) => {
                    const s = statusStyle(a.status || 'scheduled')
                    const initials = (a.customer_name || a.customerName || 'NA').split(' ').map(n => n[0]).join('').slice(0, 2)
                    return (
                      <div key={i} className="db-appt-row">
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flex: 1, minWidth: 0 }}>
                          <div className="db-appt-avatar">{initials}</div>
                          <div style={{ minWidth: 0 }}>
                            <div className="db-appt-name">{a.customer_name || a.customerName}</div>
                            <div className="db-appt-meta">{a.service_name || a.service || 'Service'} · {a.appointment_time || a.time || ''}</div>
                          </div>
                        </div>
                        <div className="db-status-pill" style={{ background: s.bg, borderColor: s.border, color: s.color }}>
                          {a.status || 'scheduled'}
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>

              {/* System Alerts */}
              <div className="db-panel">
                <div className="db-panel-header">
                  <div className="db-panel-title">System Alerts</div>
                </div>
                <div className="db-panel-body" style={{ padding: '8px 0' }}>
                  {alerts.map((al, i) => {
                    const st = alertStyle(al.type)
                    return (
                      <div key={i} className="db-alert-row">
                        <div className="db-alert-inner" style={{ background: st.bg, borderColor: st.border }}>
                          <div className="db-alert-dot" style={{ background: st.dot }} />
                          <div>
                            <div className="db-alert-title">{al.title}</div>
                            <div className="db-alert-body">{al.body}</div>
                          </div>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>

              {/* Service Breakdown */}
              <div className="db-panel">
                <div className="db-panel-header">
                  <div className="db-panel-title">Top Services</div>
                  <Link to="/services" className="db-panel-link">
                    Manage
                    <svg width="11" height="11" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7"/>
                    </svg>
                  </Link>
                </div>
                <div className="db-panel-body">
                  {serviceBreakdown.map((s) => (
                    <div key={s.name} className="db-service-row">
                      <div className="db-service-row-head">
                        <span className="db-service-name">{s.name}</span>
                        <span className="db-service-count">{s.count}</span>
                      </div>
                      <div className="db-service-bar-bg">
                        <div className="db-service-bar-fill" style={{ width: `${(s.count / maxServiceCount) * 100}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard
