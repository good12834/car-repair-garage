import { addDays, addWeeks, addMonths, startOfDay, endOfDay, isAfter, isBefore, isEqual, format, parseISO } from 'date-fns'

// Date manipulation utilities
export const addDaysToDate = (date, days) => {
  return addDays(date, days)
}

export const addWeeksToDate = (date, weeks) => {
  return addWeeks(date, weeks)
}

export const addMonthsToDate = (date, months) => {
  return addMonths(date, months)
}

// Date range utilities
export const getStartOfDay = (date) => {
  return startOfDay(date)
}

export const getEndOfDay = (date) => {
  return endOfDay(date)
}

// Date comparison utilities
export const isDateAfter = (date1, date2) => {
  return isAfter(date1, date2)
}

export const isDateBefore = (date1, date2) => {
  return isBefore(date1, date2)
}

export const isDateEqual = (date1, date2) => {
  return isEqual(date1, date2)
}

// Business days utilities
export const isWeekend = (date) => {
  const day = date.getDay()
  return day === 0 || day === 6 // Sunday = 0, Saturday = 6
}

export const addBusinessDays = (date, businessDays) => {
  let result = new Date(date)
  let addedDays = 0

  while (addedDays < businessDays) {
    result = addDays(result, 1)
    if (!isWeekend(result)) {
      addedDays++
    }
  }

  return result
}

// Date validation utilities
export const isValidDateString = (dateString) => {
  try {
    parseISO(dateString)
    return true
  } catch {
    return false
  }
}

export const isFutureDate = (date) => {
  return isAfter(date, new Date())
}

export const isPastDate = (date) => {
  return isBefore(date, new Date())
}

// Time utilities
export const getTimeSlots = (startTime = '09:00', endTime = '17:00', intervalMinutes = 30) => {
  const slots = []
  const start = new Date(`1970-01-01T${startTime}:00`)
  const end = new Date(`1970-01-01T${endTime}:00`)

  let current = new Date(start)

  while (current <= end) {
    slots.push(format(current, 'HH:mm'))
    current = new Date(current.getTime() + intervalMinutes * 60000)
  }

  return slots
}

// Date formatting for different contexts
export const getRelativeDateString = (date) => {
  const now = new Date()
  const diffTime = date - now
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))

  if (diffDays === 0) return 'Today'
  if (diffDays === 1) return 'Tomorrow'
  if (diffDays === -1) return 'Yesterday'
  if (diffDays > 1 && diffDays <= 7) return `In ${diffDays} days`
  if (diffDays < -1 && diffDays >= -7) return `${Math.abs(diffDays)} days ago`

  return format(date, 'MMM dd, yyyy')
}

// Appointment date utilities
export const getNextAvailableDate = (excludedDates = []) => {
  let date = new Date()
  date = addDays(date, 1) // Start from tomorrow

  while (excludedDates.some(excluded => isEqual(date, parseISO(excluded))) || isWeekend(date)) {
    date = addDays(date, 1)
  }

  return date
}

export const getWorkingDaysInMonth = (year, month) => {
  const startDate = new Date(year, month, 1)
  const endDate = new Date(year, month + 1, 0)
  let workingDays = 0

  for (let date = startDate; date <= endDate; date = addDays(date, 1)) {
    if (!isWeekend(date)) {
      workingDays++
    }
  }

  return workingDays
}

// Age calculation
export const calculateAge = (birthDate) => {
  const today = new Date()
  let age = today.getFullYear() - birthDate.getFullYear()
  const monthDiff = today.getMonth() - birthDate.getMonth()

  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
    age--
  }

  return age
}

// Vehicle age calculation
export const calculateVehicleAge = (manufactureYear) => {
  const currentYear = new Date().getFullYear()
  return currentYear - manufactureYear
}