import { useState, useCallback } from 'react'
import paymentService from '../services/paymentService'

export const usePayments = () => {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [payments, setPayments] = useState([])
  const [currentPayment, setCurrentPayment] = useState(null)

  const fetchPayments = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const data = await paymentService.getAll()
      setPayments(data)
      return data
    } catch (err) {
      setError(err.message)
      throw err
    } finally {
      setLoading(false)
    }
  }, [])

  const fetchByInvoice = useCallback(async (invoiceId) => {
    setLoading(true)
    setError(null)
    try {
      const data = await paymentService.getByInvoice(invoiceId)
      return data
    } catch (err) {
      setError(err.message)
      throw err
    } finally {
      setLoading(false)
    }
  }, [])

  const fetchByCustomer = useCallback(async (customerId) => {
    setLoading(true)
    setError(null)
    try {
      const data = await paymentService.getByCustomer(customerId)
      return data
    } catch (err) {
      setError(err.message)
      throw err
    } finally {
      setLoading(false)
    }
  }, [])

  const processStripe = useCallback(async (paymentData) => {
    setLoading(true)
    setError(null)
    try {
      const result = await paymentService.processStripePayment(paymentData)
      setCurrentPayment(result)
      return result
    } catch (err) {
      setError(err.message)
      throw err
    } finally {
      setLoading(false)
    }
  }, [])

  const createStripeIntent = useCallback(async (intentData) => {
    setLoading(true)
    setError(null)
    try {
      const result = await paymentService.createStripeIntent(intentData)
      return result
    } catch (err) {
      setError(err.message)
      throw err
    } finally {
      setLoading(false)
    }
  }, [])

  const processCash = useCallback(async (paymentData) => {
    setLoading(true)
    setError(null)
    try {
      const result = await paymentService.processCashPayment(paymentData)
      setCurrentPayment(result)
      return result
    } catch (err) {
      setError(err.message)
      throw err
    } finally {
      setLoading(false)
    }
  }, [])

  const refund = useCallback(async (paymentId, refundData) => {
    setLoading(true)
    setError(null)
    try {
      const result = await paymentService.refund(paymentId, refundData)
      return result
    } catch (err) {
      setError(err.message)
      throw err
    } finally {
      setLoading(false)
    }
  }, [])

  const getStats = useCallback(async (dateRange) => {
    setLoading(true)
    setError(null)
    try {
      const data = await paymentService.getPaymentStats(dateRange)
      return data
    } catch (err) {
      setError(err.message)
      throw err
    } finally {
      setLoading(false)
    }
  }, [])

  return {
    loading,
    error,
    payments,
    currentPayment,
    fetchPayments,
    fetchByInvoice,
    fetchByCustomer,
    processStripe,
    createStripeIntent,
    processCash,
    refund,
    getStats,
    setError,
  }
}

export default usePayments
