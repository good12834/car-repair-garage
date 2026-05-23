import React, { useState } from 'react'
import Header from '../components/layout/Header'
import Sidebar from '../components/layout/Sidebar'

/* ── DATA ─────────────────────────────────────── */
const financialData = [
  { month: 'Jan', revenue: 12500, profit: 8500, expenses: 4000 },
  { month: 'Feb', revenue: 11800, profit: 7800, expenses: 4000 },
  { month: 'Mar', revenue: 14200, profit: 9200, expenses: 5000 },
  { month: 'Apr', revenue: 13800, profit: 8800, expenses: 5000 },
  { month: 'May', revenue: 15600, profit: 10100, expenses: 5500 },
  { month: 'Jun', revenue: 14900, profit: 9400, expenses: 5500 },
]

const serviceData = [
  { service: 'Oil Change', count: 45, revenue: 6750 },
  { service: 'Brake Service', count: 28, revenue: 11200 },
  { service: 'Tire Rotation', count: 32, revenue: 3200 },
  { service: 'Engine Repair', count: 18, revenue: 12600 },
  { service: 'AC Service', count: 22, revenue: 6600 },
]

const appointmentData = [
  { date: 'Mon', count: 5, completed: 4, cancelled: 1 },
  { date: 'Tue', count: 8, completed: 7, cancelled: 1 },
  { date: 'Wed', count: 6, completed: 5, cancelled: 1 },
  { date: 'Thu', count: 9, completed: 8, cancelled: 1 },
  { date: 'Fri', count: 7, completed: 6, cancelled: 1 },
  { date: 'Sat', count: 10, completed: 9, cancelled: 1 },
  { date: 'Sun', count: 4, completed: 3, cancelled: 1 },
]

const topServices = [
  { name: 'Engine Repair', revenue: 12600, count: 18, growth: 8 },
  { name: 'Brake Service', revenue: 11200, count: 28, growth: 12 },
  { name: 'Oil Change', revenue: 6750, count: 45, growth: 15 },
  { name: 'AC Service', revenue: 6600, count: 22, growth: -3 },
  { name: 'Tire Rotation', revenue: 3200, count: 32, growth: 5 },
]

const insights = [
  {
    title: 'Revenue Growth',
    body: '12.5% increase compared to last period',
    color: '#22c55e',
    icon: (
      <svg width="15" height="15" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"/>
      </svg>
    ),
  },
  {
    title: 'Customer Retention',
    body: '78% of customers returned for service',
    color: '#f59e0b',
    icon: (
      <svg width="15" height="15" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"/>
      </svg>
    ),
  },
  {
    title: 'Service Efficiency',
    body: 'Average service time reduced by 15 minutes',
    color: '#60a5fa',
    icon: (
      <svg width="15" height="15" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>
      </svg>
    ),
  },
]

const kpis = [
  {
    label: 'Total Revenue', value: '$82,800', change: '+12.5%', pos: true,
    icon: <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>,
  },
  {
    label: 'Net Profit', value: '$53,800', change: '+8.3%', pos: true,
    icon: <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"/></svg>,
  },
  {
    label: 'Services Done', value: '145', change: '+15.2%', pos: true,
    icon: <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"/><circle cx="12" cy="12" r="3" strokeWidth="1.8"/></svg>,
  },
  {
    label: 'Completion Rate', value: '89.7%', change: '+2.1%', pos: true,
    icon: <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>,
  },
]

const reportTypes = [
  { id: 'financial', label: 'Financial' },
  { id: 'services', label: 'Services' },
  { id: 'customers', label: 'Customers' },
  { id: 'inventory', label: 'Inventory' },
]

const dateRanges = [
  { value: 'week', label: 'Last 7 Days' },
  { value: 'month', label: 'Last 30 Days' },
  { value: 'quarter', label: 'Last Quarter' },
  { value: 'year', label: 'Last Year' },
]

/* ── INLINE CHARTS ────────────────────────────── */
const W = 520; const H = 140

const FinancialChart = () => {
  const maxRev = Math.max(...financialData.map(d => d.revenue))
  const pts = (key, color, filled) => {
    const points = financialData.map((d, i) => {
      const x = (i / (financialData.length - 1)) * (W - 32) + 16
      const y = H - (d[key] / maxRev) * (H - 20) - 8
      return [x, y]
    })
    const line = points.map(([x, y]) => `${x},${y}`).join(' ')
    const area = `16,${H} ${line} ${W - 16},${H}`
    return (
      <g key={key}>
        {filled && <polygon points={area} fill={color} opacity="0.08"/>}
        <polyline points={line} fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        {points.map(([x, y], i) => <circle key={i} cx={x} cy={y} r="3" fill={color}/>)}
      </g>
    )
  }
  return (
    <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%', height: `${H}px`, overflow: 'visible' }}>
      {pts('revenue', '#e8810a', true)}
      {pts('profit', '#22c55e', false)}
      {pts('expenses', '#ef4444', false)}
    </svg>
  )
}

const DonutChart = () => {
  const total = serviceData.reduce((a, d) => a + d.revenue, 0)
  const colors = ['#e8810a', '#f59e0b', '#22c55e', '#60a5fa', '#a78bfa']
  let angle = 0
  const slices = serviceData.map((d, i) => {
    const pct = d.revenue / total
    const a1 = angle * Math.PI / 180
    const a2 = (angle + pct * 360) * Math.PI / 180
    const r = 55; const cx = 70; const cy = 70
    const x1 = cx + r * Math.sin(a1); const y1 = cy - r * Math.cos(a1)
    const x2 = cx + r * Math.sin(a2); const y2 = cy - r * Math.cos(a2)
    const large = pct > 0.5 ? 1 : 0
    const path = `M ${cx} ${cy} L ${x1} ${y1} A ${r} ${r} 0 ${large} 1 ${x2} ${y2} Z`
    angle += pct * 360
    return <path key={i} d={path} fill={colors[i]} opacity="0.9"/>
  })
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '20px', flexWrap: 'wrap' }}>
      <svg viewBox="0 0 140 140" style={{ width: '120px', height: '120px', flexShrink: 0 }}>
        {slices}
        <circle cx="70" cy="70" r="32" fill="#1e1e22"/>
        <text x="70" y="74" textAnchor="middle" fill="#f4f4f6" fontSize="11" fontFamily="Syne" fontWeight="800">Rev</text>
      </svg>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
        {serviceData.map((d, i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '12px' }}>
            <div style={{ width: '8px', height: '8px', borderRadius: '2px', background: colors[i], flexShrink: 0 }}/>
            <span style={{ color: '#8a8a9a', fontFamily: 'DM Sans' }}>{d.service}</span>
            <span style={{ color: '#e8810a', fontFamily: 'Syne', fontWeight: 700, marginLeft: 'auto', paddingLeft: '12px' }}>${(d.revenue / 1000).toFixed(1)}k</span>
          </div>
        ))}
      </div>
    </div>
  )
}

const BarChart = () => {
  const maxCount = Math.max(...appointmentData.map(d => d.count))
  const barW = 32; const gap = 16
  const totalW = appointmentData.length * (barW + gap) - gap
  return (
    <svg viewBox={`0 0 ${totalW + 20} ${H}`} style={{ width: '100%', height: `${H}px` }}>
      {appointmentData.map((d, i) => {
        const x = i * (barW + gap) + 10
        const h = (d.completed / maxCount) * (H - 24)
        const hc = (d.cancelled / maxCount) * (H - 24)
        return (
          <g key={i}>
            <rect x={x} y={H - h - hc} width={barW} height={hc} fill="#ef4444" opacity="0.6" rx="2"/>
            <rect x={x} y={H - h} width={barW} height={h} fill="#e8810a" opacity="0.85" rx="2"/>
            <text x={x + barW / 2} y={H + 14} textAnchor="middle" fill="#3a3a42" fontSize="10" fontFamily="Syne" fontWeight="700">{d.date}</text>
          </g>
        )
      })}
    </svg>
  )
}

/* ── MAIN ─────────────────────────────────────── */
const Reports = () => {
  const [reportType, setReportType] = useState('financial')
  const [dateRange, setDateRange] = useState('month')
  const [exportOpen, setExportOpen] = useState(false)

  const exportReport = (fmt) => {
    setExportOpen(false)
    alert(`Exporting as ${fmt.toUpperCase()}`)
  }

  return (
    <div style={{ display: 'flex', height: '100vh', background: 'var(--rp-black)', overflow: 'hidden' }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:wght@300;400;500&display=swap');

        :root {
          --rp-black:    #0a0a0b;
          --rp-charcoal: #141416;
          --rp-iron:     #1e1e22;
          --rp-muted:    #3a3a42;
          --rp-silver:   #8a8a9a;
          --rp-light:    #c8c8d4;
          --rp-white:    #f4f4f6;
          --rp-amber:    #e8810a;
          --rp-amber-h:  #f59e0b;
          --rp-red:      #c0392b;
          --rp-border:   rgba(255,255,255,0.07);
          --rp-glow:     rgba(232,129,10,0.10);
        }

        .rp { font-family: 'DM Sans', sans-serif; }

        /* Scrollbar */
        .rp-scroll::-webkit-scrollbar { width: 4px; }
        .rp-scroll::-webkit-scrollbar-track { background: transparent; }
        .rp-scroll::-webkit-scrollbar-thumb { background: var(--rp-muted); border-radius: 2px; }

        /* ── TOP BAR ── */
        .rp-topbar {
          height: 64px; flex-shrink: 0;
          background: var(--rp-charcoal);
          border-bottom: 1px solid var(--rp-border);
          display: flex; align-items: center; justify-content: space-between;
          padding: 0 32px; gap: 16px;
        }
        .rp-topbar-left { display: flex; flex-direction: column; }
        .rp-eyebrow {
          font-family: 'Syne', sans-serif; font-size: 9px; font-weight: 700;
          letter-spacing: 0.18em; text-transform: uppercase; color: var(--rp-amber);
          line-height: 1; margin-bottom: 3px;
        }
        .rp-page-title {
          font-family: 'Syne', sans-serif; font-size: 16px; font-weight: 800;
          color: var(--rp-white); letter-spacing: -0.01em; line-height: 1;
        }
        .rp-controls { display: flex; align-items: center; gap: 8px; }

        /* Selects */
        .rp-select {
          background: var(--rp-iron); border: 1px solid var(--rp-muted);
          border-radius: 4px; color: var(--rp-light);
          font-family: 'Syne', sans-serif; font-size: 11px; font-weight: 600;
          letter-spacing: 0.06em; padding: 8px 12px;
          outline: none; cursor: pointer; appearance: none; -webkit-appearance: none;
          transition: border-color 0.2s;
        }
        .rp-select:focus, .rp-select:hover { border-color: var(--rp-amber); }
        .rp-select option { background: var(--rp-iron); color: var(--rp-white); }

        /* Export */
        .rp-export-wrap { position: relative; }
        .rp-export-btn {
          font-family: 'Syne', sans-serif; font-size: 11px; font-weight: 700;
          letter-spacing: 0.08em; text-transform: uppercase;
          background: none; border: 1px solid var(--rp-muted);
          border-radius: 4px; color: var(--rp-light);
          padding: 8px 14px; cursor: pointer;
          display: flex; align-items: center; gap: 7px;
          transition: all 0.2s;
        }
        .rp-export-btn:hover { border-color: var(--rp-amber); color: var(--rp-amber); }
        .rp-export-menu {
          position: absolute; top: calc(100% + 6px); right: 0;
          background: var(--rp-iron); border: 1px solid var(--rp-border);
          border-radius: 4px; min-width: 140px; overflow: hidden;
          box-shadow: 0 16px 40px rgba(0,0,0,0.5);
          z-index: 50; animation: rpDrop 0.15s ease;
        }
        @keyframes rpDrop { from { opacity:0; transform:translateY(-6px); } to { opacity:1; transform:none; } }
        .rp-export-item {
          display: flex; align-items: center; gap: 10px;
          padding: 11px 16px; cursor: pointer; background: none; border: none;
          width: 100%; text-align: left;
          font-family: 'Syne', sans-serif; font-size: 11px; font-weight: 700;
          letter-spacing: 0.08em; text-transform: uppercase; color: var(--rp-light);
          transition: background 0.15s;
        }
        .rp-export-item:hover { background: rgba(255,255,255,0.04); color: var(--rp-amber); }
        .rp-export-dot { width: 6px; height: 6px; border-radius: 50%; }

        /* ── KPI STRIP ── */
        .rp-kpi-strip {
          display: flex; gap: 1px; background: var(--rp-border);
          border-bottom: 1px solid var(--rp-border); flex-shrink: 0;
        }
        .rp-kpi {
          flex: 1; background: var(--rp-charcoal);
          padding: 20px 24px; display: flex; align-items: center; gap: 14px;
          position: relative; overflow: hidden; transition: background 0.2s;
        }
        .rp-kpi::before {
          content: ''; position: absolute;
          top: 0; left: 0; right: 0; height: 2px;
          background: linear-gradient(to right, var(--rp-amber), var(--rp-red));
          transform: scaleX(0); transform-origin: left; transition: transform 0.3s;
        }
        .rp-kpi:hover { background: var(--rp-iron); }
        .rp-kpi:hover::before { transform: scaleX(1); }
        .rp-kpi-icon {
          width: 36px; height: 36px; flex-shrink: 0;
          border: 1px solid var(--rp-muted); border-radius: 4px;
          display: flex; align-items: center; justify-content: center;
          color: var(--rp-amber); transition: all 0.2s;
        }
        .rp-kpi:hover .rp-kpi-icon { border-color: var(--rp-amber); background: var(--rp-glow); }
        .rp-kpi-val {
          font-family: 'Syne', sans-serif; font-size: 22px; font-weight: 800;
          color: var(--rp-white); letter-spacing: -0.02em; line-height: 1;
        }
        .rp-kpi-label {
          font-family: 'Syne', sans-serif; font-size: 10px; font-weight: 700;
          letter-spacing: 0.1em; text-transform: uppercase; color: var(--rp-muted); margin-top: 2px;
        }
        .rp-kpi-change {
          font-family: 'Syne', sans-serif; font-size: 10px; font-weight: 700;
          letter-spacing: 0.06em; margin-top: 3px;
          display: flex; align-items: center; gap: 3px;
        }
        .rp-pos { color: #22c55e; }
        .rp-neg { color: var(--rp-red); }

        /* ── SCROLL AREA ── */
        .rp-content {
          flex: 1; overflow-y: auto; padding: 24px 32px 40px;
        }

        /* ── SECTION LABEL ── */
        .rp-section-label {
          font-family: 'Syne', sans-serif; font-size: 10px; font-weight: 700;
          letter-spacing: 0.16em; text-transform: uppercase; color: var(--rp-muted);
          margin-bottom: 16px; display: flex; align-items: center; gap: 10px;
        }
        .rp-section-label::after { content: ''; flex: 1; height: 1px; background: linear-gradient(to right, var(--rp-muted), transparent); }

        /* ── PANELS ── */
        .rp-panel {
          background: var(--rp-charcoal);
          border: 1px solid var(--rp-border); border-radius: 6px; overflow: hidden;
        }
        .rp-panel-header {
          padding: 16px 20px; border-bottom: 1px solid var(--rp-border);
          display: flex; align-items: center; justify-content: space-between;
        }
        .rp-panel-title {
          font-family: 'Syne', sans-serif; font-size: 13px; font-weight: 800;
          color: var(--rp-white); letter-spacing: -0.01em;
        }
        .rp-panel-body { padding: 20px; }
        .rp-legend {
          display: flex; gap: 16px; flex-wrap: wrap;
        }
        .rp-legend-item {
          display: flex; align-items: center; gap: 6px;
          font-family: 'Syne', sans-serif; font-size: 10px; font-weight: 700;
          letter-spacing: 0.08em; text-transform: uppercase; color: var(--rp-muted);
        }
        .rp-legend-dot { width: 8px; height: 2px; border-radius: 1px; }

        /* Chart grid */
        .rp-chart-row { display: grid; grid-template-columns: 1.6fr 1fr; gap: 16px; margin-bottom: 16px; }
        .rp-chart-row-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-bottom: 16px; }

        /* ── TABLE ── */
        .rp-table { width: 100%; border-collapse: separate; border-spacing: 0; }
        .rp-th {
          font-family: 'Syne', sans-serif; font-size: 9px; font-weight: 700;
          letter-spacing: 0.16em; text-transform: uppercase;
          color: var(--rp-muted); padding: 10px 16px;
          background: var(--rp-iron); border-bottom: 1px solid var(--rp-border);
          text-align: left; white-space: nowrap;
        }
        .rp-th:last-child { text-align: right; }
        .rp-tr { border-bottom: 1px solid var(--rp-border); transition: background 0.15s; }
        .rp-tr:last-child { border-bottom: none; }
        .rp-tr:hover { background: var(--rp-iron); }
        .rp-td { padding: 13px 16px; font-size: 13px; color: var(--rp-light); }
        .rp-td-name { font-family: 'Syne', sans-serif; font-weight: 700; color: var(--rp-white); font-size: 13px; }
        .rp-td-rev { font-family: 'Syne', sans-serif; font-weight: 700; color: var(--rp-amber); font-size: 14px; }
        .rp-td-r { text-align: right; }
        .rp-badge {
          font-family: 'Syne', sans-serif; font-size: 9px; font-weight: 700;
          letter-spacing: 0.1em; text-transform: uppercase;
          border-radius: 3px; padding: 3px 7px; border-width: 1px; border-style: solid;
          display: inline-flex; align-items: center; gap: 3px;
        }
        .rp-badge-pos { background: rgba(34,197,94,0.08); border-color: rgba(34,197,94,0.25); color: #86efac; }
        .rp-badge-neg { background: rgba(192,57,43,0.08); border-color: rgba(192,57,43,0.25); color: #f87171; }

        /* ── INSIGHTS STRIP ── */
        .rp-insights {
          display: grid; grid-template-columns: repeat(3, 1fr);
          gap: 1px; background: var(--rp-border);
          border: 1px solid var(--rp-border); border-radius: 6px;
          overflow: hidden; margin-bottom: 0;
        }
        .rp-insight {
          background: var(--rp-charcoal); padding: 22px 20px;
          display: flex; align-items: flex-start; gap: 14px;
          position: relative; overflow: hidden; transition: background 0.2s;
        }
        .rp-insight::before {
          content: ''; position: absolute;
          top: 0; left: 0; right: 0; height: 2px;
          background: linear-gradient(to right, var(--rp-amber), var(--rp-red));
          transform: scaleX(0); transform-origin: left; transition: transform 0.3s;
        }
        .rp-insight:hover { background: var(--rp-iron); }
        .rp-insight:hover::before { transform: scaleX(1); }
        .rp-insight-icon {
          width: 36px; height: 36px; flex-shrink: 0;
          border-radius: 4px; border: 1px solid;
          display: flex; align-items: center; justify-content: center;
        }
        .rp-insight-title {
          font-family: 'Syne', sans-serif; font-size: 13px; font-weight: 700;
          color: var(--rp-white); margin-bottom: 5px;
        }
        .rp-insight-body { font-size: 12px; color: var(--rp-silver); line-height: 1.6; }

        /* Responsive */
        @media (max-width: 1100px) {
          .rp-chart-row { grid-template-columns: 1fr; }
          .rp-chart-row-2 { grid-template-columns: 1fr; }
          .rp-insights { grid-template-columns: 1fr; }
          .rp-kpi-strip { flex-wrap: wrap; }
          .rp-kpi { flex: 1 1 45%; }
        }
        @media (max-width: 768px) {
          .rp-topbar, .rp-content { padding: 0 16px; }
          .rp-topbar { height: auto; flex-wrap: wrap; padding: 14px 16px; gap: 12px; }
          .rp-controls { flex-wrap: wrap; }
          .rp-kpi { flex: 1 1 100%; }
        }
      `}</style>

      <Sidebar />

      <div className="rp" style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden', minWidth: 0 }}>

        {/* Top bar */}
        <div className="rp-topbar">
          <div className="rp-topbar-left">
            <div className="rp-eyebrow">Admin Panel</div>
            <div className="rp-page-title">Reports & Analytics</div>
          </div>
          <div className="rp-controls">
            <select className="rp-select" value={reportType} onChange={e => setReportType(e.target.value)}>
              {reportTypes.map(r => <option key={r.id} value={r.id}>{r.label}</option>)}
            </select>
            <select className="rp-select" value={dateRange} onChange={e => setDateRange(e.target.value)}>
              {dateRanges.map(r => <option key={r.value} value={r.value}>{r.label}</option>)}
            </select>
            <div className="rp-export-wrap">
              <button className="rp-export-btn" onClick={() => setExportOpen(o => !o)}>
                <svg width="13" height="13" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"/>
                </svg>
                Export
                <svg width="11" height="11" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7"/>
                </svg>
              </button>
              {exportOpen && (
                <div className="rp-export-menu">
                  {[['PDF', '#ef4444'], ['Excel', '#22c55e'], ['CSV', '#60a5fa']].map(([fmt, color]) => (
                    <button key={fmt} className="rp-export-item" onClick={() => exportReport(fmt.toLowerCase())}>
                      <div className="rp-export-dot" style={{ background: color }}/>
                      {fmt}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* KPI strip */}
        <div className="rp-kpi-strip">
          {kpis.map(({ label, value, change, pos, icon }) => (
            <div key={label} className="rp-kpi">
              <div className="rp-kpi-icon">{icon}</div>
              <div>
                <div className="rp-kpi-val">{value}</div>
                <div className="rp-kpi-label">{label}</div>
                <div className={`rp-kpi-change ${pos ? 'rp-pos' : 'rp-neg'}`}>
                  <svg width="10" height="10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d={pos ? "M5 15l7-7 7 7" : "M19 9l-7 7-7-7"}/>
                  </svg>
                  {change}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Scrollable content */}
        <div className="rp-content rp-scroll">

          {/* Charts row 1 */}
          <div className="rp-section-label" style={{ marginTop: '4px' }}>Performance Charts</div>
          <div className="rp-chart-row">
            <div className="rp-panel">
              <div className="rp-panel-header">
                <div className="rp-panel-title">Financial Performance</div>
                <div className="rp-legend">
                  <div className="rp-legend-item"><div className="rp-legend-dot" style={{ background: '#e8810a' }}/> Revenue</div>
                  <div className="rp-legend-item"><div className="rp-legend-dot" style={{ background: '#22c55e' }}/> Profit</div>
                  <div className="rp-legend-item"><div className="rp-legend-dot" style={{ background: '#ef4444' }}/> Expenses</div>
                </div>
              </div>
              <div className="rp-panel-body">
                <FinancialChart />
                <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '6px', paddingTop: '0' }}>
                  {financialData.map(d => (
                    <span key={d.month} style={{ fontFamily: 'Syne', fontSize: '9px', fontWeight: 700, letterSpacing: '0.1em', color: '#3a3a42', textTransform: 'uppercase' }}>{d.month}</span>
                  ))}
                </div>
              </div>
            </div>

            <div className="rp-panel">
              <div className="rp-panel-header">
                <div className="rp-panel-title">Service Distribution</div>
              </div>
              <div className="rp-panel-body">
                <DonutChart />
              </div>
            </div>
          </div>

          {/* Charts row 2 */}
          <div className="rp-chart-row-2">
            <div className="rp-panel">
              <div className="rp-panel-header">
                <div className="rp-panel-title">Appointment Trends</div>
                <div className="rp-legend">
                  <div className="rp-legend-item"><div className="rp-legend-dot" style={{ background: '#e8810a' }}/> Completed</div>
                  <div className="rp-legend-item"><div className="rp-legend-dot" style={{ background: '#ef4444' }}/> Cancelled</div>
                </div>
              </div>
              <div className="rp-panel-body">
                <BarChart />
              </div>
            </div>

            <div className="rp-panel">
              <div className="rp-panel-header">
                <div className="rp-panel-title">Top Services</div>
              </div>
              <div style={{ overflowX: 'auto' }}>
                <table className="rp-table">
                  <thead>
                    <tr>
                      <th className="rp-th">#</th>
                      <th className="rp-th">Service</th>
                      <th className="rp-th rp-td-r">Revenue</th>
                      <th className="rp-th rp-td-r">Jobs</th>
                      <th className="rp-th rp-td-r">Growth</th>
                    </tr>
                  </thead>
                  <tbody>
                    {topServices.map((s, i) => (
                      <tr key={s.name} className="rp-tr">
                        <td className="rp-td" style={{ color: '#3a3a42', fontFamily: 'Syne', fontSize: '11px', fontWeight: 700, width: '32px' }}>
                          {String(i + 1).padStart(2, '0')}
                        </td>
                        <td className="rp-td rp-td-name">{s.name}</td>
                        <td className="rp-td rp-td-rev rp-td-r">${s.revenue.toLocaleString()}</td>
                        <td className="rp-td rp-td-r" style={{ color: '#8a8a9a' }}>{s.count}</td>
                        <td className="rp-td rp-td-r">
                          <span className={`rp-badge ${s.growth >= 0 ? 'rp-badge-pos' : 'rp-badge-neg'}`}>
                            <svg width="8" height="8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d={s.growth >= 0 ? "M5 15l7-7 7 7" : "M19 9l-7 7-7-7"}/>
                            </svg>
                            {Math.abs(s.growth)}%
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Insights */}
          <div className="rp-section-label">Quick Insights</div>
          <div className="rp-insights">
            {insights.map(({ title, body, color, icon }) => (
              <div key={title} className="rp-insight">
                <div className="rp-insight-icon" style={{ borderColor: `${color}33`, background: `${color}10`, color }}>
                  {icon}
                </div>
                <div>
                  <div className="rp-insight-title">{title}</div>
                  <div className="rp-insight-body">{body}</div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </div>
  )
}

export default Reports