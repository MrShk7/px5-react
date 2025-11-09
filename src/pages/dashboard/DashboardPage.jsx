import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { fetchDashboardSummary } from '../../lib/apiClient'

const palette = [
  '#4c1d95',
  '#f59e0b',
  '#ef4444',
  '#10b981',
  '#6366f1',
  '#ec4899',
  '#14b8a6',
]

const DonutChart = ({ segments, total }) => {
  const normalized = useMemo(() => {
    const validSegments = segments.filter((segment) => segment.percent > 0)
    if (!validSegments.length) {
      return [
        {
          name: 'No bookings yet',
          percent: 100,
          color: '#e5e7eb',
          count: 0,
        },
      ]
    }

    return validSegments.map((segment, index) => ({
      ...segment,
      color: palette[index % palette.length],
    }))
  }, [segments])

  let gradientPoint = 0
  const slices = normalized
    .map((segment) => {
      const nextPoint = gradientPoint + segment.percent
      const slice = `${segment.color} ${gradientPoint}% ${nextPoint}%`
      gradientPoint = nextPoint
      return slice
    })
    .join(', ')

  const chartStyle = {
    background: `conic-gradient(${slices})`,
  }

  return (
    <div className="grid gap-6 md:grid-cols-[220px,1fr] md:items-center">
      <div className="flex items-center justify-center">
        <div className="relative flex h-40 w-40 items-center justify-center rounded-full bg-white shadow-inner sm:h-48 sm:w-48">
          <div
            className="h-full w-full rounded-full"
            style={{ ...chartStyle, transition: 'background 0.4s ease' }}
          />
          <div className="absolute flex h-20 w-20 flex-col items-center justify-center rounded-full bg-white text-center sm:h-28 sm:w-28">
            <p className="text-xs font-semibold text-slate-400">Bookings</p>
            <p className="text-2xl font-semibold text-slate-900">{total}</p>
          </div>
        </div>
      </div>
      <ul className="space-y-3">
        {normalized.map((segment) => (
          <li
            key={segment.name}
            className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-sm"
          >
            <div className="flex items-center gap-3">
              <span
                className="h-2.5 w-2.5 rounded-full"
                style={{ backgroundColor: segment.color }}
              />
              <div>
                <p className="text-sm font-semibold text-slate-700">
                  {segment.name}
                </p>
                <p className="text-xs text-slate-400">
                  {segment.count} booking{segment.count === 1 ? '' : 's'}
                </p>
              </div>
            </div>
            <p className="text-sm font-semibold text-slate-600">
              {Math.round(segment.percent)}%
            </p>
          </li>
        ))}
      </ul>
    </div>
  )
}

const DashboardPage = () => {
  const [summary, setSummary] = useState(null)
  const [status, setStatus] = useState({ loading: false, error: '' })
  const navigate = useNavigate()

  const loadSummary = async () => {
    setStatus({ loading: true, error: '' })
    try {
      const response = await fetchDashboardSummary()
      setSummary(response.data)
    } catch (error) {
      setStatus({ loading: false, error: error.message || 'Failed to load dashboard.' })
      return
    }
    setStatus({ loading: false, error: '' })
  }

  useEffect(() => {
    loadSummary()
  }, [])

  const metrics = summary?.metrics || {}
  const segments = summary?.serviceBreakdown?.segments || []
  const totalBookings = summary?.serviceBreakdown?.total || 0
  const upcoming = summary?.upcomingBookings || []
  const website = summary?.website || { percent: 0, message: '' }

  return (
    <div className="flex h-full flex-col gap-6 px-4 pb-8 sm:px-6 lg:px-0">
      {status.error && (
        <div className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-semibold text-rose-600">
          {status.error}
        </div>
      )}

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_320px]">
        <div className="space-y-6">
          <motion.div
            animate={{ opacity: 1, y: 0 }}
            initial={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.4 }}
            className="rounded-3xl bg-gradient-to-r from-indigo-500 to-indigo-700 px-8 py-6 text-white shadow-xl shadow-indigo-500/20"
          >
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-indigo-200">
                  Website completion
                </p>
                <h2 className="text-2xl font-semibold">{website.percent}% complete</h2>
                <p className="mt-2 text-sm text-indigo-100 max-w-xl">
                  {website.message}
                </p>
              </div>
              <div className="flex items-center gap-4">
                <div className="relative h-20 w-20">
                  <svg className="h-20 w-20 -rotate-90 overflow-visible" viewBox="0 0 120 120">
                    <circle
                      cx="60"
                      cy="60"
                      r="50"
                      stroke="rgba(255,255,255,0.2)"
                      strokeWidth="12"
                      fill="transparent"
                    />
                    <circle
                      cx="60"
                      cy="60"
                      r="50"
                      stroke="white"
                      strokeWidth="12"
                      fill="transparent"
                      strokeDasharray={`${website.percent * 3.14}, 314`}
                      strokeLinecap="round"
                    />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center text-lg font-semibold">
                    {website.percent}%
                  </div>
                </div>
                <button
                  type="button"
                  className="rounded-2xl bg-white px-4 py-2 text-sm font-semibold text-indigo-600 shadow-lg shadow-indigo-700/30 transition hover:bg-indigo-50"
                  onClick={() => navigate('/app/website')}
                >
                  Continue
                </button>
              </div>
            </div>
          </motion.div>

          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {[
              {
                title: 'Booking',
                value: metrics.bookings,
                icon: '🗓️',
              },
              {
                title: 'Customer',
                value: metrics.customers,
                icon: '👥',
              },
              {
                title: 'Service',
                value: metrics.services,
                icon: '📷',
              },
              {
                title: 'Portfolio',
                value: metrics.portfolio,
                icon: '🎞️',
              },
            ].map((metric) => (
              <div
                key={metric.title}
                className="flex items-center gap-4 rounded-3xl border border-slate-200 bg-white px-5 py-4 shadow-lg shadow-slate-900/10"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-indigo-500/10 text-lg">
                  {metric.icon}
                </span>
                <div>
                  <p className="text-sm font-semibold text-slate-500">
                    {metric.title}
                  </p>
                  <p className="text-xl font-semibold text-slate-900">
                    {metric.value ?? '—'}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="min-w-0 rounded-3xl border border-slate-200 bg-white px-4 py-6 shadow-xl shadow-slate-900/10 sm:px-6">
            <header className="mb-5 flex items-center justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-indigo-400">
                  Service wise booking
                </p>
                <h3 className="text-lg font-semibold text-slate-900">
                  Booking distribution
                </h3>
              </div>
              <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-500">
                Total {totalBookings}
              </span>
            </header>
            <DonutChart segments={segments} total={totalBookings} />
          </div>
        </div>

        <aside className="flex h-full flex-col gap-4 rounded-3xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-900/10">
          <header className="flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-indigo-400">
                Upcoming booking
              </p>
              <h3 className="text-lg font-semibold text-slate-900">
                Today & this week
              </h3>
            </div>
            <span className="rounded-xl bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-500">
              {upcoming.length} events
            </span>
          </header>
          <div className="flex-1 space-y-3 overflow-y-auto pr-1">
            {upcoming.length === 0 && !status.loading ? (
              <div className="rounded-2xl border border-dashed border-slate-200 bg-slate-50 px-4 py-6 text-sm text-slate-500">
                No upcoming bookings. Promote your services to fill the week.
              </div>
            ) : (
              upcoming.map((booking) => (
                <div
                  key={booking.id}
                  className="flex flex-col gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-sm sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-slate-700">
                      {booking.serviceName}
                    </p>
                    <p className="text-xs text-slate-400">
                      {booking.customerName || 'Client'} · {booking.timeRange}
                    </p>
                  </div>
                  <span className="self-start rounded-xl bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-500 sm:self-auto">
                    {booking.dateLabel}
                  </span>
                </div>
              ))
            )}
          </div>
        </aside>
      </div>
    </div>
  )
}

export default DashboardPage
