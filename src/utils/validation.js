// ── Form validation helpers ────────────────────────────────────────────────

export function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

export function validatePhone(phone) {
  return /^[6-9]\d{9}$/.test(phone.replace(/\s/g, ''))
}

export function validateBookingForm(data) {
  const errors = {}

  if (!data.fullName?.trim()) errors.fullName = 'Full name is required'
  if (!data.email?.trim()) {
    errors.email = 'Email is required'
  } else if (!validateEmail(data.email)) {
    errors.email = 'Enter a valid email address'
  }
  if (!data.phone?.trim()) {
    errors.phone = 'Phone number is required'
  } else if (!validatePhone(data.phone)) {
    errors.phone = 'Enter a valid 10-digit phone number'
  }
  if (!data.address?.trim()) errors.address = 'Address is required'
  if (!data.description?.trim()) {
    errors.description = 'Problem description is required'
  } else if (data.description.trim().length < 10) {
    errors.description = 'Description must be at least 10 characters'
  }
  if (!data.preferredDate) {
    errors.preferredDate = 'Please select a preferred date'
  } else {
    const today = new Date()
    today.setHours(0, 0, 0, 0)
    const selected = new Date(data.preferredDate)
    if (selected < today) {
      errors.preferredDate = 'Cannot select a past date'
    }
  }
  if (!data.timeSlot) errors.timeSlot = 'Please select a time slot'
  if (!data.urgency) errors.urgency = 'Please select urgency level'

  return errors
}

export function validateLoginForm(data) {
  const errors = {}
  if (!data.email?.trim()) errors.email = 'Email is required'
  else if (!validateEmail(data.email)) errors.email = 'Enter a valid email'
  if (!data.password?.trim()) errors.password = 'Password is required'
  return errors
}

export function validateSignupForm(data) {
  const errors = {}
  if (!data.name?.trim()) errors.name = 'Full name is required'
  if (!data.email?.trim()) {
    errors.email = 'Email is required'
  } else if (!validateEmail(data.email)) {
    errors.email = 'Enter a valid email'
  }
  if (!data.password?.trim()) {
    errors.password = 'Password is required'
  } else if (data.password.length < 6) {
    errors.password = 'Password must be at least 6 characters'
  }
  if (data.password !== data.confirmPassword) {
    errors.confirmPassword = 'Passwords do not match'
  }
  return errors
}
