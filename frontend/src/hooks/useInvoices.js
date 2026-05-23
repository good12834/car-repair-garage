import { useState, useEffect } from 'react'
import useApi from './useApi'

const useInvoices = () => {
  const [invoices, setInvoices] = useState([])
  const { data, loading, error, refetch } = useApi('/api/invoices')

  useEffect(() => {
    if (data) {
      setInvoices(data)
    }
  }, [data])

  const addInvoice = async (invoiceData) => {
    try {
      const response = await fetch('/api/invoices', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(invoiceData),
      })
      if (!response.ok) {
        throw new Error('Failed to add invoice')
      }
      const newInvoice = await response.json()
      setInvoices(prev => [...prev, newInvoice])
      return newInvoice
    } catch (err) {
      throw err
    }
  }

  const updateInvoice = async (id, invoiceData) => {
    try {
      const response = await fetch(`/api/invoices/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(invoiceData),
      })
      if (!response.ok) {
        throw new Error('Failed to update invoice')
      }
      const updatedInvoice = await response.json()
      setInvoices(prev => prev.map(invoice =>
        invoice.id === id ? updatedInvoice : invoice
      ))
      return updatedInvoice
    } catch (err) {
      throw err
    }
  }

  const deleteInvoice = async (id) => {
    try {
      const response = await fetch(`/api/invoices/${id}`, {
        method: 'DELETE',
      })
      if (!response.ok) {
        throw new Error('Failed to delete invoice')
      }
      setInvoices(prev => prev.filter(invoice => invoice.id !== id))
    } catch (err) {
      throw err
    }
  }

  return {
    invoices,
    loading,
    error,
    addInvoice,
    updateInvoice,
    deleteInvoice,
    refetch
  }
}

export default useInvoices