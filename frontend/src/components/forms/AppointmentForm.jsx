import React, { useState, useEffect } from 'react'
import { 
  Calendar, 
  Clock, 
  Car, 
  User, 
  Phone, 
  Mail, 
  AlertCircle,
  CheckCircle2,
  X,
  Users,
  Wrench
} from 'lucide-react'
import Input from '../ui/Input'
import Button from '../ui/Button'
import { useNotification } from '../../contexts/NotificationContext'

const AppointmentForm = ({ 
  onSubmit, 
  initialData = null, 
  onCancel,
  customers = [],
  vehicles = [],
  services = [],
  mode = 'create' // 'create' or 'edit'
}) => {
  const [formData, setFormData] = useState({
    customerId: initialData?.customerId || '',
    customerName: initialData?.customerName || '',
    customerEmail: initialData?.customerEmail || '',
    customerPhone: initialData?.customerPhone || '',
    vehicleId: initialData?.vehicleId || '',
    vehicleInfo: initialData?.vehicleInfo || '',
    serviceType: initialData?.serviceType || '',
    serviceId: initialData?.serviceId || '',
    appointmentDate: initialData?.appointmentDate || '',
    appointmentTime: initialData?.appointmentTime || '',
    estimatedDuration: initialData?.estimatedDuration || '',
    priority: initialData?.priority || 'medium',
    notes: initialData?.notes || '',
    status: initialData?.status || 'scheduled'
  })

  const [errors, setErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [selectedCustomer, setSelectedCustomer] = useState(null)
  const [selectedVehicle, setSelectedVehicle] = useState(null)
  const [selectedService, setSelectedService] = useState(null)
  const [availableSlots, setAvailableSlots] = useState([])
  const { addNotification } = useNotification()

  // Service options with pricing and duration
  const serviceOptions = [
    { id: 1, name: 'Oil Change', duration: 30, price: 49.99, category: 'Maintenance' },
    { id: 2, name: 'Brake Repair', duration: 120, price: 199.99, category: 'Repair' },
    { id: 3, name: 'Tire Rotation', duration: 45, price: 29.99, category: 'Maintenance' },
    { id: 4, name: 'Engine Diagnostic', duration: 60, price: 89.99, category: 'Diagnostic' },
    { id: 5, name: 'Battery Replacement', duration: 30, price: 129.99, category: 'Electrical' },
    { id: 6, name: 'AC Repair', duration: 90, price: 149.99, category: 'Climate' },
    { id: 7, name: 'Transmission Service', duration: 180, price: 299.99, category: 'Transmission' },
    { id: 8, name: 'Other', duration: 60, price: 0, category: 'Other' }
  ]

  // Generate time slots
  const generateTimeSlots = () => {
    const slots = []
    const startHour = 8 // 8 AM
    const endHour = 17 // 5 PM
    
    for (let hour = startHour; hour <= endHour; hour++) {
      // Skip lunch hour (12-1)
      if (hour === 12) continue
      
      slots.push({
        value: `${hour.toString().padStart(2, '0')}:00`,
        label: `${hour > 12 ? hour - 12 : hour}:00 ${hour >= 12 ? 'PM' : 'AM'}`,
        available: Math.random() > 0.3 // Mock availability
      })
    }
    return slots
  }

  useEffect(() => {
    setAvailableSlots(generateTimeSlots())
  }, [])

  useEffect(() => {
    if (formData.serviceType) {
      const service = serviceOptions.find(s => s.name === formData.serviceType)
      if (service) {
        setSelectedService(service)
        setFormData(prev => ({
          ...prev,
          estimatedDuration: service.duration,
          serviceId: service.id
        }))
      }
    }
  }, [formData.serviceType])

  useEffect(() => {
    if (formData.customerId && customers.length > 0) {
      const customer = customers.find(c => c.id === formData.customerId)
      if (customer) {
        setSelectedCustomer(customer)
        setFormData(prev => ({
          ...prev,
          customerName: customer.first_name + ' ' + customer.last_name,
          customerEmail: customer.email,
          customerPhone: customer.phone
        }))
      }
    }
  }, [formData.customerId, customers])

  useEffect(() => {
    if (formData.vehicleId && vehicles.length > 0) {
      const vehicle = vehicles.find(v => v.id === formData.vehicleId)
      if (vehicle) {
        setSelectedVehicle(vehicle)
        setFormData(prev => ({
          ...prev,
          vehicleInfo: `${vehicle.make} ${vehicle.model} ${vehicle.year}`
        }))
      }
    }
  }, [formData.vehicleId, vehicles])

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }))
    }
  }

  const validateForm = () => {
    const newErrors = {}

    if (!formData.customerName.trim()) {
      newErrors.customerName = 'Customer name is required'
    }

    if (!formData.customerEmail.trim()) {
      newErrors.customerEmail = 'Email is required'
    } else if (!/\S+@\S+\.\S+/.test(formData.customerEmail)) {
      newErrors.customerEmail = 'Email is invalid'
    }

    if (!formData.customerPhone.trim()) {
      newErrors.customerPhone = 'Phone number is required'
    }

    if (!formData.vehicleInfo.trim()) {
      newErrors.vehicleInfo = 'Vehicle information is required'
    }

    if (!formData.serviceType) {
      newErrors.serviceType = 'Service type is required'
    }

    if (!formData.appointmentDate) {
      newErrors.appointmentDate = 'Appointment date is required'
    } else if (new Date(formData.appointmentDate) < new Date().setHours(0, 0, 0, 0)) {
      newErrors.appointmentDate = 'Appointment date cannot be in the past'
    }

    if (!formData.appointmentTime) {
      newErrors.appointmentTime = 'Appointment time is required'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!validateForm()) {
      addNotification({
        type: 'error',
        title: 'Validation Error',
        message: 'Please fix the errors in the form'
      })
      return
    }

    setIsSubmitting(true)

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      const submissionData = {
        ...formData,
        id: initialData?.id || Date.now(),
        createdAt: initialData?.createdAt || new Date().toISOString(),
        updatedAt: new Date().toISOString()
      }

      onSubmit(submissionData)
      
      addNotification({
        type: 'success',
        title: 'Success',
        message: `Appointment ${mode === 'create' ? 'scheduled' : 'updated'} successfully`
      })
    } catch (error) {
      addNotification({
        type: 'error',
        title: 'Error',
        message: `Failed to ${mode === 'create' ? 'schedule' : 'update'} appointment`
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  const getEndTime = () => {
    if (formData.appointmentTime && selectedService) {
      const startTime = new Date(`2000-01-01T${formData.appointmentTime}`)
      const endTime = new Date(startTime.getTime() + selectedService.duration * 60000)
      return endTime.toTimeString().slice(0, 5)
    }
    return ''
  }

  const isToday = formData.appointmentDate === new Date().toISOString().split('T')[0]

  return (
    <div className="bg-white rounded-lg shadow-lg">
      {/* Header */}
      <div className="flex items-center justify-between p-6 border-b border-gray-200">
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-blue-100 rounded-lg">
            <Calendar className="w-6 h-6 text-blue-600" />
          </div>
          <div>
            <h2 className="text-xl font-semibold text-gray-800">
              {mode === 'create' ? 'Schedule New Appointment' : 'Edit Appointment'}
            </h2>
            <p className="text-sm text-gray-600">
              {mode === 'create' ? 'Book a new service appointment' : 'Update appointment details'}
            </p>
          </div>
        </div>
        {onCancel && (
          <button
            onClick={onCancel}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="w-5 h-5 text-gray-500" />
          </button>
        )}
      </div>

      <form onSubmit={handleSubmit} className="p-6 space-y-6">
        {/* Customer Information */}
        <div className="space-y-4">
          <div className="flex items-center space-x-2">
            <User className="w-5 h-5 text-gray-400" />
            <h3 className="text-lg font-medium text-gray-900">Customer Information</h3>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {/* Customer Selection */}
            {customers.length > 0 && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Select Customer
                </label>
                <select
                  name="customerId"
                  value={formData.customerId}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="">New Customer</option>
                  {customers.map(customer => (
                    <option key={customer.id} value={customer.id}>
                      {customer.first_name} {customer.last_name} - {customer.phone}
                    </option>
                  ))}
                </select>
              </div>
            )}

            <Input
              label="Full Name *"
              name="customerName"
              value={formData.customerName}
              onChange={handleChange}
              placeholder="Enter customer's full name"
              error={errors.customerName}
              icon={User}
              disabled={!!formData.customerId}
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <Input
              label="Email Address *"
              type="email"
              name="customerEmail"
              value={formData.customerEmail}
              onChange={handleChange}
              placeholder="customer@example.com"
              error={errors.customerEmail}
              icon={Mail}
              disabled={!!formData.customerId}
            />
            <Input
              label="Phone Number *"
              name="customerPhone"
              value={formData.customerPhone}
              onChange={handleChange}
              placeholder="(555) 123-4567"
              error={errors.customerPhone}
              icon={Phone}
              disabled={!!formData.customerId}
            />
          </div>
        </div>

        {/* Vehicle Information */}
        <div className="space-y-4">
          <div className="flex items-center space-x-2">
            <Car className="w-5 h-5 text-gray-400" />
            <h3 className="text-lg font-medium text-gray-900">Vehicle Information</h3>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {/* Vehicle Selection */}
            {vehicles.length > 0 && formData.customerId && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Select Vehicle
                </label>
                <select
                  name="vehicleId"
                  value={formData.vehicleId}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="">New Vehicle</option>
                  {vehicles
                    .filter(v => v.customer_id === formData.customerId)
                    .map(vehicle => (
                      <option key={vehicle.id} value={vehicle.id}>
                        {vehicle.make} {vehicle.model} {vehicle.year}
                      </option>
                    ))
                  }
                </select>
              </div>
            )}

            <Input
              label="Vehicle Information *"
              name="vehicleInfo"
              value={formData.vehicleInfo}
              onChange={handleChange}
              placeholder="e.g., 2020 Toyota Camry, VIN: ..."
              error={errors.vehicleInfo}
              icon={Car}
              disabled={!!formData.vehicleId}
            />
          </div>
        </div>

        {/* Service Details */}
        <div className="space-y-4">
          <div className="flex items-center space-x-2">
            <Wrench className="w-5 h-5 text-gray-400" />
            <h3 className="text-lg font-medium text-gray-900">Service Details</h3>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Service Type *
              </label>
              <select
                name="serviceType"
                value={formData.serviceType}
                onChange={handleChange}
                className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                  errors.serviceType ? 'border-red-300' : 'border-gray-300'
                }`}
                required
              >
                <option value="">Select a service</option>
                {serviceOptions.map(service => (
                  <option key={service.id} value={service.name}>
                    {service.name} - ${service.price} ({service.duration}min)
                  </option>
                ))}
              </select>
              {errors.serviceType && (
                <p className="text-red-500 text-xs mt-1">{errors.serviceType}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Priority Level
              </label>
              <select
                name="priority"
                value={formData.priority}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
                <option value="urgent">Urgent</option>
              </select>
            </div>
          </div>

          {selectedService && (
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-medium text-blue-900">{selectedService.name}</h4>
                  <p className="text-sm text-blue-700">{selectedService.category}</p>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-blue-900">${selectedService.price}</p>
                  <p className="text-sm text-blue-700">{selectedService.duration} minutes</p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Appointment Scheduling */}
        <div className="space-y-4">
          <div className="flex items-center space-x-2">
            <Clock className="w-5 h-5 text-gray-400" />
            <h3 className="text-lg font-medium text-gray-900">Schedule</h3>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <Input
              label="Appointment Date *"
              type="date"
              name="appointmentDate"
              value={formData.appointmentDate}
              onChange={handleChange}
              min={new Date().toISOString().split('T')[0]}
              error={errors.appointmentDate}
              icon={Calendar}
              required
            />

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Appointment Time *
              </label>
              <select
                name="appointmentTime"
                value={formData.appointmentTime}
                onChange={handleChange}
                className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                  errors.appointmentTime ? 'border-red-300' : 'border-gray-300'
                }`}
                required
              >
                <option value="">Select time</option>
                {availableSlots.map(slot => (
                  <option 
                    key={slot.value} 
                    value={slot.value}
                    disabled={!slot.available && isToday}
                  >
                    {slot.label} {!slot.available && isToday && '(Unavailable)'}
                  </option>
                ))}
              </select>
              {errors.appointmentTime && (
                <p className="text-red-500 text-xs mt-1">{errors.appointmentTime}</p>
              )}
              
              {formData.appointmentTime && selectedService && (
                <p className="text-sm text-gray-500 mt-1">
                  End time: {getEndTime()} ({selectedService.duration} minutes)
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Additional Information */}
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Additional Notes
            </label>
            <textarea
              name="notes"
              value={formData.notes}
              onChange={handleChange}
              rows="3"
              placeholder="Any special requests, symptoms, or additional information..."
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
            />
          </div>
        </div>

        {/* Form Actions */}
        <div className="flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-3 pt-6 border-t border-gray-200">
          {onCancel && (
            <Button
              type="button"
              variant="secondary"
              onClick={onCancel}
              className="w-full sm:w-auto mb-3 sm:mb-0"
            >
              Cancel
            </Button>
          )}
          <Button
            type="submit"
            variant="primary"
            disabled={isSubmitting}
            className="w-full sm:w-auto"
          >
            {isSubmitting ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                {mode === 'create' ? 'Scheduling...' : 'Updating...'}
              </>
            ) : (
              <>
                <CheckCircle2 className="w-4 h-4 mr-2" />
                {mode === 'create' ? 'Schedule Appointment' : 'Update Appointment'}
              </>
            )}
          </Button>
        </div>
      </form>
    </div>
  )
}

export default AppointmentForm