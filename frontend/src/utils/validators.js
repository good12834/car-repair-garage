// Validation utility functions

export const isValidEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

export const isValidPhone = (phone) => {
  const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/
  return phoneRegex.test(phone.replace(/[\s\-\(\)]/g, ''))
}

export const isValidVIN = (vin) => {
  if (!vin || vin.length !== 17) return false
  const vinRegex = /^[A-HJ-NPR-Z0-9]{17}$/i
  return vinRegex.test(vin)
}

export const isValidLicensePlate = (plate) => {
  // Basic validation - can be customized based on local requirements
  return plate && plate.length >= 2 && plate.length <= 10
}

export const isValidYear = (year) => {
  const currentYear = new Date().getFullYear()
  const numYear = parseInt(year)
  return numYear >= 1900 && numYear <= currentYear + 1
}

export const isValidPrice = (price) => {
  const numPrice = parseFloat(price)
  return !isNaN(numPrice) && numPrice >= 0
}

export const isValidDate = (dateString) => {
  const date = new Date(dateString)
  return date instanceof Date && !isNaN(date)
}

export const isValidTime = (timeString) => {
  const timeRegex = /^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/
  return timeRegex.test(timeString)
}

export const validateRequired = (value, fieldName) => {
  if (!value || (typeof value === 'string' && value.trim() === '')) {
    return `${fieldName} is required`
  }
  return null
}

export const validateEmail = (email) => {
  if (!email) return null
  if (!isValidEmail(email)) {
    return 'Please enter a valid email address'
  }
  return null
}

export const validatePhone = (phone) => {
  if (!phone) return null
  if (!isValidPhone(phone)) {
    return 'Please enter a valid phone number'
  }
  return null
}

export const validateVIN = (vin) => {
  if (!vin) return null
  if (!isValidVIN(vin)) {
    return 'Please enter a valid 17-character VIN'
  }
  return null
}

export const validateYear = (year) => {
  if (!year) return null
  if (!isValidYear(year)) {
    return 'Please enter a valid year'
  }
  return null
}

export const validatePrice = (price) => {
  if (!price) return null
  if (!isValidPrice(price)) {
    return 'Please enter a valid price'
  }
  return null
}

export const validateMinLength = (value, minLength, fieldName) => {
  if (value && value.length < minLength) {
    return `${fieldName} must be at least ${minLength} characters`
  }
  return null
}

export const validateMaxLength = (value, maxLength, fieldName) => {
  if (value && value.length > maxLength) {
    return `${fieldName} must be no more than ${maxLength} characters`
  }
  return null
}