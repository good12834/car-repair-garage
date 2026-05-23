import { useState, useEffect } from 'react'
import useApi from './useApi'

const useVehicles = () => {
  const [vehicles, setVehicles] = useState([])
  const { data, loading, error, refetch } = useApi('/api/vehicles')

  useEffect(() => {
    if (data) {
      setVehicles(data)
    }
  }, [data])

  const addVehicle = async (vehicleData) => {
    try {
      const response = await fetch('/api/vehicles', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(vehicleData),
      })
      if (!response.ok) {
        throw new Error('Failed to add vehicle')
      }
      const newVehicle = await response.json()
      setVehicles(prev => [...prev, newVehicle])
      return newVehicle
    } catch (err) {
      throw err
    }
  }

  const updateVehicle = async (id, vehicleData) => {
    try {
      const response = await fetch(`/api/vehicles/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(vehicleData),
      })
      if (!response.ok) {
        throw new Error('Failed to update vehicle')
      }
      const updatedVehicle = await response.json()
      setVehicles(prev => prev.map(vehicle =>
        vehicle.id === id ? updatedVehicle : vehicle
      ))
      return updatedVehicle
    } catch (err) {
      throw err
    }
  }

  const deleteVehicle = async (id) => {
    try {
      const response = await fetch(`/api/vehicles/${id}`, {
        method: 'DELETE',
      })
      if (!response.ok) {
        throw new Error('Failed to delete vehicle')
      }
      setVehicles(prev => prev.filter(vehicle => vehicle.id !== id))
    } catch (err) {
      throw err
    }
  }

  return {
    vehicles,
    loading,
    error,
    addVehicle,
    updateVehicle,
    deleteVehicle,
    refetch
  }
}

export default useVehicles