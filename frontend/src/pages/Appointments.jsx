import React, { useState } from 'react'
import Header from '../components/layout/Header'
import Sidebar from '../components/layout/Sidebar'

/* ── INITIAL DATA ─────────────────────────────── */
const initialAppointments = [
  {
    id: 1, customerId: 1, vehicleId: 1, serviceId: 1,
    appointmentDate: '2023-10-15', appointmentTime: '10:00',
    status: 'confirmed', customerName: 'John Doe',
    vehicleInfo: 'Toyota Camry 2020', serviceType: 'Oil Change',
    notes: 'Regular maintenance', createdAt: '2023-10-10',
  },
  {
    id: 2, customerId: 2, vehicleId: 2, serviceId: 2,
    appointmentDate: '2023-10-16', appointmentTime: '14:00',
    status: 'pending', customerName: 'Sarah Smith',
    vehicleInfo: 'Honda Civic 2019', serviceType: 'Brake Inspection',
    notes: 'Brake inspection and possible replacement', createdAt: '2023-10-11',
  },
  {
    id: 3, customerId: 3, vehicleId: 3, serviceId: 3,
    appointmentDate: '2023-10-14', appointmentTime: '09:00',
    status: 'completed', customerName: 'Mike Johnson',
    vehicleInfo: 'Ford F-150 2021', serviceType: 'Tire Rotation',
    notes: 'Completed successfully', createdAt: '2023-10-09',
  },
  {
    id: 4, customerId: 4, vehicleId: 4, serviceId: 4,
    appointmentDate: '2023-10-17', appointmentTime: '11:30',
    status: 'in_progress', customerName: 'Emily Chen',
    vehicleInfo: 'BMW 3 Series 2022', serviceType: 'Engine Diagnostic',
    notes: 'Check engine light on', createdAt: '2023-10-12',
  },
]

/* ── STATUS CONFIG ────────────────────────────── */
const STATUS = {
  pending:     { label: 'Pending',     bg: 'rgba(245,158,11,0.1)',  border: 'rgba(245,158,11,0.3)',  color: '#fbbf24' },
  confirmed:   { label: 'Confirmed',   bg: 'rgba(96,165,250,0.1)',  border: 'rgba(96,165,250,0.3)',  color: '#93c5fd' },
  in_progress: { label: 'In Progress', bg: 'rgba(232,129,10,0.1)',  border: 'rgba(232,129,10,0.3)',  color: '#e8810a' },
  completed:   { label: 'Completed',   bg: 'rgba(34,197,94,0.1)',   border: 'rgba(34,197,94,0.3)',   color: '#86efac' },
  cancelled:   { label: 'Cancelled',   bg: 'rgba(192,57,43,0.1)',   border: 'rgba(192,57,43,0.25)', color: '#f87171' },
}

const STATUS_TRANSITIONS = [
  { key: 'confirmed',   label: 'Confirm' },
  { key: 'in_progress', label: 'Start Service' },
  { key: 'completed',   label: 'Mark Complete' },
  { key: 'cancelled',   label: 'Cancel' },
]

/* ── APPOINTMENT FORM ─────────────────────────── */
const AppointmentForm = ({ onSubmit, initialData, onCancel }) => {
  const [form, setForm] = useState({
    customerName: initialData?.customerName || '',
    vehicleInfo:  initialData?.vehicleInfo  || '',
    serviceType:  initialData?.serviceType  || '',
    appointmentDate: initialData?.appointmentDate || '',
    appointmentTime: initialData?.appointmentTime || '',
    notes: initialData?.notes || '',
  })
  const set = k => e => setForm(p => ({ ...p, [k]: e.target.value }))

  const fields = [
    { key: 'customerName', label: 'Customer Name',  placeholder: 'John Doe',              type: 'text',     half: true },
    { key: 'vehicleInfo',  label: 'Vehicle',         placeholder: '2020 Toyota Camry',     type: 'text',     half: true },
    { key: 'serviceType',  label: 'Service Type',    placeholder: 'Oil Change',            type: 'text',     half: false },
    { key: 'appointmentDate', label: 'Date',         placeholder: '',                      type: 'date',     half: true },
    { key: 'appointmentTime', label: 'Time',         placeholder: '',                      type: 'time',     half: true },
    { key: 'notes',        label: 'Notes',           placeholder: 'Any special instructions…', type: 'textarea', half: false },
  ]

  return (
    <form onSubmit={e => { e.preventDefault(); onSubmit(form) }}
      style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
      {fields.map(({ key, label, placeholder, type, half }) => (
        <div key={key} style={{ gridColumn: half ? 'span 1' : 'span 2' }}>
          <label className="apt-field-label">{label}</label>
          {type === 'textarea'
            ? <textarea className="apt-field-input" placeholder={placeholder}
                value={form[key]} onChange={set(key)} rows={3}
                style={{ resize: 'vertical', minHeight: '80px' }}/>
            : <input type={type} className="apt-field-input" placeholder={placeholder}
                value={form[key]} onChange={set(key)} required={key !== 'notes'}/>
          }
        </div>
      ))}
      <div style={{ gridColumn: 'span 2', display: 'flex', gap: '10px', marginTop: '6px' }}>
        <button type="submit" className="apt-btn-primary" style={{ flex: 1 }}>
          {initialData ? 'Save Changes' : 'Schedule Appointment'}
        </button>
        <button type="button" className="apt-btn-ghost" onClick={onCancel} style={{ flex: 1 }}>
          Cancel
        </button>
      </div>
    </form>
  )
}

/* ── MAIN ─────────────────────────────────────── */
const Appointments = () => {
  const [appointments, setAppointments] = useState(initialAppointments)
  const [isModalOpen, setIsModalOpen]   = useState(false)
  const [editing, setEditing]           = useState(null)
  const [filterStatus, setFilterStatus] = useState('all')
  const [searchTerm, setSearchTerm]     = useState('')
  const [openMenu, setOpenMenu]         = useState(null)
  const [deletingId, setDeletingId]     = useState(null)

  const openAdd  = () => { setEditing(null);  setIsModalOpen(true) }
  const openEdit = a  => { setEditing(a);     setIsModalOpen(true); setOpenMenu(null) }

  const handleSave = data => {
    if (editing) {
      setAppointments(prev => prev.map(a => a.id === editing.id ? { ...a, ...data } : a))
    } else {
      setAppointments(prev => [...prev, {
        ...data, id: Date.now(), status: 'pending',
        customerId: Date.now(), vehicleId: Date.now(), serviceId: Date.now(),
        createdAt: new Date().toISOString().split('T')[0],
      }])
    }
    setIsModalOpen(false)
  }

  const changeStatus = (id, status) => {
    setAppointments(prev => prev.map(a => a.id === id ? { ...a, status } : a))
    setOpenMenu(null)
  }

  const deleteAppt = id => {
    setDeletingId(id)
    setOpenMenu(null)
    setTimeout(() => {
      setAppointments(prev => prev.filter(a => a.id !== id))
      setDeletingId(null)
    }, 300)
  }

  const filtered = appointments.filter(a => {
    const matchStatus = filterStatus === 'all' || a.status === filterStatus
    const q = searchTerm.toLowerCase()
    const matchSearch = !q ||
      a.customerName?.toLowerCase().includes(q) ||
      a.vehicleInfo?.toLowerCase().includes(q) ||
      a.serviceType?.toLowerCase().includes(q)
    return matchStatus && matchSearch
  })

  const counts = {
    all:         appointments.length,
    pending:     appointments.filter(a => a.status === 'pending').length,
    confirmed:   appointments.filter(a => a.status === 'confirmed').length,
    in_progress: appointments.filter(a => a.status === 'in_progress').length,
    completed:   appointments.filter(a => a.status === 'completed').length,
  }

  const kpis = [
    { label: 'Total', value: counts.all,
      icon: <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg> },
    { label: 'Pending', value: counts.pending,
      icon: <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg> },
    { label: 'In Progress', value: counts.in_progress,
      icon: <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M13 10V3L4 14h7v7l9-11h-7z"/></svg> },
    { label: 'Completed', value: counts.completed,
      icon: <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg> },
  ]

  const fmt12 = t => {
    if (!t) return '—'
    const [h, m] = t.split(':').map(Number)
    const ampm = h >= 12 ? 'PM' : 'AM'
    const h12 = h % 12 || 12
    return `${h12}:${String(m).padStart(2,'0')} ${ampm}`
  }

  const fmtDate = d => {
    if (!d) return '—'
    const [y, mo, day] = d.split('-')
    const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec']
    return `${months[parseInt(mo)-1]} ${parseInt(day)}, ${y}`
  }

  const initials = name => name ? name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0,2) : '??'

  return (
    <div style={{ display:'flex', height:'100vh', background:'var(--ap-black)', overflow:'hidden' }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:wght@300;400;500&display=swap');

        :root {
          --ap-black:    #0a0a0b;
          --ap-charcoal: #141416;
          --ap-iron:     #1e1e22;
          --ap-muted:    #3a3a42;
          --ap-silver:   #8a8a9a;
          --ap-light:    #c8c8d4;
          --ap-white:    #f4f4f6;
          --ap-amber:    #e8810a;
          --ap-amber-h:  #f59e0b;
          --ap-red:      #c0392b;
          --ap-border:   rgba(255,255,255,0.07);
          --ap-glow:     rgba(232,129,10,0.10);
        }

        .ap { font-family: 'DM Sans', sans-serif; }

        .ap-scroll::-webkit-scrollbar { width: 4px; }
        .ap-scroll::-webkit-scrollbar-track { background: transparent; }
        .ap-scroll::-webkit-scrollbar-thumb { background: var(--ap-muted); border-radius: 2px; }

        /* ── TOP BAR ── */
        .ap-topbar {
          height: 64px; flex-shrink: 0;
          background: var(--ap-charcoal);
          border-bottom: 1px solid var(--ap-border);
          display: flex; align-items: center; justify-content: space-between;
          padding: 0 32px; gap: 16px;
        }
        .ap-eyebrow {
          font-family: 'Syne', sans-serif; font-size: 9px; font-weight: 700;
          letter-spacing: 0.18em; text-transform: uppercase; color: var(--ap-amber);
          margin-bottom: 3px; line-height: 1;
        }
        .ap-page-title {
          font-family: 'Syne', sans-serif; font-size: 16px; font-weight: 800;
          color: var(--ap-white); letter-spacing: -0.01em; line-height: 1;
        }
        .ap-topbar-right { display: flex; align-items: center; gap: 8px; }

        /* Search */
        .ap-search-wrap { position: relative; display: flex; align-items: center; }
        .ap-search-icon { position: absolute; left: 10px; color: var(--ap-muted); pointer-events: none; }
        .ap-search {
          background: var(--ap-iron); border: 1px solid var(--ap-muted);
          border-radius: 4px; padding: 8px 12px 8px 32px;
          font-family: 'DM Sans', sans-serif; font-size: 12px; color: var(--ap-light);
          outline: none; width: 200px; transition: border-color 0.2s;
        }
        .ap-search::placeholder { color: var(--ap-muted); }
        .ap-search:focus { border-color: var(--ap-amber); }

        /* Status filter */
        .ap-filter {
          background: var(--ap-iron); border: 1px solid var(--ap-muted);
          border-radius: 4px; color: var(--ap-light);
          font-family: 'Syne', sans-serif; font-size: 11px; font-weight: 600;
          letter-spacing: 0.06em; padding: 8px 12px;
          outline: none; cursor: pointer; appearance: none; -webkit-appearance: none;
          transition: border-color 0.2s;
        }
        .ap-filter:focus, .ap-filter:hover { border-color: var(--ap-amber); }
        .ap-filter option { background: var(--ap-iron); color: var(--ap-white); }

        /* Buttons */
        .apt-btn-primary {
          font-family: 'Syne', sans-serif; font-weight: 700; font-size: 11px;
          letter-spacing: 0.1em; text-transform: uppercase;
          color: var(--ap-black);
          background: linear-gradient(135deg, var(--ap-amber-h), var(--ap-amber));
          border: none; padding: 10px 20px; border-radius: 3px; cursor: pointer;
          display: inline-flex; align-items: center; gap: 7px;
          transition: all 0.2s ease; box-shadow: 0 0 16px rgba(232,129,10,0.2);
          white-space: nowrap;
        }
        .apt-btn-primary:hover { transform: translateY(-1px); box-shadow: 0 6px 20px rgba(232,129,10,0.35); }
        .apt-btn-ghost {
          font-family: 'Syne', sans-serif; font-weight: 600; font-size: 11px;
          letter-spacing: 0.1em; text-transform: uppercase;
          color: var(--ap-light); background: none;
          border: 1px solid var(--ap-muted); padding: 9px 18px; border-radius: 3px;
          cursor: pointer; display: inline-flex; align-items: center; gap: 7px;
          transition: all 0.2s ease; white-space: nowrap;
        }
        .apt-btn-ghost:hover { border-color: var(--ap-light); color: var(--ap-white); background: rgba(255,255,255,0.04); }

        /* ── KPI STRIP ── */
        .ap-kpi-strip {
          display: flex; gap: 1px; background: var(--ap-border);
          border-bottom: 1px solid var(--ap-border); flex-shrink: 0;
        }
        .ap-kpi {
          flex: 1; background: var(--ap-charcoal);
          padding: 18px 20px; display: flex; align-items: center; gap: 12px;
          position: relative; overflow: hidden; transition: background 0.2s;
        }
        .ap-kpi::before {
          content: ''; position: absolute;
          top: 0; left: 0; right: 0; height: 2px;
          background: linear-gradient(to right, var(--ap-amber), var(--ap-red));
          transform: scaleX(0); transform-origin: left; transition: transform 0.3s;
        }
        .ap-kpi:hover { background: var(--ap-iron); }
        .ap-kpi:hover::before { transform: scaleX(1); }
        .ap-kpi-icon {
          width: 34px; height: 34px; flex-shrink: 0;
          border: 1px solid var(--ap-muted); border-radius: 4px;
          display: flex; align-items: center; justify-content: center;
          color: var(--ap-amber); transition: all 0.2s;
        }
        .ap-kpi:hover .ap-kpi-icon { border-color: var(--ap-amber); background: var(--ap-glow); }
        .ap-kpi-val {
          font-family: 'Syne', sans-serif; font-size: 24px; font-weight: 800;
          color: var(--ap-white); letter-spacing: -0.02em; line-height: 1;
        }
        .ap-kpi-label {
          font-family: 'Syne', sans-serif; font-size: 10px; font-weight: 700;
          letter-spacing: 0.1em; text-transform: uppercase;
          color: var(--ap-muted); margin-top: 2px;
        }

        /* ── TABLE AREA ── */
        .ap-table-wrap {
          flex: 1; overflow-y: auto; padding: 24px 32px 40px;
        }
        .ap-table {
          width: 100%; border-collapse: separate; border-spacing: 0;
          border: 1px solid var(--ap-border); border-radius: 6px;
          overflow: hidden; background: var(--ap-charcoal);
        }
        .ap-th {
          font-family: 'Syne', sans-serif; font-size: 9px; font-weight: 700;
          letter-spacing: 0.16em; text-transform: uppercase;
          color: var(--ap-muted); padding: 13px 18px;
          background: var(--ap-iron); border-bottom: 1px solid var(--ap-border);
          text-align: left; white-space: nowrap;
        }
        .ap-tr {
          border-bottom: 1px solid var(--ap-border);
          transition: background 0.15s, opacity 0.3s, transform 0.3s;
        }
        .ap-tr:last-child { border-bottom: none; }
        .ap-tr:hover { background: var(--ap-iron); }
        .ap-tr.deleting { opacity: 0; transform: translateX(20px); }
        .ap-td { padding: 15px 18px; font-size: 13px; color: var(--ap-light); vertical-align: middle; }

        /* Customer cell */
        .ap-customer { display: flex; align-items: center; gap: 10px; }
        .ap-avatar {
          width: 30px; height: 30px; border-radius: 3px; flex-shrink: 0;
          background: linear-gradient(135deg, var(--ap-amber), var(--ap-red));
          display: flex; align-items: center; justify-content: center;
          font-family: 'Syne', sans-serif; font-size: 10px; font-weight: 800;
          color: var(--ap-black);
        }
        .ap-customer-name {
          font-family: 'Syne', sans-serif; font-size: 13px; font-weight: 700;
          color: var(--ap-white);
        }
        .ap-customer-id { font-size: 11px; color: var(--ap-muted); margin-top: 1px; }

        /* Service / vehicle */
        .ap-cell-primary {
          font-family: 'Syne', sans-serif; font-size: 13px; font-weight: 700;
          color: var(--ap-white);
        }
        .ap-cell-secondary { font-size: 11px; color: var(--ap-muted); margin-top: 2px; }

        /* Date cell */
        .ap-date-primary {
          font-family: 'Syne', sans-serif; font-size: 13px; font-weight: 700; color: var(--ap-white);
        }
        .ap-date-time {
          font-size: 11px; color: var(--ap-amber); margin-top: 2px;
          font-family: 'Syne', sans-serif; font-weight: 600;
        }

        /* Status pill */
        .ap-status {
          font-family: 'Syne', sans-serif; font-size: 9px; font-weight: 700;
          letter-spacing: 0.12em; text-transform: uppercase;
          border-radius: 3px; padding: 4px 9px;
          border-width: 1px; border-style: solid;
          white-space: nowrap; display: inline-block;
        }

        /* Notes */
        .ap-notes {
          font-size: 12px; color: var(--ap-silver);
          max-width: 180px; overflow: hidden;
          text-overflow: ellipsis; white-space: nowrap;
        }

        /* Row action menu */
        .ap-menu-wrap { position: relative; }
        .ap-menu-btn {
          width: 30px; height: 30px; border-radius: 3px;
          border: 1px solid var(--ap-muted); background: none;
          color: var(--ap-silver); cursor: pointer;
          display: flex; align-items: center; justify-content: center;
          transition: all 0.15s;
        }
        .ap-menu-btn:hover { border-color: var(--ap-amber); color: var(--ap-amber); }
        .ap-menu {
          position: absolute; top: calc(100% + 6px); right: 0;
          background: var(--ap-iron); border: 1px solid var(--ap-border);
          border-radius: 4px; min-width: 160px; overflow: hidden;
          box-shadow: 0 16px 40px rgba(0,0,0,0.5); z-index: 50;
          animation: apDrop 0.15s ease;
        }
        @keyframes apDrop { from { opacity:0; transform:translateY(-6px); } to { opacity:1; transform:none; } }
        .ap-menu-section {
          border-bottom: 1px solid var(--ap-border); padding: 4px 0;
        }
        .ap-menu-section:last-child { border-bottom: none; }
        .ap-menu-item {
          display: flex; align-items: center; gap: 9px; width: 100%;
          background: none; border: none; text-align: left;
          padding: 10px 14px; cursor: pointer;
          font-family: 'Syne', sans-serif; font-size: 11px; font-weight: 700;
          letter-spacing: 0.06em; text-transform: uppercase; color: var(--ap-light);
          transition: all 0.15s;
        }
        .ap-menu-item:hover { background: rgba(255,255,255,0.04); color: var(--ap-amber); }
        .ap-menu-item.danger { color: var(--ap-silver); }
        .ap-menu-item.danger:hover { background: rgba(192,57,43,0.08); color: #f87171; }
        .ap-menu-dot { width: 6px; height: 6px; border-radius: 50%; flex-shrink: 0; }

        /* Empty state */
        .ap-empty {
          text-align: center; padding: 60px 20px;
        }
        .ap-empty-icon {
          width: 48px; height: 48px; border-radius: 4px;
          border: 1px solid var(--ap-muted); margin: 0 auto 16px;
          display: flex; align-items: center; justify-content: center; color: var(--ap-muted);
        }
        .ap-empty-title {
          font-family: 'Syne', sans-serif; font-size: 14px; font-weight: 700;
          color: var(--ap-silver); margin-bottom: 6px;
        }
        .ap-empty-sub { font-size: 12px; color: var(--ap-muted); }

        /* ── MODAL ── */
        .apt-modal-backdrop {
          position: fixed; inset: 0; z-index: 60;
          background: rgba(0,0,0,0.8); backdrop-filter: blur(8px);
          display: flex; align-items: center; justify-content: center;
          animation: apFadeIn 0.2s ease;
        }
        @keyframes apFadeIn { from { opacity:0; } to { opacity:1; } }
        .apt-modal {
          background: var(--ap-iron);
          border: 1px solid var(--ap-border); border-radius: 6px;
          box-shadow: 0 24px 80px rgba(0,0,0,0.7);
          width: 100%; max-width: 520px; margin: 24px;
          animation: apSlideUp 0.25s ease;
        }
        @keyframes apSlideUp { from { opacity:0; transform:translateY(16px); } to { opacity:1; transform:none; } }
        .apt-modal-header {
          padding: 22px 28px 18px;
          border-bottom: 1px solid var(--ap-border);
          display: flex; align-items: flex-start; justify-content: space-between;
        }
        .apt-modal-eyebrow {
          font-family: 'Syne', sans-serif; font-size: 9px; font-weight: 700;
          letter-spacing: 0.16em; text-transform: uppercase;
          color: var(--ap-amber); margin-bottom: 4px;
        }
        .apt-modal-title {
          font-family: 'Syne', sans-serif; font-size: 18px; font-weight: 800;
          color: var(--ap-white); letter-spacing: -0.01em; margin: 0;
        }
        .apt-modal-close {
          width: 32px; height: 32px; flex-shrink: 0;
          border: 1px solid var(--ap-muted); border-radius: 4px; background: none;
          color: var(--ap-silver); cursor: pointer;
          display: flex; align-items: center; justify-content: center;
          transition: all 0.15s; margin-top: 2px;
        }
        .apt-modal-close:hover { border-color: var(--ap-red); color: #f87171; }
        .apt-modal-body { padding: 22px 28px 28px; }

        /* Form fields */
        .apt-field-label {
          display: block;
          font-family: 'Syne', sans-serif; font-size: 10px; font-weight: 700;
          letter-spacing: 0.12em; text-transform: uppercase;
          color: var(--ap-muted); margin-bottom: 6px;
        }
        .apt-field-input {
          width: 100%; box-sizing: border-box;
          background: var(--ap-charcoal); border: 1px solid var(--ap-muted);
          border-radius: 4px; padding: 10px 14px;
          font-family: 'DM Sans', sans-serif; font-size: 13px;
          color: var(--ap-white); outline: none;
          transition: border-color 0.2s, background 0.2s;
        }
        .apt-field-input::placeholder { color: var(--ap-muted); }
        .apt-field-input:focus { border-color: var(--ap-amber); background: var(--ap-iron); }
        .apt-field-input[type=date]::-webkit-calendar-picker-indicator { filter: invert(0.4); }

        /* Responsive */
        @media (max-width: 1100px) {
          .ap-kpi-strip { flex-wrap: wrap; }
          .ap-kpi { flex: 1 1 45%; }
        }
        @media (max-width: 768px) {
          .ap-topbar, .ap-table-wrap { padding: 0 16px; }
          .ap-topbar { height: auto; padding: 14px 16px; gap: 12px; }
          .ap-topbar-right { flex-wrap: wrap; }
          .ap-kpi { flex: 1 1 100%; }
        }
      `}</style>

      <Sidebar />

      <div className="ap" style={{ flex:1, display:'flex', flexDirection:'column', overflow:'hidden', minWidth:0 }}
        onClick={() => openMenu && setOpenMenu(null)}>

        {/* Top bar */}
        <div className="ap-topbar">
          <div>
            <div className="ap-eyebrow">Admin Panel</div>
            <div className="ap-page-title">Appointments</div>
          </div>
          <div className="ap-topbar-right">
            <div className="ap-search-wrap">
              <svg className="ap-search-icon" width="14" height="14" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
              </svg>
              <input type="text" className="ap-search" placeholder="Search…"
                value={searchTerm} onChange={e => setSearchTerm(e.target.value)}/>
            </div>
            <select className="ap-filter" value={filterStatus} onChange={e => setFilterStatus(e.target.value)}>
              <option value="all">All Status</option>
              <option value="pending">Pending</option>
              <option value="confirmed">Confirmed</option>
              <option value="in_progress">In Progress</option>
              <option value="completed">Completed</option>
              <option value="cancelled">Cancelled</option>
            </select>
            <button className="apt-btn-primary" onClick={openAdd}>
              <svg width="13" height="13" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 4v16m8-8H4"/>
              </svg>
              New Appointment
            </button>
          </div>
        </div>

        {/* KPI strip */}
        <div className="ap-kpi-strip">
          {kpis.map(({ label, value, icon }) => (
            <div key={label} className="ap-kpi">
              <div className="ap-kpi-icon">{icon}</div>
              <div>
                <div className="ap-kpi-val">{value}</div>
                <div className="ap-kpi-label">{label}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Table */}
        <div className="ap-table-wrap ap-scroll">
          {filtered.length === 0 ? (
            <div style={{ background:'var(--ap-charcoal)', border:'1px solid var(--ap-border)', borderRadius:'6px' }}>
              <div className="ap-empty">
                <div className="ap-empty-icon">
                  <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/>
                  </svg>
                </div>
                <div className="ap-empty-title">No appointments found</div>
                <div className="ap-empty-sub">{searchTerm || filterStatus !== 'all' ? 'Try adjusting your filters' : 'Schedule the first appointment above'}</div>
              </div>
            </div>
          ) : (
            <table className="ap-table">
              <thead>
                <tr>
                  {['#', 'Customer', 'Vehicle', 'Service', 'Date & Time', 'Status', 'Notes', ''].map(h => (
                    <th key={h} className="ap-th">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.map((a, i) => {
                  const st = STATUS[a.status] || STATUS.pending
                  return (
                    <tr key={a.id} className={`ap-tr${deletingId === a.id ? ' deleting' : ''}`}>
                      <td className="ap-td" style={{ color:'var(--ap-muted)', fontFamily:'Syne', fontSize:'11px', fontWeight:700, width:'40px' }}>
                        {String(i+1).padStart(2,'0')}
                      </td>
                      <td className="ap-td">
                        <div className="ap-customer">
                          <div className="ap-avatar">{initials(a.customerName)}</div>
                          <div>
                            <div className="ap-customer-name">{a.customerName}</div>
                            <div className="ap-customer-id">ID {a.customerId}</div>
                          </div>
                        </div>
                      </td>
                      <td className="ap-td">
                        <div className="ap-cell-primary">{a.vehicleInfo}</div>
                      </td>
                      <td className="ap-td">
                        <div className="ap-cell-primary">{a.serviceType}</div>
                      </td>
                      <td className="ap-td">
                        <div className="ap-date-primary">{fmtDate(a.appointmentDate)}</div>
                        <div className="ap-date-time">{fmt12(a.appointmentTime)}</div>
                      </td>
                      <td className="ap-td">
                        <span className="ap-status" style={{ background: st.bg, borderColor: st.border, color: st.color }}>
                          {st.label}
                        </span>
                      </td>
                      <td className="ap-td">
                        <div className="ap-notes">{a.notes || '—'}</div>
                      </td>
                      <td className="ap-td" style={{ width:'48px' }}>
                        <div className="ap-menu-wrap" onClick={e => e.stopPropagation()}>
                          <button className="ap-menu-btn" onClick={() => setOpenMenu(openMenu === a.id ? null : a.id)}>
                            <svg width="14" height="14" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z"/>
                            </svg>
                          </button>
                          {openMenu === a.id && (
                            <div className="ap-menu">
                              <div className="ap-menu-section">
                                <button className="ap-menu-item" onClick={() => openEdit(a)}>
                                  <svg width="11" height="11" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"/></svg>
                                  Edit
                                </button>
                              </div>
                              <div className="ap-menu-section">
                                {STATUS_TRANSITIONS.filter(t => t.key !== a.status).map(t => {
                                  const s = STATUS[t.key]
                                  return (
                                    <button key={t.key} className="ap-menu-item" onClick={() => changeStatus(a.id, t.key)}>
                                      <div className="ap-menu-dot" style={{ background: s?.color || '#aaa' }}/>
                                      {t.label}
                                    </button>
                                  )
                                })}
                              </div>
                              <div className="ap-menu-section">
                                <button className="ap-menu-item danger" onClick={() => deleteAppt(a.id)}>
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

      {/* Modal */}
      {isModalOpen && (
        <div className="apt-modal-backdrop" onClick={e => e.target === e.currentTarget && setIsModalOpen(false)}>
          <div className="apt-modal">
            <div className="apt-modal-header">
              <div>
                <div className="apt-modal-eyebrow">Appointments</div>
                <h2 className="apt-modal-title">{editing ? 'Edit Appointment' : 'New Appointment'}</h2>
              </div>
              <button className="apt-modal-close" onClick={() => setIsModalOpen(false)}>
                <svg width="15" height="15" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"/>
                </svg>
              </button>
            </div>
            <div className="apt-modal-body">
              <AppointmentForm onSubmit={handleSave} initialData={editing} onCancel={() => setIsModalOpen(false)}/>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Appointments