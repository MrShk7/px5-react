const STORAGE_KEY = 'pixlfy.auth'

export const loadAuth = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : null
  } catch (error) {
    console.error('Failed to parse auth storage', error)
    return null
  }
}

export const saveAuth = (auth) => {
  if (!auth) {
    localStorage.removeItem(STORAGE_KEY)
    return
  }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(auth))
}

export const clearAuth = () => {
  localStorage.removeItem(STORAGE_KEY)
}

