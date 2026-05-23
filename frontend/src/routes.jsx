import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import About from './pages/About'
import Services from './pages/Services'
import Booking from './pages/Booking'
import Gallery from './pages/Gallery'
import Contact from './pages/Contact'
import Login from './pages/Login'
import Register from './pages/Register'
import ForgotPassword from './pages/ForgotPassword'
import Dashboard from './pages/Dashboard'
import CustomerDashboard from './pages/CustomerDashboard'
import StaffDashboard from './pages/StaffDashboard'
import ProtectedRoute from './components/ProtectedRoute'
import Appointments from './pages/Appointments'
import Customers from './pages/Customers'
import Vehicles from './pages/Vehicles'
import Invoices from './pages/Invoices'
import Reports from './pages/Reports'
import Settings from './pages/Settings'
import Payments from './pages/Payments'
import CustomerInvoices from './pages/CustomerInvoices'
import InvoicesPayments from './pages/InvoicesPayments'
import GarageReports from './pages/GarageReports'

function AppRoutes() {
  return (
    <Router future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/booking" element={<Booking />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        {/* Legacy route for backward compatibility */}
        <Route path="/customer-dashboard" element={<ProtectedRoute allowedRoles={['customer']}><CustomerDashboard /></ProtectedRoute>} />

        {/* Admin/Dashboard Routes - Protected */}
        <Route path="/admin/dashboard" element={<ProtectedRoute allowedRoles={['admin']}><Dashboard /></ProtectedRoute>} />
        <Route path="/staff/dashboard" element={<ProtectedRoute allowedRoles={['admin', 'employee']}><StaffDashboard /></ProtectedRoute>} />
        <Route path="/dashboard" element={<ProtectedRoute allowedRoles={['customer']}><CustomerDashboard /></ProtectedRoute>} />
        <Route path="/appointments" element={<ProtectedRoute allowedRoles={['admin', 'employee']}><Appointments /></ProtectedRoute>} />
        <Route path="/customers" element={<ProtectedRoute allowedRoles={['admin', 'employee']}><Customers /></ProtectedRoute>} />
        <Route path="/vehicles" element={<ProtectedRoute allowedRoles={['admin', 'employee']}><Vehicles /></ProtectedRoute>} />
        <Route path="/invoices" element={<ProtectedRoute allowedRoles={['admin', 'employee']}><Invoices /></ProtectedRoute>} />
        <Route path="/payments" element={<ProtectedRoute allowedRoles={['admin', 'employee']}><Payments /></ProtectedRoute>} />
        <Route path="/reports" element={<ProtectedRoute allowedRoles={['admin', 'employee']}><Reports /></ProtectedRoute>} />
        <Route path="/settings" element={<ProtectedRoute allowedRoles={['admin', 'employee']}><Settings /></ProtectedRoute>} />
        <Route path="/admin/reports" element={<ProtectedRoute allowedRoles={['admin']}><GarageReports /></ProtectedRoute>} />
        <Route path="/invoices-payments" element={<ProtectedRoute allowedRoles={['customer']}><InvoicesPayments /></ProtectedRoute>} />
      </Routes>
    </Router>
  )
}

export default AppRoutes