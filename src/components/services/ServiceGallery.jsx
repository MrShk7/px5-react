import PropTypes from 'prop-types'
import { motion } from 'framer-motion'
import { format } from 'date-fns'

const placeholderImage =
  'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=900&q=80'

const formatLocation = (location) => {
  if (!location) return 'Set your location'
  const parts = [location.city, location.country].filter(Boolean)
  return parts.length ? parts.join(', ') : 'Set your location'
}

const ServiceGallery = ({ services, onEdit }) => {
  return (
    <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
      {services.map((service) => (
        <motion.article
          key={service.id}
          layout
          whileHover={{ y: -6, scale: 1.01 }}
          className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl shadow-slate-900/5"
        >
          <div className="relative">
            <img
              src={service.photos?.[0]?.url || placeholderImage}
              alt={service.title}
              className="h-40 w-full object-cover"
            />
            <div className="absolute left-4 top-4 rounded-full bg-white/80 px-3 py-1 text-xs font-semibold text-slate-700 backdrop-blur">
              {service.category || 'Uncategorized'}
            </div>
            <div className="absolute right-4 top-4 rounded-full bg-black/70 px-3 py-1 text-xs font-semibold text-white">
              ⭐ {service.rating?.toFixed(1) ?? '4.5'}
            </div>
          </div>

          <div className="space-y-3 px-5 py-6">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-slate-900">
                {service.title}
              </h3>
              <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-600">
                {service.isActive ? 'Active' : 'Draft'}
              </span>
            </div>
            <p className="flex items-center gap-2 text-sm text-slate-500">
              <span>📍</span>
              {formatLocation(service.location)}
            </p>
            <div className="flex items-center justify-between text-sm text-slate-500">
              <span>
                {service.startDate
                  ? format(new Date(service.startDate), 'dd MMM yyyy')
                  : 'Start date TBD'}
              </span>
              <span className="font-semibold text-indigo-600">
                {service.price?.amount
                  ? `$${service.price.amount.toFixed(2)}`
                  : '$0.00'}
              </span>
            </div>
            <p className="line-clamp-3 text-sm text-slate-500">
              {service.description || 'Add a short description to highlight this service.'}
            </p>
            <button
              className="w-full rounded-2xl bg-slate-900 py-3 text-sm font-semibold text-white shadow-lg shadow-slate-900/10 transition hover:bg-slate-800"
              type="button"
              onClick={() => onEdit(service)}
            >
              View & Edit Service
            </button>
          </div>
        </motion.article>
      ))}
      {!services.length && (
        <div className="col-span-full rounded-3xl border border-dashed border-slate-200 bg-white/80 px-6 py-16 text-center">
          <h3 className="text-lg font-semibold text-slate-700">
            No services published yet
          </h3>
          <p className="mt-2 text-sm text-slate-500">
            Create your first service to showcase to clients.
          </p>
        </div>
      )}
    </div>
  )
}

ServiceGallery.propTypes = {
  services: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string.isRequired,
      title: PropTypes.string.isRequired,
      photos: PropTypes.array,
      category: PropTypes.string,
      location: PropTypes.shape({
        city: PropTypes.string,
        country: PropTypes.string,
      }),
      rating: PropTypes.number,
      startDate: PropTypes.string,
      price: PropTypes.shape({
        amount: PropTypes.number,
      }),
      description: PropTypes.string,
      isActive: PropTypes.bool,
    }),
  ).isRequired,
  onEdit: PropTypes.func.isRequired,
}

export default ServiceGallery

