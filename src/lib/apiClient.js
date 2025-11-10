import { loadAuth } from '../utils/authStorage'

const API_BASE_URL =
  import.meta.env.VITE_API_URL?.replace(/\/$/, '') || 'http://localhost:5000/api'

const defaultHeaders = {
  'Content-Type': 'application/json',
}

const buildHeaders = (headers = {}) => {
  const auth = loadAuth()
  return {
    ...defaultHeaders,
    ...(auth?.email ? { 'x-user-email': auth.email } : {}),
    ...headers,
  }
}

const request = async (path, options = {}) => {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers: buildHeaders(options.headers),
    body: options.body ? JSON.stringify(options.body) : undefined,
  })

  const payload = await response.json().catch(() => ({}))

  if (!response.ok) {
    const error = new Error(payload?.message || 'Unexpected error')
    error.status = response.status
    error.payload = payload
    throw error
  }

  return payload
}

export const requestOtp = (email) =>
  request('/auth/request-otp', {
    method: 'POST',
    body: { email },
  })

export const verifyOtp = (email, otp) =>
  request('/auth/verify-otp', {
    method: 'POST',
    body: { email, otp },
  })

export const socialLogin = (idToken) =>
  request('/auth/social-login', {
    method: 'POST',
    body: { idToken },
  })

export const checkHandleAvailability = (handle, email) =>
  request('/auth/check-handle', {
    method: 'POST',
    body: { handle, email },
  })

export const submitOnboarding = (data) =>
  request('/onboarding/profile', {
    method: 'POST',
    body: data,
  })

export const fetchServices = (params = {}) => {
  const query = new URLSearchParams(
    Object.entries(params).reduce((acc, [key, value]) => {
      if (value !== undefined && value !== null && value !== '') {
        acc[key] = value
      }
      return acc
    }, {}),
  ).toString()

  return request(`/services${query ? `?${query}` : ''}`, {
    method: 'GET',
  })
}

export const fetchService = (serviceId) =>
  request(`/services/${serviceId}`, {
    method: 'GET',
  })

export const createService = (data) =>
  request('/services', {
    method: 'POST',
    body: data,
  })

export const updateService = (serviceId, data) =>
  request(`/services/${serviceId}`, {
    method: 'PATCH',
    body: data,
  })

export const deleteService = (serviceId) =>
  request(`/services/${serviceId}`, {
    method: 'DELETE',
  })

export const toggleServiceStatus = (serviceId, isActive) =>
  request(`/services/${serviceId}/toggle`, {
    method: 'POST',
    body: { isActive },
  })

export const fetchCustomers = (params = {}) => {
  const query = new URLSearchParams(
    Object.entries(params).reduce((acc, [key, value]) => {
      if (value !== undefined && value !== null && value !== '') {
        acc[key] = value
      }
      return acc
    }, {}),
  ).toString()

  return request(`/customers${query ? `?${query}` : ''}`, { method: 'GET' })
}

export const fetchBookings = (params = {}) => {
  const query = new URLSearchParams(
    Object.entries(params).reduce((acc, [key, value]) => {
      if (value !== undefined && value !== null && value !== '') {
        acc[key] = value
      }
      return acc
    }, {}),
  ).toString()

  return request(`/bookings${query ? `?${query}` : ''}`, { method: 'GET' })
}

export const updateBooking = (bookingId, data) =>
  request(`/bookings/${bookingId}`, {
    method: 'PATCH',
    body: data,
  })

export const deleteBooking = (bookingId) =>
  request(`/bookings/${bookingId}`, {
    method: 'DELETE',
  })

export const fetchPortfolio = () =>
  request('/portfolio', { method: 'GET' })

export const replacePortfolio = (items) =>
  request('/portfolio', {
    method: 'PUT',
    body: items,
  })

export const fetchDashboardSummary = () =>
  request('/dashboard/summary', { method: 'GET' })

export const fetchProfile = () =>
  request('/profile', { method: 'GET' })

export const updateProfile = (data) =>
  request('/profile', {
    method: 'PATCH',
    body: data,
  })

export const getWebsiteConfig = () =>
  request('/website', { method: 'GET' })

export const updateWebsiteConfig = (data) =>
  request('/website', {
    method: 'PATCH',
    body: data,
  })

export const getPublicWebsite = (handle) =>
  request(`/public/website/${handle}`, {
    method: 'GET',
  })

export const createPublicBooking = (handle, data) =>
  request(`/public/website/${handle}/bookings`, {
    method: 'POST',
    body: data,
  })

