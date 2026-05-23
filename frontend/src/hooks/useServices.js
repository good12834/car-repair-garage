import { useState, useEffect } from 'react'
import useApi from './useApi'

const useServices = () => {
  const [services, setServices] = useState([])
  const { data, loading, error, refetch } = useApi('/api/services')

  useEffect(() => {
    if (data) {
      setServices(data)
    }
  }, [data])

  const addService = async (serviceData) => {
    try {
      const response = await fetch('/api/services', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(serviceData),
      })
      if (!response.ok) {
        throw new Error('Failed to add service')
      }
      const newService = await response.json()
      setServices(prev => [...prev, newService])
      return newService
    } catch (err) {
      throw err
    }
  }

  const updateService = async (id, serviceData) => {
    try {
      const response = await fetch(`/api/services/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(serviceData),
      })
      if (!response.ok) {
        throw new Error('Failed to update service')
      }
      const updatedService = await response.json()
      setServices(prev => prev.map(service =>
        service.id === id ? updatedService : service
      ))
      return updatedService
    } catch (err) {
      throw err
    }
  }

  const deleteService = async (id) => {
    try {
      const response = await fetch(`/api/services/${id}`, {
        method: 'DELETE',
      })
      if (!response.ok) {
        throw new Error('Failed to delete service')
      }
      setServices(prev => prev.filter(service => service.id !== id))
    } catch (err) {
      throw err
    }
  }

  return {
    services,
    loading,
    error,
    addService,
    updateService,
    deleteService,
    refetch
  }
}

export default useServices