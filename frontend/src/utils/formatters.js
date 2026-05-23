import { format, parseISO } from 'date-fns'

// Date and time formatters
export const formatDate = (date, formatString = 'MM/dd/yyyy') => {
  if (!date) return ''
  try {
    const dateObj = typeof date === 'string' ? parseISO(date) : date
    return format(dateObj, formatString)
  } catch (error) {
    console.error('Error formatting date:', error)
    return ''
  }
}

export const formatTime = (time, formatString = 'HH:mm') => {
  if (!time) return ''
  try {
    const timeObj = typeof time === 'string' ? parseISO(`1970-01-01T${time}`) : time
    return format(timeObj, formatString)
  } catch (error) {
    console.error('Error formatting time:', error)
    return ''
  }
}

export const formatDateTime = (dateTime, formatString = 'MM/dd/yyyy HH:mm') => {
  if (!dateTime) return ''
  try {
    const dateObj = typeof dateTime === 'string' ? parseISO(dateTime) : dateTime
    return format(dateObj, formatString)
  } catch (error) {
    console.error('Error formatting datetime:', error)
    return ''
  }
}

// Currency formatters
export const formatCurrency = (amount, currency = 'USD', locale = 'en-US') => {
  if (amount == null) return ''
  try {
    return new Intl.NumberFormat(locale, {
      style: 'currency',
      currency: currency,
    }).format(amount)
  } catch (error) {
    console.error('Error formatting currency:', error)
    return `$${amount}`
  }
}

// Number formatters
export const formatNumber = (number, options = {}) => {
  if (number == null) return ''
  try {
    return new Intl.NumberFormat('en-US', options).format(number)
  } catch (error) {
    console.error('Error formatting number:', error)
    return number.toString()
  }
}

export const formatPercentage = (value, decimals = 1) => {
  if (value == null) return ''
  try {
    return `${(value * 100).toFixed(decimals)}%`
  } catch (error) {
    console.error('Error formatting percentage:', error)
    return `${value}%`
  }
}

// Text formatters
export const formatPhoneNumber = (phone) => {
  if (!phone) return ''
  // Remove all non-digit characters
  const cleaned = phone.replace(/\D/g, '')
  // Format as (XXX) XXX-XXXX
  const match = cleaned.match(/^(\d{3})(\d{3})(\d{4})$/)
  if (match) {
    return `(${match[1]}) ${match[2]}-${match[3]}`
  }
  return phone
}

export const formatName = (firstName, lastName) => {
  if (!firstName && !lastName) return ''
  return [firstName, lastName].filter(Boolean).join(' ')
}

export const formatAddress = (address) => {
  if (!address) return ''
  return address.split(',').map(part => part.trim()).join(', ')
}

// Status formatters
export const formatAppointmentStatus = (status) => {
  const statusMap = {
    scheduled: 'Scheduled',
    confirmed: 'Confirmed',
    in_progress: 'In Progress',
    completed: 'Completed',
    cancelled: 'Cancelled',
    no_show: 'No Show',
  }
  return statusMap[status] || status
}

export const formatPaymentStatus = (status) => {
  const statusMap = {
    pending: 'Pending',
    paid: 'Paid',
    overdue: 'Overdue',
    cancelled: 'Cancelled',
    refunded: 'Refunded',
  }
  return statusMap[status] || status
}

// File size formatter
export const formatFileSize = (bytes) => {
  if (bytes === 0) return '0 Bytes'
  const k = 1024
  const sizes = ['Bytes', 'KB', 'MB', 'GB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
}

// VIN formatter (groups of 4 characters)
export const formatVIN = (vin) => {
  if (!vin) return ''
  return vin.toUpperCase().replace(/(.{4})/g, '$1 ').trim()
}

// License plate formatter
export const formatLicensePlate = (plate) => {
  if (!plate) return ''
  return plate.toUpperCase()
}