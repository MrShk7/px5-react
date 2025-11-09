import { useEffect, useMemo, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import ServiceForm from '../../components/services/ServiceForm.jsx'
import {
  createService,
  fetchService,
  updateService,
} from '../../lib/apiClient'

const defaultService = {
  title: '',
  category: '',
  price: { amount: 0, currency: 'USD' },
  startDate: '',
  endDate: '',
  address: '',
  paymentLink: '',
  description: '',
  photos: [],
}

const toISODate = (value) => {
  if (!value) return ''
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return ''
  return date.toISOString().split('T')[0]
}

const ServiceFormPage = () => {
  const { serviceId } = useParams()
  const navigate = useNavigate()
  const [initialValues, setInitialValues] = useState(defaultService)
  const [loading, setLoading] = useState(Boolean(serviceId))
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    const loadService = async () => {
      if (!serviceId) return
      setLoading(true)
      try {
        const response = await fetchService(serviceId)
        const service = response.data
        setInitialValues({
          title: service.title,
          category: service.category || '',
          price: {
            amount: Number(service.price?.amount ?? 0),
            currency: service.price?.currency || 'USD',
          },
          startDate: toISODate(service.startDate),
          endDate: toISODate(service.endDate),
          address: service.address || '',
          paymentLink: service.paymentLink || '',
          description: service.description || '',
          photos: Array.isArray(service.photos) ? service.photos : [],
        })
      } catch (err) {
        setError(err.message || 'Failed to load service.')
      } finally {
        setLoading(false)
      }
    }

    loadService()
  }, [serviceId])

  const heading = useMemo(
    () => (serviceId ? 'Edit service' : 'Create service'),
    [serviceId],
  )

  const handleSubmit = async (values) => {
    setSaving(true)
    setError('')
    try {
      if (serviceId) {
        await updateService(serviceId, values)
      } else {
        await createService(values)
      }
      navigate('/app/services')
    } catch (err) {
      setError(err.message || 'Unable to save service.')
    } finally {
      setSaving(false)
    }
  }

  if (loading) {
    return (
      <div className="flex h-96 items-center justify-center rounded-3xl border border-slate-200 bg-white shadow-inner">
        <motion.div
          animate={{ rotate: 360 }}
          className="h-10 w-10 rounded-full border-4 border-indigo-200 border-t-indigo-500"
          transition={{ duration: 0.8, repeat: Infinity, ease: 'linear' }}
        />
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="rounded-3xl border border-slate-200 bg-white px-6 py-6 shadow-xl shadow-slate-900/5">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-indigo-400">
          Service
        </p>
        <h2 className="text-xl font-semibold text-slate-900">{heading}</h2>
        <p className="mt-1 text-sm text-slate-500">
          Provide the information your clients need to discover and book your offering.
        </p>
      </div>

      {error && (
        <div className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-600">
          {error}
        </div>
      )}

      <ServiceForm
        initialValues={initialValues}
        saving={saving}
        onSubmit={handleSubmit}
        onCancel={() => navigate('/app/services')}
      />
    </div>
  )
}

export default ServiceFormPage

