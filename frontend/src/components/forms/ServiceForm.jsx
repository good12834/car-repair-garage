import React, { useState } from 'react'
import Input from '../ui/Input'
import Button from '../ui/Button'

const ServiceForm = ({ onSubmit, initialData }) => {
  const safeInitialData = initialData || {};
  const [formData, setFormData] = useState({
    name: safeInitialData.name ?? '',
    description: safeInitialData.description ?? '',
    price: safeInitialData.price ?? '',
    duration: safeInitialData.duration ?? '',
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
        label="Service Name"
        name="name"
        value={formData.name}
        onChange={handleChange}
        placeholder="Enter service name"
        required
      />
      <Input
        label="Description"
        name="description"
        value={formData.description}
        onChange={handleChange}
        placeholder="Enter service description"
      />
      <Input
        label="Price"
        type="number"
        step="0.01"
        name="price"
        value={formData.price}
        onChange={handleChange}
        placeholder="Enter price"
        required
      />
      <Input
        label="Duration (hours)"
        type="number"
        step="0.5"
        name="duration"
        value={formData.duration}
        onChange={handleChange}
        placeholder="Enter duration in hours"
        required
      />
      <Button type="submit">Save Service</Button>
    </form>
  )
}

export default ServiceForm