import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import CustomerTable from '../../components/customers/CustomerTable.jsx'
import { fetchCustomers } from '../../lib/apiClient'

const CustomersPage = () => {
  const [customers, setCustomers] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [search, setSearch] = useState('')
  const [refreshKey, setRefreshKey] = useState(0)

  const loadCustomers = async () => {
    setLoading(true)
    setError('')
    try {
      const response = await fetchCustomers({ search })
      setCustomers(response.data)
    } catch (err) {
      setError(err.message || 'Failed to load customers.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    const timeout = setTimeout(() => {
      loadCustomers()
    }, 250)
    return () => clearTimeout(timeout)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search, refreshKey])

  return (
    <div className="space-y-6 px-4 pb-8 sm:px-6 lg:px-0">
      <div className="flex flex-col gap-4 rounded-3xl border border-slate-200 bg-white px-5 py-6 shadow-xl shadow-slate-900/5 md:flex-row md:items-center md:justify-between md:px-6">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-indigo-400">
            Customers
          </p>
          <h2 className="text-xl font-semibold text-slate-900">Customer directory</h2>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="flex h-11 items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 shadow-sm focus-within:border-indigo-500 focus-within:ring-2 focus-within:ring-indigo-200">
            <span className="text-lg text-slate-400">🔍</span>
            <input
              type="search"
              placeholder="Search customers"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              className="w-full border-none bg-transparent text-sm font-medium text-slate-600 outline-none sm:w-52 md:w-64"
            />
          </div>
          <button
            type="button"
            onClick={() => setRefreshKey((key) => key + 1)}
            className="inline-flex h-11 items-center justify-center gap-2 rounded-2xl border border-slate-200 px-4 text-sm font-semibold text-slate-600 transition hover:border-indigo-200 hover:text-indigo-600"
          >
            Refresh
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
      ) : (
        <CustomerTable customers={customers} />
      )}
    </div>
  )
}

export default CustomersPage

