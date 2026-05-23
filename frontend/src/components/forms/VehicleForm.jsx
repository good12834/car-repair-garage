import React, { useState } from 'react'
import Input from '../ui/Input'
import Button from '../ui/Button'

const VehicleForm = ({ onSubmit, initialData }) => {
  const safeInitialData = initialData || {};
  const [formData, setFormData] = useState({
    make: safeInitialData.make ?? '',
    model: safeInitialData.model ?? '',
    year: safeInitialData.year ?? '',
    vin: safeInitialData.vin ?? '',
    licensePlate: safeInitialData.licensePlate ?? '',
    customerId: safeInitialData.customerId ?? '',
  })

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    onSubmit(formData)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Input
        label="Make"
        name="make"
        value={formData.make}
        onChange={handleChange}
        placeholder="Enter vehicle make"
        required
      />
      <Input
        label="Model"
        name="model"
        value={formData.model}
        onChange={handleChange}
        placeholder="Enter vehicle model"
        required
      />
      <Input
        label="Year"
        type="number"
        name="year"
        value={formData.year}
        onChange={handleChange}
        placeholder="Enter year"
        required
      />
      <Input
        label="VIN"
        name="vin"
        value={formData.vin}
        onChange={handleChange}
        placeholder="Enter VIN"
      />
      <Input
        label="License Plate"
        name="licensePlate"
        value={formData.licensePlate}
        onChange={handleChange}
        placeholder="Enter license plate"
        required
      />
      <Input
        label="Customer ID"
        name="customerId"
        value={formData.customerId}
        onChange={handleChange}
        placeholder="Enter customer ID"
        required
      />
      <Button type="submit">Save Vehicle</Button>
    </form>
  )
}

export default VehicleForm