import React, { useState } from 'react'

const InvoiceForm = ({ onSubmit, initialData, onCancel }) => {
  const safeInitialData = initialData || {}
  const [formData, setFormData] = useState({
    customerName: safeInitialData.customerName ?? '',
    customerEmail: safeInitialData.customerEmail ?? '',
    appointmentId: safeInitialData.appointmentId ?? '',
    totalAmount: safeInitialData.totalAmount ?? '',
    taxAmount: safeInitialData.taxAmount ?? '',
    discountAmount: safeInitialData.discountAmount ?? '',
    paymentStatus: safeInitialData.paymentStatus ?? 'pending',
    dueDate: safeInitialData.dueDate ?? '',
    notes: safeInitialData.notes ?? '',
  })

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    onSubmit(formData)
  }

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
        <div>
          <label className="ip-field-label">Customer Name</label>
          <input type="text" name="customerName" className="ip-field-input" placeholder="John Doe"
            value={formData.customerName} onChange={handleChange} required />
        </div>
        <div>
          <label className="ip-field-label">Customer Email</label>
          <input type="email" name="customerEmail" className="ip-field-input" placeholder="john@example.com"
            value={formData.customerEmail} onChange={handleChange} required />
        </div>
        <div>
          <label className="ip-field-label">Appointment ID</label>
          <input type="number" name="appointmentId" className="ip-field-input" placeholder="1"
            value={formData.appointmentId} onChange={handleChange} required />
        </div>
        <div>
          <label className="ip-field-label">Total Amount ($)</label>
          <input type="number" name="totalAmount" className="ip-field-input" placeholder="149.99" step="0.01" min="0"
            value={formData.totalAmount} onChange={handleChange} required />
        </div>
        <div>
          <label className="ip-field-label">Tax Amount ($)</label>
          <input type="number" name="taxAmount" className="ip-field-input" placeholder="11.25" step="0.01" min="0"
            value={formData.taxAmount} onChange={handleChange} />
        </div>
        <div>
          <label className="ip-field-label">Discount Amount ($)</label>
          <input type="number" name="discountAmount" className="ip-field-input" placeholder="0.00" step="0.01" min="0"
            value={formData.discountAmount} onChange={handleChange} />
        </div>
        <div>
          <label className="ip-field-label">Due Date</label>
          <input type="date" name="dueDate" className="ip-field-input"
            value={formData.dueDate} onChange={handleChange} />
        </div>
        <div>
          <label className="ip-field-label">Payment Status</label>
          <select name="paymentStatus" className="ip-field-input" value={formData.paymentStatus} onChange={handleChange}
            style={{ cursor: 'pointer' }}>
            <option value="pending">Pending</option>
            <option value="paid">Paid</option>
            <option value="overdue">Overdue</option>
            <option value="draft">Draft</option>
          </select>
        </div>
      </div>
      <div>
        <label className="ip-field-label">Notes</label>
        <input type="text" name="notes" className="ip-field-input" placeholder="Any additional notes…"
          value={formData.notes} onChange={handleChange} />
      </div>
      <div style={{ display: 'flex', gap: '10px', marginTop: '8px' }}>
        <button type="submit" className="ip-btn-primary" style={{ flex: 1 }}>
          {initialData ? 'Save Changes' : 'Create Invoice'}
        </button>
        <button type="button" className="ip-btn-ghost" onClick={onCancel} style={{ flex: 1 }}>
          Cancel
        </button>
      </div>
    </form>
  )
}

export default InvoiceForm
