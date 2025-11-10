import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import PropTypes from 'prop-types'
import { clearAuth, loadAuth, saveAuth } from '../utils/authStorage'

const AuthContext = createContext({
  user: null,
  setUser: () => {},
  logout: () => {},
})

export const AuthProvider = ({ children }) => {
  const [user, setUserState] = useState(() => loadAuth())

  useEffect(() => {
    if (user?.email) {
      saveAuth(user)
    } else {
      clearAuth()
    }
  }, [user])

  const setUser = (data) => {
    if (!data) {
      setUserState(null)
      return
    }
    setUserState((prev) => (prev ? { ...prev, ...data } : data))
  }

  const logout = () => {
    setUserState(null)
  }

  const value = useMemo(
    () => ({
      user,
      setUser,
      logout,
    }),
    [user],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

AuthProvider.propTypes = {
  children: PropTypes.node.isRequired,
}

export const useAuth = () => useContext(AuthContext)

