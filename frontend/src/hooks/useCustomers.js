import { useState, useEffect } from 'react'
import useApi from './useApi'

const useCustomers = () => {
  const [customers, setCustomers] = useState([])
  const { data, loading, error, refetch } = useApi('/api/customers')

  useEffect(() => {
    if (data) {
      setCustomers(data)
    }
  }, [data])

  const addCustomer = async (customerData) => {
    try {
      const response = await fetch('/api/customers', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(customerData),
      })
      if (!response.ok) {
        throw new Error('Failed to add customer')
      }
      const newCustomer = await response.json()
      setCustomers(prev => [...prev, newCustomer])
      return newCustomer
    } catch (err) {
      throw err
    }
  }

  const updateCustomer = async (id, customerData) => {
    try {
      const response = await fetch(`/api/customers/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(customerData),
      })
      if (!response.ok) {
        throw new Error('Failed to update customer')
      }
      const updatedCustomer = await response.json()
      setCustomers(prev => prev.map(customer =>
        customer.id === id ? updatedCustomer : customer
      ))
      return updatedCustomer
    } catch (err) {
      throw err
    }
  }

  const deleteCustomer = async (id) => {
    try {
      const response = await fetch(`/api/customers/${id}`, {
        method: 'DELETE',
      })
      if (!response.ok) {
        throw new Error('Failed to delete customer')
      }
      setCustomers(prev => prev.filter(customer => customer.id !== id))
    } catch (err) {
      throw err
    }
  }

  return {
    customers,
    loading,
    error,
    addCustomer,
    updateCustomer,
    deleteCustomer,
    refetch
  }
}

export default useCustomers