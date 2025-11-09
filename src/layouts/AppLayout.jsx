import { NavLink, Navigate, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { useMemo } from 'react'
import { motion } from 'framer-motion'
import PropTypes from 'prop-types'
import { useAuth } from '../context/AuthContext.jsx'

const navItems = [
  { to: '/app/dashboard', label: 'Dashboard', icon: '📊' },
  { to: '/app/bookings', label: 'Booking', icon: '🗓️' },
  { to: '/app/customers', label: 'Customers', icon: '👥' },
  { to: '/app/services', label: 'Services', icon: '📷' },
  { to: '/app/portfolio', label: 'Portfolio', icon: '🎞️' },
  { to: '/app/website', label: 'Website Builder', icon: '🌐' },
  { to: '/app/settings/profile', label: 'Setting', icon: '⚙️' },
]

const SidebarLink = ({ to, label, icon, disabled }) => (
  <NavLink
    to={disabled ? '#' : to}
    className={({ isActive }) =>
      [
        'flex items-center gap-3 rounded-xl px-4 py-2.5 text-sm font-semibold transition',
        disabled
          ? 'cursor-not-allowed text-slate-400'
          : 'hover:bg-indigo-50 hover:text-indigo-600',
        isActive ? 'bg-indigo-100 text-indigo-600' : 'text-slate-600',
      ].join(' ')
    }
    onClick={(event) => {
      if (disabled) {
        event.preventDefault()
      }
    }}
  >
    <span className="text-lg">{icon}</span>
    {label}
  </NavLink>
)

SidebarLink.propTypes = {
  to: PropTypes.string.isRequired,
  label: PropTypes.string.isRequired,
  icon: PropTypes.string.isRequired,
  disabled: PropTypes.bool,
}

const AppLayout = () => {
  const { user, logout } = useAuth()
  const location = useLocation()
  const navigate = useNavigate()

  const activeTitle = useMemo(() => {
    if (!location.pathname.startsWith('/app')) return 'Workspace'
    const current = navItems.find((item) =>
      location.pathname.startsWith(item.to),
    )
    return current?.label || 'Workspace'
  }, [location.pathname])

  if (!user?.email) {
    return <Navigate to="/" replace />
  }

  return (
    <div className="flex min-h-screen bg-slate-100">
      <aside className="hidden w-64 flex-none border-r border-slate-200 bg-[#eadfce] px-6 py-8 lg:flex lg:flex-col">
        <div className="mb-10 flex items-center gap-3">
          <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-500/20 text-2xl text-indigo-500">
            📸
          </span>
          <div>
            <p className="text-lg font-semibold text-slate-900">Pixlfy</p>
            <p className="text-xs text-slate-500">
              Elevate your photography business
            </p>
          </div>
        </div>

        <nav className="flex flex-col gap-1">
          {navItems.map((item) => (
            <SidebarLink key={item.to} {...item} />
          ))}
        </nav>

        <div className="mt-auto flex items-center gap-3 rounded-2xl bg-white/70 px-4 py-4 shadow-sm">
          <div className="h-10 w-10 rounded-full bg-indigo-500/20" />
          <div>
            <p className="text-sm font-semibold text-slate-700">
              {user?.individualProfile?.displayName ||
                user?.studioProfile?.studioName ||
                user.email}
            </p>
            <p className="text-xs text-slate-500">{user.email}</p>
          </div>
        </div>
      </aside>

      <div className="flex w-full flex-col">
        <header className="flex flex-col gap-4 border-b border-slate-200 bg-white/70 px-6 py-5 backdrop-blur">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium uppercase tracking-[0.3em] text-indigo-400">
                {user.accountType === 'studio' ? 'Studio workspace' : 'Creator workspace'}
              </p>
              <h1 className="text-2xl font-semibold text-slate-900">
                {activeTitle}
              </h1>
            </div>
            <div className="flex items-center gap-3">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-600 hover:border-indigo-200 hover:text-indigo-600"
                onClick={() => navigate('/app/services/new')}
              >
                + New Service
              </motion.button>
              {user.handle ? (
                <motion.a
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  href={`/${user.handle}`}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-600 hover:border-indigo-200 hover:text-indigo-600"
                >
                  View site
                </motion.a>
              ) : null}
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="rounded-xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-slate-900/10"
                onClick={logout}
              >
                Logout
              </motion.button>
            </div>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto bg-slate-50/80 px-6 py-8">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

export default AppLayout

