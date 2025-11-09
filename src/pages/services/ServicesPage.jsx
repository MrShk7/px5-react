import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import ServiceTable from '../../components/services/ServiceTable.jsx'
import ServiceGallery from '../../components/services/ServiceGallery.jsx'
import {
  deleteService,
  fetchServices,
  toggleServiceStatus,
} from '../../lib/apiClient'

const viewTabs = [
  { id: 'table', label: 'Table view', icon: '📋' },
  { id: 'gallery', label: 'Gallery view', icon: '🖼️' },
]

const ServicesPage = () => {
  const [services, setServices] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [view, setView] = useState('table')
  const [search, setSearch] = useState('')
  const [refreshKey, setRefreshKey] = useState(0)
  const navigate = useNavigate()

  const loadServices = async () => {
    setLoading(true)
    setError('')
    try {
      const response = await fetchServices({
        view,
        search,
      })
      setServices(response.data)
    } catch (err) {
      setError(err.message || 'Failed to load services.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    const timeout = setTimeout(() => {
      loadServices()
    }, 250)
    return () => clearTimeout(timeout)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [view, search, refreshKey])

  const title = useMemo(() => {
    if (view === 'table') {
      return 'Service table'
    }
    return 'Service gallery'
  }, [view])

  const handleToggleStatus = async (service) => {
    try {
      await toggleServiceStatus(service.id, !service.isActive)
      setRefreshKey((key) => key + 1)
    } catch (err) {
      setError(err.message || 'Unable to update service status.')
    }
  }

  const handleDelete = async (service) => {
    const confirmDelete = window.confirm(
      `Delete ${service.title}? This cannot be undone.`,
    )
    if (!confirmDelete) return
    try {
      await deleteService(service.id)
      setRefreshKey((key) => key + 1)
    } catch (err) {
      setError(err.message || 'Unable to delete service.')
    }
  }

  const handleEdit = (service) => {
    navigate(`/app/services/${service.id}/edit`)
  }

  return (
    <div className="space-y-6 px-4 pb-8 sm:px-6 lg:px-0">
      <div className="flex flex-col gap-4 rounded-3xl border border-slate-200 bg-white px-5 py-6 shadow-xl shadow-slate-900/5 md:flex-row md:items-center md:justify-between md:px-6">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-indigo-400">
            Service
          </p>
          <h2 className="text-xl font-semibold text-slate-900">{title}</h2>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
          <div className="flex rounded-2xl border border-slate-200 bg-white p-1 shadow-sm">
            {viewTabs.map((tab) => {
              const isActive = tab.id === view
              return (
                <button
                  key={tab.id}
                  className={`flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition ${
                    isActive
                      ? 'bg-indigo-500 text-white shadow-lg shadow-indigo-500/20'
                      : 'text-slate-600 hover:bg-indigo-50 hover:text-indigo-600'
                  }`}
                  onClick={() => setView(tab.id)}
                  type="button"
                >
                  <span>{tab.icon}</span>
                  {tab.label}
                </button>
              )
            })}
          </div>
          <div className="flex h-11 items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 shadow-sm focus-within:border-indigo-500 focus-within:ring-2 focus-within:ring-indigo-200">
            <span className="text-lg text-slate-400">🔍</span>
            <input
              type="search"
              placeholder="Search services"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              className="w-full border-none bg-transparent text-sm font-medium text-slate-600 outline-none sm:w-52 md:w-64"
            />
          </div>
          <button
            type="button"
            onClick={() => navigate('/app/services/new')}
            className="inline-flex h-11 items-center justify-center gap-2 rounded-2xl bg-indigo-500 px-4 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 transition hover:bg-indigo-400"
          >
            + Service
          </button>
        </div>
      </div>

      <AnimatePresence>
        {error && (
          <motion.div
            animate={{ opacity: 1, y: 0 }}
            initial={{ opacity: 0, y: -8 }}
            exit={{ opacity: 0, y: -8 }}
            className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-600"
          >
            {error}
          </motion.div>
        )}
      </AnimatePresence>

      {loading ? (
        <div className="flex h-72 items-center justify-center rounded-3xl border border-slate-200 bg-white shadow-inner">
          <motion.div
            animate={{ rotate: 360 }}
            className="h-10 w-10 rounded-full border-4 border-indigo-200 border-t-indigo-500"
            transition={{ duration: 0.8, repeat: Infinity, ease: 'linear' }}
          />
        </div>
      ) : view === 'table' ? (
        <ServiceTable
          services={services}
          onToggle={handleToggleStatus}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      ) : (
        <ServiceGallery services={services} onEdit={handleEdit} />
      )}
    </div>
  )
}

export default ServicesPage

