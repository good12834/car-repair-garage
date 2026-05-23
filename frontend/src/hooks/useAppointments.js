import { useState, useEffect } from 'react'
import useApi from './useApi'

const useAppointments = () => {
  const [appointments, setAppointments] = useState([])
  const { data, loading, error, refetch } = useApi('/api/appointments')

  useEffect(() => {
    if (data) {
      setAppointments(data)
    }
  }, [data])

  const addAppointment = async (appointmentData) => {
    try {
      const response = await fetch('/api/appointments', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(appointmentData),
      })
      if (!response.ok) {
        throw new Error('Failed to add appointment')
      }
      const newAppointment = await response.json()
      setAppointments(prev => [...prev, newAppointment])
      return newAppointment
    } catch (err) {
      throw err
    }
  }

  const updateAppointment = async (id, appointmentData) => {
    try {
      const response = await fetch(`/api/appointments/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(appointmentData),
      })
      if (!response.ok) {
        throw new Error('Failed to update appointment')
      }
      const updatedAppointment = await response.json()
      setAppointments(prev => prev.map(appointment =>
        appointment.id === id ? updatedAppointment : appointment
      ))
      return updatedAppointment
    } catch (err) {
      throw err
    }
  }

  const deleteAppointment = async (id) => {
    try {
      const response = await fetch(`/api/appointments/${id}`, {
        method: 'DELETE',
      })
      if (!response.ok) {
        throw new Error('Failed to delete appointment')
      }
      setAppointments(prev => prev.filter(appointment => appointment.id !== id))
    } catch (err) {
      throw err
    }
  }

  return {
    appointments,
    loading,
    error,
    addAppointment,
    updateAppointment,
    deleteAppointment,
    refetch
  }
}

export default useAppointments