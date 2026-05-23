import React, { useState, useEffect } from 'react'
import Sidebar from '../components/layout/Sidebar'
import garageReportService from '../services/garageReportService'
import Modal from '../components/ui/Modal'
import LoadingSpinner from '../components/ui/LoadingSpinner'

const STATUS_CONFIG = {
  all:    { label: 'All',       bg: 'rgba(58,58,66,0.5)',  border: 'rgba(58,58,66,0.5)',   color: '#8a8a9a' },
  pending:  { label: 'Pending',   bg: 'rgba(245,158,11,0.1)', border: 'rgba(245,158,11,0.3)',  color: '#fbbf24' },
  completed:{ label: 'Completed', bg: 'rgba(34,197,94,0.1)',  border: 'rgba(34,197,94,0.3)',  color: '#86efac' },
  cancelled:{ label: 'Cancelled', bg: 'rgba(192,57,43,0.1)',  border: 'rgba(192,57,43,0.25)', color: '#f87171' },
}

const GarageReports = () => {
  const [reports, setReports] = useState([])
  const [stats, setStats] = useState(null)
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [startDate, setStartDate] = useState('')
  const [endDate, setEndDate] = useState('')
  const [currentPage, setCurrentPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [totalItems, setTotalItems] = useState(0)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [selectedReport, setSelectedReport] = useState(null)
  const [notification, setNotification] = useState(null)
  const [detailLoading, setDetailLoading] = useState(false)

  const PAGE_SIZE = 10

  const showNotification = (message, type = 'success') => {
    setNotification({ message, type })
    setTimeout(() => setNotification(null), 3000)
  }

  const fetchReports = async (page = 1) => {
    setLoading(true)
    try {
      const params = {
        page,
        limit: PAGE_SIZE,
        search: searchQuery,
        status: statusFilter !== 'all' ? statusFilter : undefined,
        startDate: startDate || undefined,
        endDate: endDate || undefined,
      }
      const response = await garageReportService.getAll(params)
      setReports(response.data || [])
      setTotalPages(response.pagination?.totalPages || 1)
      setTotalItems(response.pagination?.total || 0)
      setCurrentPage(response.pagination?.page || 1)
    } catch {
      // Fallback mock data
      setReports([
        {
          id: 1, customerName: 'John Doe', vehicle: 'Toyota Camry 2020',
          serviceName: 'Brake Service', mechanicName: 'Mike Johnson',
          status: 'completed', createdAt: '2026-05-01', amount: 249.99,
          customerEmail: 'john@example.com', licensePlate: 'ABC-1234',
          workOrderId: 101, invoiceId: 501, paymentStatus: 'paid'
        },
        {
          id: 2, customerName: 'Sarah Smith', vehicle: 'Honda Civic 2019',
          serviceName: 'Oil Change', mechanicName: 'Dave Wilson',
          status: 'pending', createdAt: '2026-05-03', amount: 49.99,
          customerEmail: 'sarah@example.com', licensePlate: 'XYZ-5678',
          workOrderId: 102, invoiceId: 502, paymentStatus: 'pending'
        },
        {
          id: 3, customerName: 'Mike Johnson', vehicle: 'Ford F-150 2021',
          serviceName: 'Engine Repair', mechanicName: 'Mike Johnson',
          status: 'completed', createdAt: '2026-04-28', amount: 899.99,
          customerEmail: 'mike@example.com', licensePlate: 'DEF-9012',
          workOrderId: 103, invoiceId: 503, paymentStatus: 'paid'
        },
        {
          id: 4, customerName: 'Emily Davis', vehicle: 'Tesla Model 3 2022',
          serviceName: 'Tire Rotation', mechanicName: 'Lisa Chen',
          status: 'completed', createdAt: '2026-05-05', amount: 79.99,
          customerEmail: 'emily@example.com', licensePlate: 'GHI-3456',
          workOrderId: 104, invoiceId: 504, paymentStatus: 'paid'
        },
        {
          id: 5, customerName: 'Robert Brown', vehicle: 'Chevrolet Silverado 2020',
          serviceName: 'AC Service', mechanicName: 'Dave Wilson',
          status: 'cancelled', createdAt: '2026-04-25', amount: 199.99,
          customerEmail: 'robert@example.com', licensePlate: 'JKL-7890',
          workOrderId: 105, invoiceId: null, paymentStatus: null
        },
      ])
      setTotalPages(1)
      setTotalItems(5)
      setCurrentPage(1)
    } finally {
      setLoading(false)
    }
  }

  const fetchStats = async () => {
    try {
      const response = await garageReportService.getStats()
      setStats(response.data || {})
    } catch {
      setStats({
        totalRevenue: 14599.95,
        totalExpenses: 8200.00,
        profitMargin: 43.7,
        avgRepairTime: 2.4,
        totalReports: 156,
        completedCount: 134,
        pendingCount: 18,
        cancelledCount: 4,
        totalCustomers: 89,
        totalServices: 342,
      })
    }
  }

  const fetchReportDetail = async (id) => {
    setDetailLoading(true)
    try {
      const response = await garageReportService.getById(id)
      setSelectedReport(response.data || null)
    } catch {
      // Fallback for mock data
      const mockReport = reports.find(r => r.id === id)
      setSelectedReport(mockReport ? {
        ...mockReport,
        vehicleMake: mockReport.vehicle.split(' ')[0],
        vehicleModel: mockReport.vehicle.split(' ')[1],
        vehicleYear: parseInt(mockReport.vehicle.split(' ')[2]),
        licensePlate: mockReport.licensePlate,
        mileage: 45230,
        diagnosis: mockReport.serviceName === 'Brake Service'
          ? 'Front brake pads worn down to 2mm. Rotors scored. Recommended replacement of pads and resurfacing of rotors.'
          : mockReport.serviceName === 'Oil Change'
            ? 'Oil level low, oil filter due for replacement. Engine running within normal parameters.'
            : mockReport.serviceName === 'Engine Repair'
              ? 'Timing belt showing signs of wear. Replaced belt, tensioner, and water pump. Engine tested and running smoothly.'
              : mockReport.serviceName === 'Tire Rotation'
                ? 'Tires rotated. Front tires showing more wear than rear. Alignment recommended at next service.'
                : 'Diagnosis pending.',
        workPerformed: mockReport.serviceName + ' completed as requested.',
        parts: mockReport.serviceName === 'Brake Service'
          ? [{ name: 'Front Brake Pads', qty: 1, price: 89.99 }, { name: 'Brake Rotor (pair)', qty: 1, price: 120.00 }]
          : mockReport.serviceName === 'Engine Repair'
            ? [{ name: 'Timing Belt Kit', qty: 1, price: 245.00 }, { name: 'Water Pump', qty: 1, price: 89.99 }]
            : [],
        laborHours: mockReport.serviceName === 'Engine Repair' ? 4.5 : mockReport.serviceName === 'Brake Service' ? 2.0 : 1.0,
        laborRate: 85.00,
        technicianNotes: 'Customer reported squealing noise when braking. Issue confirmed upon inspection.',
      } : null)
    } finally {
      setDetailLoading(false)
    }
  }

  useEffect(() => {
    fetchReports()
    fetchStats()
  }, [])

  const handleSearch = () => {
    setCurrentPage(1)
    fetchReports(1)
  }

  const handleResetFilters = () => {
    setSearchQuery('')
    setStatusFilter('all')
    setStartDate('')
    setEndDate('')
    setCurrentPage(1)
    fetchReports(1)
  }

  const handleViewDetail = (report) => {
    fetchReportDetail(report.id)
    setIsModalOpen(true)
  }

  const filtered = reports.filter(r => {
    const matchesStatus = statusFilter === 'all' || r.status === statusFilter
    const q = searchQuery.toLowerCase()
    const matchesSearch = !q ||
      r.customerName?.toLowerCase().includes(q) ||
      r.vehicle?.toLowerCase().includes(q) ||
      r.serviceName?.toLowerCase().includes(q) ||
      r.customerEmail?.toLowerCase().includes(q) ||
      r.licensePlate?.toLowerCase().includes(q) ||
      r.id.toString().includes(q)
    const rDate = r.createdAt
    const matchesDate = (!startDate || rDate >= startDate) &&
                        (!endDate || rDate <= endDate)
    return matchesStatus && matchesSearch && matchesDate
  })

  const paginatedReports = filtered.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE
  )

  const totalFilteredPages = Math.ceil(filtered.length / PAGE_SIZE)

  const fmtDate = (d) => {
    if (!d) return '—'
    const [y, mo, day] = d.split('-')
    const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec']
    return `${months[parseInt(mo)-1]} ${parseInt(day)}, ${y}`
  }

  const fmtCurrency = (v) => {
    if (v == null) return '—'
    return `$${parseFloat(v).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
  }

  const kpis = [
    {
      label: 'Total Revenue',
      value: stats?.totalRevenue != null ? fmtCurrency(stats.totalRevenue) : '$0.00',
      sub: stats?.totalReports ? `${stats.totalReports} reports` : '',
      icon: <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
      </svg>
    },
    {
      label: 'Total Expenses',
      value: stats?.totalExpenses != null ? fmtCurrency(stats.totalExpenses) : '$0.00',
      sub: 'Operating costs',
      icon: <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z"/>
      </svg>
    },
    {
      label: 'Profit Margin',
      value: stats?.profitMargin != null ? `${stats.profitMargin.toFixed(1)}%` : '0%',
      sub: stats?.totalRevenue && stats?.totalExpenses
        ? fmtCurrency(stats.totalRevenue - stats.totalExpenses) + ' net'
        : '',
      icon: <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"/>
      </svg>
    },
    {
      label: 'Avg Repair Time',
      value: stats?.avgRepairTime != null ? `${stats.avgRepairTime.toFixed(1)}h` : '0h',
      sub: stats?.completedCount ? `${stats.completedCount} completed` : '',
      icon: <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>
      </svg>
    },
  ]

  const getPageNumbers = () => {
    const pages = []
    const maxVisible = 5
    const total = totalFilteredPages
    if (total <= maxVisible) {
      for (let i = 1; i <= total; i++) pages.push(i)
    } else {
      pages.push(1)
      if (currentPage > 3) pages.push('...')
      const start = Math.max(2, currentPage - 1)
      const end = Math.min(total - 1, currentPage + 1)
      for (let i = start; i <= end; i++) pages.push(i)
      if (currentPage < total - 2) pages.push('...')
      pages.push(total)
    }
    return pages
  }

  return (
    <div style={{ display: 'flex', height: '100vh', background: 'var(--gr-black)', overflow: 'hidden' }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:wght@300;400;500&display=swap');

        :root {
          --gr-black: #0a0a0b;
          --gr-charcoal: #141416;
          --gr-iron: #1e1e22;
          --gr-muted: #3a3a42;
          --gr-silver: #8a8a9a;
          --gr-light: #c8c8d4;
          --gr-white: #f4f4f6;
          --gr-amber: #e8810a;
          --gr-amber-h: #f59e0b;
          --gr-red: #c0392b;
          --gr-green: #198754;
          --gr-border: rgba(255,255,255,0.07);
          --gr-glow: rgba(232,129,10,0.10);
        }

        .gr-root { font-family: 'DM Sans', sans-serif; }
        .gr-scroll::-webkit-scrollbar { width: 4px; }
        .gr-scroll::-webkit-scrollbar-track { background: transparent; }
        .gr-scroll::-webkit-scrollbar-thumb { background: var(--gr-muted); border-radius: 2px; }

        .gr-topbar {
          height: 64px; flex-shrink: 0; background: var(--gr-charcoal);
          border-bottom: 1px solid var(--gr-border);
          display: flex; align-items: center; justify-content: space-between;
          padding: 0 32px; gap: 16px;
        }
        .gr-topbar-left { display: flex; flex-direction: column; justify-content: center; }
        .gr-page-eyebrow {
          font-family: 'Syne', sans-serif; font-size: 9px; font-weight: 700;
          letter-spacing: 0.18em; text-transform: uppercase;
          color: var(--gr-amber); line-height: 1; margin-bottom: 3px;
        }
        .gr-page-title {
          font-family: 'Syne', sans-serif; font-size: 16px; font-weight: 800;
          color: var(--gr-white); letter-spacing: -0.01em; line-height: 1;
        }
        .gr-topbar-right { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }

        .gr-search-wrap { position: relative; display: flex; align-items: center; }
        .gr-search-icon { position: absolute; left: 10px; color: var(--gr-muted); pointer-events: none; }
        .gr-search {
          background: var(--gr-iron); border: 1px solid var(--gr-muted);
          border-radius: 4px; padding: 8px 12px 8px 32px;
          font-family: 'DM Sans', sans-serif; font-size: 12px; color: var(--gr-light);
          outline: none; width: 200px; transition: border-color 0.2s;
        }
        .gr-search::placeholder { color: var(--gr-muted); }
        .gr-search:focus { border-color: var(--gr-amber); }

        .gr-filter {
          background: var(--gr-iron); border: 1px solid var(--gr-muted);
          border-radius: 4px; color: var(--gr-light);
          font-family: 'Syne', sans-serif; font-size: 11px; font-weight: 600;
          letter-spacing: 0.06em; padding: 8px 12px;
          outline: none; cursor: pointer; appearance: none; -webkit-appearance: none;
          transition: border-color 0.2s;
        }
        .gr-filter:focus, .gr-filter:hover { border-color: var(--gr-amber); }
        .gr-filter option { background: var(--gr-iron); color: var(--gr-white); }

        .gr-date-input {
          background: var(--gr-iron); border: 1px solid var(--gr-muted);
          border-radius: 4px; padding: 8px 10px;
          font-family: 'DM Sans', sans-serif; font-size: 11px; color: var(--gr-light);
          outline: none; transition: border-color 0.2s;
        }
        .gr-date-input:focus { border-color: var(--gr-amber); }
        .gr-date-input::-webkit-calendar-picker-indicator { filter: invert(0.4); }

        .gr-btn-primary {
          font-family: 'Syne', sans-serif; font-weight: 700; font-size: 11px;
          letter-spacing: 0.1em; text-transform: uppercase;
          color: var(--gr-black); background: linear-gradient(135deg, var(--gr-amber-h), var(--gr-amber));
          border: none; padding: 10px 20px; border-radius: 3px; cursor: pointer;
          display: inline-flex; align-items: center; gap: 7px;
          transition: all 0.2s ease; box-shadow: 0 0 16px rgba(232,129,10,0.2);
          white-space: nowrap;
        }
        .gr-btn-primary:hover { transform: translateY(-1px); box-shadow: 0 6px 20px rgba(232,129,10,0.35); }
        .gr-btn-primary:disabled { opacity: 0.5; cursor: not-allowed; transform: none; box-shadow: none; }

        .gr-btn-ghost {
          font-family: 'Syne', sans-serif; font-weight: 600; font-size: 11px;
          letter-spacing: 0.1em; text-transform: uppercase;
          color: var(--gr-light); background: none;
          border: 1px solid var(--gr-muted); padding: 9px 18px; border-radius: 3px;
          cursor: pointer; display: inline-flex; align-items: center; gap: 7px;
          transition: all 0.2s ease; white-space: nowrap;
        }
        .gr-btn-ghost:hover { border-color: var(--gr-light); color: var(--gr-white); background: rgba(255,255,255,0.04); }

        .gr-btn-sm {
          font-family: 'Syne', sans-serif; font-weight: 700; font-size: 9px;
          letter-spacing: 0.1em; text-transform: uppercase;
          color: var(--gr-black); background: linear-gradient(135deg, var(--gr-amber-h), var(--gr-amber));
          border: none; padding: 5px 12px; border-radius: 3px; cursor: pointer;
          display: inline-flex; align-items: center; gap: 5px;
          transition: all 0.2s ease; white-space: nowrap;
        }
        .gr-btn-sm:hover { transform: translateY(-1px); box-shadow: 0 4px 12px rgba(232,129,10,0.35); }

        .gr-kpi-strip {
          display: flex; gap: 1px; background: var(--gr-border);
          border-bottom: 1px solid var(--gr-border); flex-shrink: 0;
        }
        .gr-kpi {
          flex: 1; padding: 16px 24px; background: var(--gr-charcoal);
          display: flex; align-items: center; gap: 14px;
        }
        .gr-kpi-icon {
          width: 36px; height: 36px; flex-shrink: 0;
          border: 1px solid var(--gr-muted); border-radius: 4px;
          display: flex; align-items: center; justify-content: center;
          color: var(--gr-amber);
        }
        .gr-kpi-val {
          font-family: 'Syne', sans-serif; font-size: 20px; font-weight: 800;
          color: var(--gr-white); letter-spacing: -0.02em; line-height: 1;
        }
        .gr-kpi-label {
          font-size: 11px; color: var(--gr-muted);
          font-family: 'Syne', sans-serif; font-weight: 600;
          letter-spacing: 0.08em; text-transform: uppercase; margin-top: 2px;
        }
        .gr-kpi-sub {
          font-size: 10px; color: var(--gr-silver); margin-top: 1px;
        }

        .gr-table-wrap { flex: 1; overflow-y: auto; padding: 24px 32px 40px; }
        .gr-table {
          width: 100%; border-collapse: separate; border-spacing: 0;
          border: 1px solid var(--gr-border); border-radius: 6px;
          overflow: hidden; background: var(--gr-charcoal);
        }
        .gr-th {
          font-family: 'Syne', sans-serif; font-size: 9px; font-weight: 700;
          letter-spacing: 0.16em; text-transform: uppercase;
          color: var(--gr-muted); padding: 13px 18px;
          background: var(--gr-iron); border-bottom: 1px solid var(--gr-border);
          text-align: left; white-space: nowrap;
        }
        .gr-tr { border-bottom: 1px solid var(--gr-border); transition: background 0.15s, opacity 0.3s; }
        .gr-tr:last-child { border-bottom: none; }
        .gr-tr:hover { background: var(--gr-iron); }
        .gr-tr.deleting { opacity: 0; }
        .gr-td { padding: 15px 18px; font-size: 13px; color: var(--gr-light); vertical-align: middle; }

        .gr-id {
          font-family: 'Syne', sans-serif; font-size: 13px; font-weight: 700;
          color: var(--gr-white);
        }
        .gr-date { font-size: 11px; color: var(--gr-muted); margin-top: 1px; }

        .gr-customer-name {
          font-family: 'Syne', sans-serif; font-size: 13px; font-weight: 700;
          color: var(--gr-white);
        }
        .gr-customer-email { font-size: 11px; color: var(--gr-muted); margin-top: 1px; }

        .gr-amount {
          font-family: 'Syne', sans-serif; font-size: 14px; font-weight: 700;
          color: var(--gr-amber);
        }

        .gr-status {
          font-family: 'Syne', sans-serif; font-size: 9px; font-weight: 700;
          letter-spacing: 0.12em; text-transform: uppercase;
          border-radius: 3px; padding: 4px 9px;
          border-width: 1px; border-style: solid;
          white-space: nowrap; display: inline-block;
        }

        .gr-menu-wrap { position: relative; }
        .gr-menu-btn {
          width: 30px; height: 30px; border-radius: 3px;
          border: 1px solid var(--gr-muted); background: none;
          color: var(--gr-silver); cursor: pointer;
          display: flex; align-items: center; justify-content: center;
          transition: all 0.15s;
        }
        .gr-menu-btn:hover { border-color: var(--gr-amber); color: var(--gr-amber); }
        .gr-menu {
          position: absolute; top: calc(100% + 6px); right: 0;
          background: var(--gr-iron); border: 1px solid var(--gr-border);
          border-radius: 4px; min-width: 180px; overflow: hidden;
          box-shadow: 0 16px 40px rgba(0,0,0,0.5); z-index: 50;
          animation: grDrop 0.15s ease;
        }
        @keyframes grDrop { from { opacity:0; transform:translateY(-6px); } to { opacity:1; transform:none; } }
        .gr-menu-item {
          display: flex; align-items: center; gap: 9px; width: 100%;
          background: none; border: none; text-align: left;
          padding: 10px 14px; cursor: pointer;
          font-family: 'Syne', sans-serif; font-size: 11px; font-weight: 700;
          letter-spacing: 0.06em; text-transform: uppercase; color: var(--gr-light);
          transition: all 0.15s;
        }
        .gr-menu-item:hover { background: rgba(255,255,255,0.04); color: var(--gr-amber); }

        .gr-empty { text-align: center; padding: 60px 20px; }
        .gr-empty-icon {
          width: 48px; height: 48px; border-radius: 4px;
          border: 1px solid var(--gr-muted); margin: 0 auto 16px;
          display: flex; align-items: center; justify-content: center; color: var(--gr-muted);
        }
        .gr-empty-title {
          font-family: 'Syne', sans-serif; font-size: 14px; font-weight: 700;
          color: var(--gr-silver); margin-bottom: 6px;
        }
        .gr-empty-sub { font-size: 12px; color: var(--gr-muted); }

        /* Modal */
        .gr-modal-backdrop {
          position: fixed; inset: 0; z-index: 60;
          background: rgba(0,0,0,0.8); backdrop-filter: blur(8px);
          display: flex; align-items: center; justify-content: center;
          animation: grFadeIn 0.2s ease;
        }
        @keyframes grFadeIn { from { opacity:0; } to { opacity:1; } }
        .gr-modal {
          background: var(--gr-iron); border: 1px solid var(--gr-border); border-radius: 6px;
          box-shadow: 0 24px 80px rgba(0,0,0,0.7); width: 100%; max-width: 600px; margin: 24px;
          animation: grSlideUp 0.25s ease;
        }
        @keyframes grSlideUp { from { opacity:0; transform:translateY(16px); } to { opacity:1; transform:none; } }
        .gr-modal-header {
          padding: 22px 28px 18px; border-bottom: 1px solid var(--gr-border);
          display: flex; align-items: flex-start; justify-content: space-between;
        }
        .gr-modal-eyebrow {
          font-family: 'Syne', sans-serif; font-size: 9px; font-weight: 700;
          letter-spacing: 0.16em; text-transform: uppercase;
          color: var(--gr-amber); margin-bottom: 4px;
        }
        .gr-modal-title {
          font-family: 'Syne', sans-serif; font-size: 18px; font-weight: 800;
          color: var(--gr-white); letter-spacing: -0.01em; margin: 0;
        }
        .gr-modal-close {
          width: 32px; height: 32px; flex-shrink: 0;
          border: 1px solid var(--gr-muted); border-radius: 4px; background: none;
          color: var(--gr-silver); cursor: pointer;
          display: flex; align-items: center; justify-content: center;
          transition: all 0.15s; margin-top: 2px;
        }
        .gr-modal-close:hover { border-color: var(--gr-red); color: #f87171; }
        .gr-modal-body { padding: 22px 28px 28px; }

        .gr-detail-row {
          display: flex; align-items: center; padding: 10px 0;
          border-bottom: 1px solid var(--gr-border);
        }
        .gr-detail-row:last-child { border-bottom: none; }
        .gr-detail-label {
          font-family: 'Syne', sans-serif; font-size: 10px; font-weight: 700;
          letter-spacing: 0.12em; text-transform: uppercase;
          color: var(--gr-muted); width: 140px; flex-shrink: 0;
        }
        .gr-detail-value { font-size: 13px; color: var(--gr-light); }

        .gr-section-title {
          font-family: 'Syne', sans-serif; font-size: 11px; font-weight: 800;
          letter-spacing: 0.12em; text-transform: uppercase;
          color: var(--gr-amber); margin: 20px 0 12px;
        }

        .gr-parts-table {
          width: 100%; border-collapse: separate; border-spacing: 0;
          border: 1px solid var(--gr-border); border-radius: 4px;
          overflow: hidden; background: var(--gr-charcoal);
          margin-top: 8px;
        }
        .gr-parts-th {
          font-family: 'Syne', sans-serif; font-size: 9px; font-weight: 700;
          letter-spacing: 0.1em; text-transform: uppercase;
          color: var(--gr-muted); padding: 8px 12px;
          background: var(--gr-iron); border-bottom: 1px solid var(--gr-border);
          text-align: left;
        }
        .gr-parts-td {
          padding: 8px 12px; font-size: 12px; color: var(--gr-light);
          border-bottom: 1px solid var(--gr-border);
        }

        .gr-notification {
          position: fixed; top: 20px; right: 20px; z-index: 100;
          padding: 12px 20px; border-radius: 6px;
          font-family: 'Syne', sans-serif; font-size: 11px; font-weight: 700;
          letter-spacing: 0.06em; text-transform: uppercase;
          animation: grSlideIn 0.3s ease; box-shadow: 0 8px 24px rgba(0,0,0,0.4);
        }
        @keyframes grSlideIn { from { opacity:0; transform:translateX(40px); } to { opacity:1; transform:none; } }
        .gr-notification.success { background: #198754; color: #fff; }
        .gr-notification.warning { background: #e8810a; color: #0a0a0b; }
        .gr-notification.info { background: #0d6efd; color: #fff; }

        .gr-loading { display: flex; align-items: center; justify-content: center; padding: 60px; }
        .gr-spinner {
          width: 32px; height: 32px; border: 3px solid var(--gr-muted);
          border-top-color: var(--gr-amber); border-radius: 50%;
          animation: grSpin 0.8s linear infinite;
        }
        @keyframes grSpin { to { transform: rotate(360deg); } }

        .gr-pagination {
          display: flex; align-items: center; justify-content: center;
          gap: 4px; padding: 16px 0; flex-wrap: wrap;
        }
        .gr-page-btn {
          font-family: 'Syne', sans-serif; font-size: 10px; font-weight: 700;
          letter-spacing: 0.06em; min-width: 32px; height: 32px;
          border: 1px solid var(--gr-muted); border-radius: 3px;
          background: none; color: var(--gr-light);
          cursor: pointer; display: flex; align-items: center; justify-content: center;
          transition: all 0.15s; padding: 0 6px;
        }
        .gr-page-btn:hover { border-color: var(--gr-amber); color: var(--gr-amber); }
        .gr-page-btn.active {
          background: var(--gr-amber); color: var(--gr-black);
          border-color: var(--gr-amber);
        }
        .gr-page-btn:disabled {
          opacity: 0.3; cursor: not-allowed;
        }

        .gr-filter-row {
          display: flex; align-items: center; gap: 8px; flex-wrap: wrap;
        }

        @media (max-width: 768px) {
          .gr-topbar { padding: 14px 16px; flex-wrap: wrap; height: auto; }
          .gr-topbar-right { flex-wrap: wrap; }
          .gr-table-wrap { padding: 16px; }
          .gr-kpi { flex: 1 1 45%; }
        }
      `}</style>

      <Sidebar />

      <div className="gr-root" style={{ flex:1, display:'flex', flexDirection:'column', overflow:'hidden', minWidth:0 }}
        onClick={() => setIsModalOpen(false)}>

        {/* Notification Toast */}
        {notification && (
          <div className={`gr-notification ${notification.type}`}>
            {notification.message}
          </div>
        )}

        {/* Top bar */}
        <div className="gr-topbar">
          <div className="gr-topbar-left">
            <div className="gr-page-eyebrow">Admin Panel</div>
            <div className="gr-page-title">Garage Reports</div>
          </div>
          <div className="gr-topbar-right">
            <div className="gr-search-wrap">
              <svg className="gr-search-icon" width="14" height="14" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
              </svg>
              <input type="text" className="gr-search" placeholder="Search by customer, vehicle, service…"
                value={searchQuery} onChange={e => setSearchQuery(e.target.value)}
                onKeyPress={e => e.key === 'Enter' && handleSearch()}
              />
            </div>
            <select className="gr-filter" value={statusFilter} onChange={e => setStatusFilter(e.target.value)}>
              <option value="all">All Status</option>
              <option value="pending">Pending</option>
              <option value="completed">Completed</option>
              <option value="cancelled">Cancelled</option>
            </select>
            <input type="date" className="gr-date-input" value={startDate}
              onChange={e => setStartDate(e.target.value)} placeholder="From" title="Start date" />
            <input type="date" className="gr-date-input" value={endDate}
              onChange={e => setEndDate(e.target.value)} placeholder="To" title="End date" />
            <button className="gr-btn-primary" onClick={handleSearch}>
              <svg width="13" height="13" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
              </svg>
              Search
            </button>
            {(searchQuery || statusFilter !== 'all' || startDate || endDate) && (
              <button className="gr-btn-ghost" onClick={handleResetFilters}>
                <svg width="11" height="11" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M6 18L18 6M6 6l12 12"/>
                </svg>
                Reset
              </button>
            )}
          </div>
        </div>

        {/* KPI strip */}
        <div className="gr-kpi-strip">
          {kpis.map(({ label, value, sub, icon }) => (
            <div key={label} className="gr-kpi">
              <div className="gr-kpi-icon">{icon}</div>
              <div>
                <div className="gr-kpi-val">{value}</div>
                <div className="gr-kpi-label">{label}</div>
                {sub && <div className="gr-kpi-sub">{sub}</div>}
              </div>
            </div>
          ))}
        </div>

        {/* Summary bar */}
        <div style={{ padding: '12px 32px', background: 'var(--gr-charcoal)', borderBottom: '1px solid var(--gr-border)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexShrink: 0 }}>
          <div style={{ fontFamily: 'Syne', fontSize: '11px', fontWeight: 700, letterSpacing: '0.06em', color: 'var(--gr-muted)', textTransform: 'uppercase' }}>
            Showing {paginatedReports.length} of {totalItems} reports
          </div>
          <div className="gr-filter-row">
            <span style={{ fontFamily: 'Syne', fontSize: '10px', color: 'var(--gr-muted)', fontWeight: 600 }}>FILTER:</span>
            {statusFilter !== 'all' && (
              <span className="gr-status" style={{
                background: STATUS_CONFIG[statusFilter]?.bg || 'rgba(58,58,66,0.5)',
                borderColor: STATUS_CONFIG[statusFilter]?.border || 'rgba(58,58,66,0.5)',
                color: STATUS_CONFIG[statusFilter]?.color || '#8a8a9a'
              }}>
                {STATUS_CONFIG[statusFilter]?.label || statusFilter}
              </span>
            )}
            {startDate && (
              <span style={{ fontFamily: 'Syne', fontSize: '10px', color: 'var(--gr-silver)', fontWeight: 600 }}>
                From: {startDate}
              </span>
            )}
            {endDate && (
              <span style={{ fontFamily: 'Syne', fontSize: '10px', color: 'var(--gr-silver)', fontWeight: 600 }}>
                To: {endDate}
              </span>
            )}
          </div>
        </div>

        {/* Table */}
        <div className="gr-table-wrap gr-scroll">
          {loading ? (
            <div className="gr-loading">
              <div className="gr-spinner"></div>
            </div>
          ) : filtered.length === 0 ? (
            <div style={{ background:'var(--gr-charcoal)', border:'1px solid var(--gr-border)', borderRadius:'6px' }}>
              <div className="gr-empty">
                <div className="gr-empty-icon">
                  <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>
                  </svg>
                </div>
                <div className="gr-empty-title">No reports found</div>
                <div className="gr-empty-sub">{searchQuery || statusFilter !== 'all' || startDate || endDate ? 'Try adjusting your filters' : 'No data available yet'}</div>
              </div>
            </div>
          ) : (
            <table className="gr-table">
              <thead>
                <tr>
                  <th className="gr-th">#</th>
                  <th className="gr-th">ID</th>
                  <th className="gr-th">Customer</th>
                  <th className="gr-th">Vehicle</th>
                  <th className="gr-th">Service</th>
                  <th className="gr-th">Mechanic</th>
                  <th className="gr-th">Status</th>
                  <th className="gr-th">Created At</th>
                  <th className="gr-th">Amount</th>
                  <th className="gr-th">Actions</th>
                </tr>
              </thead>
              <tbody>
                {paginatedReports.map((report, i) => {
                  const st = STATUS_CONFIG[report.status] || STATUS_CONFIG.all
                  const globalIdx = (currentPage - 1) * PAGE_SIZE + i
                  return (
                    <tr key={report.id} className={`gr-tr`}>
                      <td className="gr-td" style={{ color:'var(--gr-muted)', fontFamily:'Syne', fontSize:'11px', fontWeight:700, width:'40px' }}>
                        {String(globalIdx + 1).padStart(2,'0')}
                      </td>
                      <td className="gr-td">
                        <div className="gr-id">#{String(report.id).padStart(4,'0')}</div>
                      </td>
                      <td className="gr-td">
                        <div className="gr-customer-name">{report.customerName}</div>
                        <div className="gr-customer-email">{report.customerEmail}</div>
                      </td>
                      <td className="gr-td">
                        <div style={{ fontFamily: 'Syne', fontSize: '12px', fontWeight: 600, color: 'var(--gr-white)' }}>{report.vehicle}</div>
                        {report.licensePlate && <div style={{ fontSize: '11px', color: 'var(--gr-muted)', marginTop: 2 }}>{report.licensePlate}</div>}
                      </td>
                      <td className="gr-td" style={{ fontFamily: 'Syne', fontSize: '12px', fontWeight: 600, color: 'var(--gr-white)' }}>{report.serviceName}</td>
                      <td className="gr-td" style={{ fontFamily: 'Syne', fontSize: '12px', fontWeight: 600, color: 'var(--gr-silver)' }}>{report.mechanicName}</td>
                      <td className="gr-td">
                        <span className="gr-status" style={{ background: st.bg, borderColor: st.border, color: st.color }}>
                          {st.label}
                        </span>
                      </td>
                      <td className="gr-td" style={{ fontSize: '12px', color: 'var(--gr-silver)' }}>
                        {fmtDate(report.createdAt)}
                      </td>
                      <td className="gr-td"><div className="gr-amount">{fmtCurrency(report.amount)}</div></td>
                      <td className="gr-td">
                        <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                          <button className="gr-btn-sm" onClick={() => handleViewDetail(report)} title="View Report">
                            <svg width="10" height="10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/>
                            </svg>
                            View
                          </button>
                          <div className="gr-menu-wrap" onClick={e => e.stopPropagation()}>
                            <button className="gr-menu-btn" onClick={() => setOpenMenu(openMenu === report.id ? null : report.id)}>
                              <svg width="14" height="14" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z"/>
                              </svg>
                            </button>
                            {openMenu === report.id && (
                              <div className="gr-menu">
                                <div className="gr-menu-section">
                                  <button className="gr-menu-item" onClick={() => handleViewDetail(report)}>
                                    <svg width="11" height="11" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/></svg>
                                    View Details
                                  </button>
                                </div>
                              </div>
                            )}
                          </div>
                        </div>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          )}
        </div>

        {/* Pagination */}
        {totalFilteredPages > 1 && (
          <div className="gr-pagination" style={{ padding: '12px 32px', background: 'var(--gr-charcoal)', borderTop: '1px solid var(--gr-border)', flexShrink: 0 }}>
            <button className="gr-page-btn"
              disabled={currentPage <= 1}
              onClick={() => { setCurrentPage(p => Math.max(1, p - 1)); fetchReports(Math.max(1, currentPage - 1)); }}>
              ← Prev
            </button>
            {getPageNumbers().map((page, i) => (
              page === '...' ? (
                <span key={`ellipsis-${i}`} style={{ fontFamily: 'Syne', fontSize: '10px', color: 'var(--gr-muted)', padding: '0 4px' }}>…</span>
              ) : (
                <button
                  key={page}
                  className={`gr-page-btn ${page === currentPage ? 'active' : ''}`}
                  onClick={() => { setCurrentPage(page); fetchReports(page); }}>
                  {page}
                </button>
              )
            ))}
            <button className="gr-page-btn"
              disabled={currentPage >= totalFilteredPages}
              onClick={() => { setCurrentPage(p => p + 1); fetchReports(currentPage + 1); }}>
              Next →
            </button>
          </div>
        )}

        {/* Detail Modal */}
        {isModalOpen && selectedReport && (
          <div className="gr-modal-backdrop" onClick={e => { if (e.target === e.currentTarget) setIsModalOpen(false); }}>
            <div className="gr-modal">
              <div className="gr-modal-header">
                <div>
                  <div className="gr-modal-eyebrow">Garage Report</div>
                  <h2 className="gr-modal-title">Report #{String(selectedReport.id).padStart(4, '0')}</h2>
                </div>
                <button className="gr-modal-close" onClick={() => setIsModalOpen(false)} aria-label="Close">
                  <svg width="15" height="15" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"/>
                  </svg>
                </button>
              </div>
              <div className="gr-modal-body">
                {detailLoading ? (
                  <div className="gr-loading">
                    <div className="gr-spinner"></div>
                  </div>
                ) : (
                  <>
                    {/* Status badge */}
                    <div style={{ marginBottom: '16px' }}>
                      <span className="gr-status" style={{
                        background: STATUS_CONFIG[selectedReport.status]?.bg,
                        borderColor: STATUS_CONFIG[selectedReport.status]?.border,
                        color: STATUS_CONFIG[selectedReport.status]?.color,
                        fontSize: '11px', padding: '5px 12px'
                      }}>
                        {STATUS_CONFIG[selectedReport.status]?.label || selectedReport.status}
                      </span>
                    </div>

                    {/* Main details */}
                    <div className="gr-detail-row">
                      <div className="gr-detail-label">Customer</div>
                      <div className="gr-detail-value">
                        <div style={{ fontFamily: 'Syne', fontWeight: 700, color: 'var(--gr-white)' }}>{selectedReport.customerName}</div>
                        <div style={{ fontSize: '11px', color: 'var(--gr-silver)' }}>{selectedReport.customerEmail}</div>
                      </div>
                    </div>
                    <div className="gr-detail-row">
                      <div className="gr-detail-label">Vehicle</div>
                      <div className="gr-detail-value">
                        {selectedReport.vehicle}
                        {selectedReport.licensePlate && <span style={{ color: 'var(--gr-silver)', marginLeft: 8 }}>({selectedReport.licensePlate})</span>}
                      </div>
                    </div>
                    <div className="gr-detail-row">
                      <div className="gr-detail-label">Service</div>
                      <div className="gr-detail-value" style={{ fontFamily: 'Syne', fontWeight: 700, color: 'var(--gr-white)' }}>{selectedReport.serviceName}</div>
                    </div>
                    <div className="gr-detail-row">
                      <div className="gr-detail-label">Mechanic</div>
                      <div className="gr-detail-value">{selectedReport.mechanicName}</div>
                    </div>
                    <div className="gr-detail-row">
                      <div className="gr-detail-label">Created At</div>
                      <div className="gr-detail-value">{fmtDate(selectedReport.createdAt)}</div>
                    </div>
                    <div className="gr-detail-row">
                      <div className="gr-detail-label">Amount</div>
                      <div className="gr-amount" style={{ fontSize: '16px' }}>{fmtCurrency(selectedReport.amount)}</div>
                    </div>
                    <div className="gr-detail-row">
                      <div className="gr-detail-label">Payment</div>
                      <div className="gr-detail-value">
                        <span className="gr-status" style={{
                          background: selectedReport.paymentStatus === 'paid' ? 'rgba(34,197,94,0.1)' : selectedReport.paymentStatus === 'pending' ? 'rgba(245,158,11,0.1)' : 'rgba(58,58,66,0.5)',
                          borderColor: selectedReport.paymentStatus === 'paid' ? 'rgba(34,197,94,0.3)' : selectedReport.paymentStatus === 'pending' ? 'rgba(245,158,11,0.3)' : 'rgba(58,58,66,0.5)',
                          color: selectedReport.paymentStatus === 'paid' ? '#86efac' : selectedReport.paymentStatus === 'pending' ? '#fbbf24' : '#8a8a9a',
                          fontSize: '9px', padding: '3px 8px'
                        }}>
                          {selectedReport.paymentStatus === 'paid' ? 'PAID' : selectedReport.paymentStatus === 'pending' ? 'PENDING' : 'N/A'}
                        </span>
                      </div>
                    </div>

                    {/* Work Order & Invoice IDs */}
                    <div className="gr-detail-row">
                      <div className="gr-detail-label">Work Order</div>
                      <div className="gr-detail-value">#{selectedReport.workOrderId || '—'}</div>
                    </div>
                    {selectedReport.invoiceId && (
                      <div className="gr-detail-row">
                        <div className="gr-detail-label">Invoice</div>
                        <div className="gr-detail-value">#{selectedReport.invoiceId}</div>
                      </div>
                    )}

                    {/* Diagnosis */}
                    {selectedReport.diagnosis && (
                      <>
                        <div className="gr-section-title">Diagnosis</div>
                        <div style={{ fontSize: '12px', color: 'var(--gr-light)', lineHeight: '1.7', marginBottom: '4px' }}>
                          {selectedReport.diagnosis}
                        </div>
                      </>
                    )}

                    {/* Work Performed */}
                    {selectedReport.workPerformed && (
                      <>
                        <div className="gr-section-title">Work Performed</div>
                        <div style={{ fontSize: '12px', color: 'var(--gr-light)', lineHeight: '1.7', marginBottom: '4px' }}>
                          {selectedReport.workPerformed}
                        </div>
                      </>
                    )}

                    {/* Labor */}
                    {selectedReport.laborHours != null && (
                      <>
                        <div className="gr-section-title">Labor</div>
                        <div className="gr-detail-row">
                          <div className="gr-detail-label">Hours</div>
                          <div className="gr-detail-value">{selectedReport.laborHours}h @ ${selectedReport.laborRate}/hr = ${(selectedReport.laborHours * selectedReport.laborRate).toFixed(2)}</div>
                        </div>
                      </>
                    )}

                    {/* Parts */}
                    {selectedReport.parts && selectedReport.parts.length > 0 && (
                      <>
                        <div className="gr-section-title">Parts Used</div>
                        <table className="gr-parts-table">
                          <thead>
                            <tr>
                              <th className="gr-parts-th">Part</th>
                              <th className="gr-parts-th">Qty</th>
                              <th className="gr-parts-th" style={{ textAlign: 'right' }}>Price</th>
                            </tr>
                          </thead>
                          <tbody>
                            {selectedReport.parts.map((part, idx) => (
                              <tr key={idx}>
                                <td className="gr-parts-td">{part.name}</td>
                                <td className="gr-parts-td">{part.qty}</td>
                                <td className="gr-parts-td" style={{ textAlign: 'right' }}>{fmtCurrency(part.price)}</td>
                              </tr>
                            ))}
                            <tr>
                              <td className="gr-parts-td" style={{ fontFamily: 'Syne', fontWeight: 700, color: 'var(--gr-white)' }} colSpan={2}>Parts Total</td>
                              <td className="gr-parts-td" style={{ textAlign: 'right', fontFamily: 'Syne', fontWeight: 700, color: 'var(--gr-amber)' }}>
                                {fmtCurrency(selectedReport.parts.reduce((a, p) => a + (p.price * p.qty), 0))}
                              </td>
                            </tr>
                          </tbody>
                        </table>
                      </>
                    )}

                    {/* Technician Notes */}
                    {selectedReport.technicianNotes && (
                      <>
                        <div className="gr-section-title">Technician Notes</div>
                        <div style={{ fontSize: '12px', color: 'var(--gr-light)', lineHeight: '1.7', fontStyle: 'italic' }}>
                          "{selectedReport.technicianNotes}"
                        </div>
                      </>
                    )}
                  </>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default GarageReports