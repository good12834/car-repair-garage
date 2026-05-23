import React, { useState } from 'react'
import Sidebar from '../components/layout/Sidebar'

/* ── VEHICLE FORM ─────────────────────────── */
const VehicleForm = ({ onSubmit, initialData, onCancel }) => {
  const [form, setForm] = useState({
    make: initialData?.make || '',
    model: initialData?.model || '',
    year: initialData?.year || '',
    vin: initialData?.vin || '',
    licensePlate: initialData?.licensePlate || '',
    customerId: initialData?.customerId || '',
  })
  const set = k => e => setForm(p => ({ ...p, [k]: e.target.value }))

  const fields = [
    { key: 'make', label: 'Make', placeholder: 'Toyota', type: 'text', half: true },
    { key: 'model', label: 'Model', placeholder: 'Camry', type: 'text', half: true },
    { key: 'year', label: 'Year', placeholder: '2020', type: 'number', half: true },
    { key: 'licensePlate', label: 'License Plate', placeholder: 'ABC123', type: 'text', half: true },
    { key: 'vin', label: 'VIN', placeholder: '1HGBH41JXMN109186', type: 'text', half: false },
    { key: 'customerId', label: 'Customer ID', placeholder: '1', type: 'number', half: true },
  ]

  return (
    <form onSubmit={e => { e.preventDefault(); onSubmit(form) }}
      style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
      {fields.map(({ key, label, placeholder, type, half }) => (
        <div key={key} style={{ gridColumn: half ? 'span 1' : 'span 2' }}>
          <label className="vp-field-label">{label}</label>
          <input type={type} className="vp-field-input" placeholder={placeholder}
            value={form[key]} onChange={set(key)} required={key !== 'customerId'} />
        </div>
      ))}
      <div style={{ gridColumn: 'span 2', display: 'flex', gap: '10px', marginTop: '6px' }}>
        <button type="submit" className="vp-btn-primary" style={{ flex: 1 }}>
          {initialData ? 'Save Changes' : 'Add Vehicle'}
        </button>
        <button type="button" className="vp-btn-ghost" onClick={onCancel} style={{ flex: 1 }}>
          Cancel
        </button>
      </div>
    </form>
  )
}

/* ── MAIN PAGE ────────────────────────────── */
const Vehicles = () => {
  const [vehicles, setVehicles] = useState([
    { id: 1, make: 'Toyota', model: 'Camry', year: 2020, vin: '1HGBH41JXMN109186', licensePlate: 'ABC123', customerId: 1 },
    { id: 2, make: 'Honda', model: 'Civic', year: 2019, vin: '2HGBH41JXMN109187', licensePlate: 'DEF456', customerId: 2 },
    { id: 3, make: 'Ford', model: 'F-150', year: 2021, vin: '3FGBH41JXMN109188', licensePlate: 'GHI789', customerId: 3 },
    { id: 4, make: 'BMW', model: '3 Series', year: 2022, vin: '4BGBH41JXMN109189', licensePlate: 'JKL012', customerId: 4 },
  ])
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingVehicle, setEditingVehicle] = useState(null)
  const [deletingId, setDeletingId] = useState(null)
  const [searchQuery, setSearchQuery] = useState('')

  const openAdd = () => { setEditingVehicle(null); setIsModalOpen(true) }
  const openEdit = v => { setEditingVehicle(v); setIsModalOpen(true) }

  const handleSaveVehicle = (vehicleData) => {
    if (editingVehicle) {
      setVehicles(prev => prev.map(v => v.id === editingVehicle.id ? { 
        ...v, ...vehicleData, 
        year: parseInt(vehicleData.year), 
        customerId: parseInt(vehicleData.customerId) 
      } : v))
    } else {
      setVehicles(prev => [...prev, { 
        ...vehicleData, 
        id: Date.now(), 
        year: parseInt(vehicleData.year), 
        customerId: parseInt(vehicleData.customerId) 
      }])
    }
    setIsModalOpen(false)
  }

  const deleteVehicle = id => {
    setDeletingId(id)
    setTimeout(() => {
      setVehicles(prev => prev.filter(v => v.id !== id))
      setDeletingId(null)
    }, 300)
  }

  const filteredVehicles = vehicles.filter(v => {
    const q = searchQuery.toLowerCase()
    return !q ||
      v.make.toLowerCase().includes(q) ||
      v.model.toLowerCase().includes(q) ||
      v.licensePlate.toLowerCase().includes(q) ||
      v.vin.toLowerCase().includes(q) ||
      v.year.toString().includes(q)
  })

  const kpis = [
    { 
      label: 'Total Vehicles', 
      value: vehicles.length,
      icon: <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z"/>
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h2m10 0h2a1 1 0 001-1V7a1 1 0 00-1-1h-5m-4 0H5"/>
      </svg>
    },
  ]

  return (
    <div style={{ display: 'flex', height: '100vh', background: 'var(--vp-black)', overflow: 'hidden' }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:wght@300;400;500&display=swap');

        :root {
          --vp-black: #0a0a0b;
          --vp-charcoal: #141416;
          --vp-iron: #1e1e22;
          --vp-muted: #3a3a42;
          --vp-silver: #8a8a9a;
          --vp-light: #c8c8d4;
          --vp-white: #f4f4f6;
          --vp-amber: #e8810a;
          --vp-amber-h: #f59e0b;
          --vp-red: #c0392b;
          --vp-border: rgba(255,255,255,0.07);
          --vp-glow: rgba(232,129,10,0.10);
        }

        .vp-root { font-family: 'DM Sans', sans-serif; }

        .vp-scroll::-webkit-scrollbar { width: 4px; }
        .vp-scroll::-webkit-scrollbar-track { background: transparent; }
        .vp-scroll::-webkit-scrollbar-thumb { background: var(--vp-muted); border-radius: 2px; }

        /* Top bar */
        .vp-topbar {
          height: 64px; flex-shrink: 0;
          background: var(--vp-charcoal);
          border-bottom: 1px solid var(--vp-border);
          display: flex; align-items: center; justify-content: space-between;
          padding: 0 32px; gap: 16px;
        }
        .vp-topbar-left { display: flex; flex-direction: column; justify-content: center; }
        .vp-page-eyebrow {
          font-family: 'Syne', sans-serif; font-size: 9px; font-weight: 700;
          letter-spacing: 0.18em; text-transform: uppercase;
          color: var(--vp-amber); line-height: 1; margin-bottom: 3px;
        }
        .vp-page-title {
          font-family: 'Syne', sans-serif; font-size: 16px; font-weight: 800;
          color: var(--vp-white); letter-spacing: -0.01em; line-height: 1;
        }
        .vp-topbar-right { display: flex; align-items: center; gap: 12px; }

        /* Search */
        .vp-search-wrap { position: relative; display: flex; align-items: center; }
        .vp-search-icon { position: absolute; left: 10px; color: var(--vp-muted); pointer-events: none; }
        .vp-search {
          background: var(--vp-iron); border: 1px solid var(--vp-muted);
          border-radius: 4px; padding: 8px 12px 8px 32px;
          font-family: 'DM Sans', sans-serif; font-size: 12px; color: var(--vp-light);
          outline: none; width: 220px; transition: border-color 0.2s;
        }
        .vp-search::placeholder { color: var(--vp-muted); }
        .vp-search:focus { border-color: var(--vp-amber); }

        /* Buttons */
        .vp-btn-primary {
          font-family: 'Syne', sans-serif; font-weight: 700; font-size: 11px;
          letter-spacing: 0.1em; text-transform: uppercase;
          color: var(--vp-black); background: linear-gradient(135deg, var(--vp-amber-h), var(--vp-amber));
          border: none; padding: 10px 20px; border-radius: 3px; cursor: pointer;
          display: inline-flex; align-items: center; gap: 7px;
          transition: all 0.2s ease; box-shadow: 0 0 16px rgba(232,129,10,0.2);
          white-space: nowrap;
        }
        .vp-btn-primary:hover { transform: translateY(-1px); box-shadow: 0 6px 20px rgba(232,129,10,0.35); }
        .vp-btn-ghost {
          font-family: 'Syne', sans-serif; font-weight: 600; font-size: 11px;
          letter-spacing: 0.1em; text-transform: uppercase;
          color: var(--vp-light); background: none;
          border: 1px solid var(--vp-muted); padding: 9px 18px; border-radius: 3px;
          cursor: pointer; display: inline-flex; align-items: center; gap: 7px;
          transition: all 0.2s ease; white-space: nowrap;
        }
        .vp-btn-ghost:hover { border-color: var(--vp-light); color: var(--vp-white); background: rgba(255,255,255,0.04); }

        /* KPI strip */
        .vp-kpi-strip {
          display: flex; gap: 1px; background: var(--vp-border);
          border-bottom: 1px solid var(--vp-border); flex-shrink: 0;
        }
        .vp-kpi {
          flex: 1; padding: 16px 24px; background: var(--vp-charcoal);
          display: flex; align-items: center; gap: 14px;
        }
        .vp-kpi-icon {
          width: 36px; height: 36px; flex-shrink: 0;
          border: 1px solid var(--vp-muted); border-radius: 4px;
          display: flex; align-items: center; justify-content: center;
          color: var(--vp-amber);
        }
        .vp-kpi-val {
          font-family: 'Syne', sans-serif; font-size: 20px; font-weight: 800;
          color: var(--vp-white); letter-spacing: -0.02em; line-height: 1;
        }
        .vp-kpi-label {
          font-size: 11px; color: var(--vp-muted);
          font-family: 'Syne', sans-serif; font-weight: 600;
          letter-spacing: 0.08em; text-transform: uppercase; margin-top: 2px;
        }

        /* Table */
        .vp-table-wrap { flex: 1; overflow-y: auto; padding: 24px 32px 32px; }
        .vp-table {
          width: 100%; border-collapse: separate; border-spacing: 0;
          border: 1px solid var(--vp-border); border-radius: 6px;
          overflow: hidden; background: var(--vp-charcoal);
        }
        .vp-th {
          font-family: 'Syne', sans-serif; font-size: 9px; font-weight: 700;
          letter-spacing: 0.16em; text-transform: uppercase;
          color: var(--vp-muted); padding: 14px 20px;
          text-align: left; background: var(--vp-iron);
          border-bottom: 1px solid var(--vp-border); white-space: nowrap;
        }
        .vp-tr { transition: background 0.15s ease; border-bottom: 1px solid var(--vp-border); }
        .vp-tr:last-child { border-bottom: none; }
        .vp-tr:hover { background: var(--vp-iron); }
        .vp-tr.deleting { opacity: 0; transform: translateX(20px); transition: all 0.3s ease; }
        .vp-td { padding: 16px 20px; font-size: 13px; color: var(--vp-light); vertical-align: middle; }
        .vp-td-make {
          font-family: 'Syne', sans-serif; font-size: 14px; font-weight: 700;
          color: var(--vp-white);
        }
        .vp-td-model { color: var(--vp-silver); font-size: 12px; margin-top: 2px; }
        .vp-td-actions { display: flex; gap: 6px; }

        /* Action buttons */
        .vp-act-edit {
          font-family: 'Syne', sans-serif; font-weight: 600; font-size: 10px;
          letter-spacing: 0.08em; text-transform: uppercase;
          color: var(--vp-light); background: none;
          border: 1px solid var(--vp-muted); padding: 6px 12px; border-radius: 3px;
          cursor: pointer; transition: all 0.15s ease;
          display: inline-flex; align-items: center; gap: 5px;
        }
        .vp-act-edit:hover { border-color: var(--vp-amber); color: var(--vp-amber); background: var(--vp-glow); }
        .vp-act-delete {
          font-family: 'Syne', sans-serif; font-weight: 600; font-size: 10px;
          letter-spacing: 0.08em; text-transform: uppercase;
          color: var(--vp-silver); background: none;
          border: 1px solid var(--vp-muted); padding: 6px 12px; border-radius: 3px;
          cursor: pointer; transition: all 0.15s ease;
          display: inline-flex; align-items: center; gap: 5px;
        }
        .vp-act-delete:hover { border-color: var(--vp-red); color: var(--vp-red); background: rgba(192,57,43,0.08); }

        /* Empty state */
        .vp-empty { text-align: center; padding: 60px 20px; }
        .vp-empty-icon {
          width: 48px; height: 48px; border-radius: 4px;
          border: 1px solid var(--vp-muted); margin: 0 auto 16px;
          display: flex; align-items: center; justify-content: center; color: var(--vp-muted);
        }
        .vp-empty-title {
          font-family: 'Syne', sans-serif; font-size: 14px; font-weight: 700;
          color: var(--vp-silver); margin-bottom: 6px;
        }
        .vp-empty-sub { font-size: 12px; color: var(--vp-muted); }

        /* Modal */
        .vp-modal-backdrop {
          position: fixed; inset: 0; z-index: 60;
          background: rgba(0,0,0,0.75); backdrop-filter: blur(8px);
          display: flex; align-items: center; justify-content: center;
          animation: vpFadeIn 0.2s ease;
        }
        @keyframes vpFadeIn { from { opacity:0; } to { opacity:1; } }
        .vp-modal {
          background: var(--vp-iron); border: 1px solid var(--vp-border);
          border-radius: 6px; box-shadow: 0 24px 80px rgba(0,0,0,0.7);
          width: 100%; max-width: 520px; margin: 24px;
          animation: vpSlideUp 0.25s ease;
        }
        @keyframes vpSlideUp { from { opacity:0; transform:translateY(16px); } to { opacity:1; transform:none; } }
        .vp-modal-header {
          display: flex; align-items: flex-start; justify-content: space-between;
          padding: 24px 28px 20px; border-bottom: 1px solid var(--vp-border);
        }
        .vp-modal-eyebrow {
          font-family: 'Syne', sans-serif; font-size: 9px; font-weight: 700;
          letter-spacing: 0.16em; text-transform: uppercase;
          color: var(--vp-amber); margin-bottom: 4px;
        }
        .vp-modal-title {
          font-family: 'Syne', sans-serif; font-size: 18px; font-weight: 800;
          color: var(--vp-white); letter-spacing: -0.01em; margin: 0;
        }
        .vp-modal-close {
          width: 32px; height: 32px; flex-shrink: 0;
          border: 1px solid var(--vp-muted); border-radius: 4px;
          background: none; color: var(--vp-silver); cursor: pointer;
          display: flex; align-items: center; justify-content: center;
          transition: all 0.15s ease; margin-top: 2px;
        }
        .vp-modal-close:hover { border-color: var(--vp-red); color: #f87171; }
        .vp-modal-body { padding: 24px 28px 28px; }

        /* Form fields */
        .vp-field-label {
          display: block; font-family: 'Syne', sans-serif; font-size: 10px; font-weight: 700;
          letter-spacing: 0.12em; text-transform: uppercase;
          color: var(--vp-muted); margin-bottom: 6px;
        }
        .vp-field-input {
          width: 100%; box-sizing: border-box; background: var(--vp-charcoal);
          border: 1px solid var(--vp-muted); border-radius: 4px;
          padding: 10px 14px; font-family: 'DM Sans', sans-serif; font-size: 13px;
          color: var(--vp-white); outline: none; transition: border-color 0.2s;
        }
        .vp-field-input::placeholder { color: var(--vp-muted); }
        .vp-field-input:focus { border-color: var(--vp-amber); background: var(--vp-iron); }
        .vp-field-input[type=number]::-webkit-inner-spin-button,
        .vp-field-input[type=number]::-webkit-outer-spin-button { -webkit-appearance: none; }
        .vp-field-input[type=number] { -moz-appearance: textfield; }

        /* Responsive */
        @media (max-width: 768px) {
          .vp-topbar { padding: 14px 16px; flex-wrap: wrap; height: auto; }
          .vp-topbar-right { flex-wrap: wrap; }
          .vp-table-wrap { padding: 16px; }
          .vp-kpi { flex: 1 1 100%; }
        }
      `}</style>

      <Sidebar />

      <div className="vp-root" style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden', minWidth: 0 }}>
        {/* Top bar */}
        <div className="vp-topbar">
          <div className="vp-topbar-left">
            <div className="vp-page-eyebrow">Admin Panel</div>
            <div className="vp-page-title">Vehicles</div>
          </div>
          <div className="vp-topbar-right">
            <div className="vp-search-wrap">
              <svg className="vp-search-icon" width="14" height="14" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
              </svg>
              <input
                type="text"
                className="vp-search"
                placeholder="Search vehicles…"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
              />
            </div>
            <button className="vp-btn-primary" onClick={openAdd}>
              <svg width="13" height="13" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 4v16m8-8H4"/>
              </svg>
              Add Vehicle
            </button>
          </div>
        </div>

        {/* KPI strip */}
        <div className="vp-kpi-strip">
          {kpis.map(({ label, value, icon }) => (
            <div key={label} className="vp-kpi">
              <div className="vp-kpi-icon">{icon}</div>
              <div>
                <div className="vp-kpi-val">{value}</div>
                <div className="vp-kpi-label">{label}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Table area */}
        <div className="vp-table-wrap vp-scroll">
          {filteredVehicles.length === 0 ? (
            <div className="vp-empty">
              <div className="vp-empty-icon">
                <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
                </svg>
              </div>
              <div className="vp-empty-title">{searchQuery ? 'No matching vehicles' : 'No vehicles yet'}</div>
              <div className="vp-empty-sub">{searchQuery ? 'Try a different search term' : 'Add your first vehicle using the button above'}</div>
            </div>
          ) : (
            <table className="vp-table">
              <thead>
                <tr>
                  {['#', 'Vehicle', 'Year', 'License Plate', 'VIN', 'Actions'].map(h => (
                    <th key={h} className="vp-th">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filteredVehicles.map((vehicle, i) => (
                  <tr
                    key={vehicle.id}
                    className={`vp-tr${deletingId === vehicle.id ? ' deleting' : ''}`}
                  >
                    <td className="vp-td" style={{ color: 'var(--vp-muted)', fontFamily: 'Syne, sans-serif', fontSize: '11px', fontWeight: 700, width: '40px' }}>
                      {String(i + 1).padStart(2, '0')}
                    </td>
                    <td className="vp-td">
                      <div className="vp-td-make">{vehicle.make} {vehicle.model}</div>
                      <div className="vp-td-model">Customer ID: {vehicle.customerId}</div>
                    </td>
                    <td className="vp-td">{vehicle.year}</td>
                    <td className="vp-td">{vehicle.licensePlate}</td>
                    <td className="vp-td" style={{ fontFamily: 'monospace', fontSize: '12px' }}>{vehicle.vin}</td>
                    <td className="vp-td">
                      <div className="vp-td-actions">
                        <button className="vp-act-edit" onClick={() => openEdit(vehicle)}>
                          <svg width="11" height="11" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"/>
                          </svg>
                          Edit
                        </button>
                        <button className="vp-act-delete" onClick={() => deleteVehicle(vehicle.id)}>
                          <svg width="11" height="11" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/>
                          </svg>
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="vp-modal-backdrop" onClick={e => e.target === e.currentTarget && setIsModalOpen(false)}>
          <div className="vp-modal">
            <div className="vp-modal-header">
              <div>
                <div className="vp-modal-eyebrow">Vehicles</div>
                <h2 className="vp-modal-title">{editingVehicle ? 'Edit Vehicle' : 'Add New Vehicle'}</h2>
              </div>
              <button className="vp-modal-close" onClick={() => setIsModalOpen(false)} aria-label="Close">
                <svg width="15" height="15" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"/>
                </svg>
              </button>
            </div>
            <div className="vp-modal-body">
              <VehicleForm
                onSubmit={handleSaveVehicle}
                initialData={editingVehicle}
                onCancel={() => setIsModalOpen(false)}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Vehicles
