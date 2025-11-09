import { useEffect, useMemo, useState } from 'react'
import { useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  createPublicBooking,
  getPublicWebsite,
} from '../../lib/apiClient.js'

const textInputClass =
  'w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-700 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200'

const PublicWebsite = () => {
  const { handle } = useParams()
  const [data, setData] = useState(null)
  const [status, setStatus] = useState({ loading: true, message: '', error: '' })
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    phone: '',
    serviceId: '',
    serviceName: '',
    date: '',
    startTime: '',
    notes: '',
  })

  useEffect(() => {
    const load = async () => {
      try {
        const response = await getPublicWebsite(handle)
        setData(response.data)
        setStatus({ loading: false, message: '', error: '' })
      } catch (error) {
        setStatus({
          loading: false,
          message: '',
          error: error.message || 'Website not found.',
        })
      }
    }
    load()
  }, [handle])

  const theme = useMemo(
    () => ({
      primary: data?.website?.theme?.primary || '#111827',
      accent: data?.website?.theme?.accent || '#4c1d95',
      background: data?.website?.theme?.background || '#f5efe6',
      surface: data?.website?.theme?.surface || '#ffffff',
    }),
    [data],
  )

  const hero = data?.website?.hero || {}
  const brandStrip = data?.website?.brandStrip || {}
  const servicesSection = data?.website?.servicesSection || {}
  const portfolioSection = data?.website?.portfolioSection || {}
  const testimonialsSection = data?.website?.testimonialsSection || {}
  const testimonials = data?.website?.testimonials || []
  const contactSection = data?.website?.contactSection || {}
  const services = data?.services || []
  const portfolio = data?.portfolio || []

  const handleFormChange = (field, value) => {
    setFormState((prev) => ({
      ...prev,
      [field]: value,
    }))
  }

  const submitBooking = async (event) => {
    event.preventDefault()
    try {
      await createPublicBooking(handle, formState)
      setStatus({
        loading: false,
        message: 'Thanks! We will reach out shortly.',
        error: '',
      })
      setFormState({
        name: '',
        email: '',
        phone: '',
        serviceId: '',
        serviceName: '',
        date: '',
        startTime: '',
        notes: '',
      })
    } catch (error) {
      setStatus({
        loading: false,
        message: '',
        error: error.message || 'Unable to submit booking request.',
      })
    }
  }

  if (status.loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-100">
        <motion.div
          animate={{ rotate: 360 }}
          className="h-10 w-10 rounded-full border-4 border-indigo-200 border-t-indigo-500"
          transition={{ duration: 0.8, repeat: Infinity, ease: 'linear' }}
        />
      </div>
    )
  }

  if (!data) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-slate-100 px-6 text-center">
        <h1 className="text-3xl font-semibold text-slate-900">
          {status.error || 'This website is currently unavailable.'}
        </h1>
      </div>
    )
  }

  return (
    <div className="min-h-screen overflow-hidden" style={{ backgroundColor: theme.background }}>
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
          <div className="text-lg font-semibold uppercase tracking-[0.4em] text-slate-900">
            {hero.logo || 'Logo'}
          </div>
          <nav className="hidden items-center gap-6 text-sm font-semibold text-slate-600 md:flex">
            <a href="#hero" className="hover:text-slate-900">
              Home
            </a>
            <a href="#services" className="hover:text-slate-900">
              Services
            </a>
            <a href="#portfolio" className="hover:text-slate-900">
              Portfolio
            </a>
            <a href="#contact" className="hover:text-slate-900">
              Contact
            </a>
          </nav>
          <a
            href="#book"
            className="rounded-full bg-slate-900 px-4 py-2 text-xs font-semibold text-white shadow-lg shadow-slate-900/20 transition hover:bg-slate-800"
            style={{ backgroundColor: theme.primary }}
          >
            Book now
          </a>
        </div>
      </header>

      <main>
        <section
          id="hero"
          className="mx-auto grid max-w-6xl items-center gap-12 px-6 pb-16 pt-14 lg:grid-cols-[1.05fr,1fr]"
        >
          <div className="space-y-6">
            <p className="text-sm uppercase tracking-[0.4em] text-indigo-400">
              {hero.subtitle || 'Hi, I am'}
            </p>
            <h1
              className="text-4xl font-semibold leading-tight text-slate-900 md:text-5xl"
              style={{ color: theme.primary }}
            >
              {hero.title || 'Daniel Rivers'}
            </h1>
            <p className="max-w-xl text-base leading-relaxed text-slate-600">
              {hero.description ||
                'Award-winning photographer specializing in timeless, documentary-style imagery.'}
            </p>
            <a
              href="#book"
              className="inline-flex items-center rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-slate-900/20 transition hover:bg-slate-800"
              style={{ backgroundColor: theme.primary }}
            >
              {hero.buttonLabel || 'Book Photoshoot Now'}
            </a>
          </div>
          <div className="flex justify-center lg:justify-end">
            <div className="relative overflow-hidden rounded-[3rem] border border-slate-200 bg-white shadow-2xl shadow-slate-900/20">
              <img
                src={
                  hero.image ||
                  'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=80'
                }
                alt={hero.title || 'Hero image'}
                className="h-[440px] w-[360px] object-cover"
              />
            </div>
          </div>
        </section>

        {brandStrip?.enabled !== false && (
          <section
            className="relative flex items-center justify-center py-6"
            style={{ backgroundColor: theme.primary }}
          >
            <div className="flex flex-wrap items-center justify-center gap-6 text-xs font-semibold uppercase tracking-[0.3em] text-white/85">
              {(brandStrip.items || []).map((item) => (
                <span key={item} className="flex items-center gap-2">
                  {item}
                  <span className="text-indigo-300">✶</span>
                </span>
              ))}
            </div>
          </section>
        )}

        <section
          id="services"
          className="mx-auto max-w-6xl space-y-12 px-6 py-16"
        >
          <header className="space-y-3 text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-indigo-400">
              Services
            </p>
            <h2 className="text-3xl font-semibold text-slate-900">
              {servicesSection.title || 'Services we provide'}
            </h2>
            <p className="mx-auto max-w-2xl text-sm text-slate-500">
              {servicesSection.subtitle ||
                'Capture every precious moment with us.'}
            </p>
          </header>
          <div className="grid gap-6 md:grid-cols-3">
            {services.map((service) => (
              <article
                key={service.id}
                className="flex flex-col justify-between rounded-3xl border border-slate-200 bg-white p-6 shadow-lg shadow-slate-900/10 transition hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="space-y-3">
                  <p className="text-xs font-semibold uppercase tracking-widest text-indigo-400">
                    {service.location?.city || 'Worldwide'}
                  </p>
                  <h3 className="text-lg font-semibold text-slate-900">
                    {service.title}
                  </h3>
                  <p className="text-sm text-slate-500 line-clamp-4">
                    {service.description ||
                      'Documentary-style imagery with an artistic composition.'}
                  </p>
                </div>
                <div className="mt-6 flex items-center justify-between text-sm font-semibold text-slate-700">
                  <span>${service.price?.amount?.toFixed?.(0) || '240'}</span>
                  <button
                    type="button"
                    onClick={() =>
                      setFormState((prev) => ({
                        ...prev,
                        serviceId: service.id,
                        serviceName: service.title,
                      }))
                    }
                    className="text-xs uppercase tracking-[0.3em] text-indigo-500"
                  >
                    Select
                  </button>
                </div>
              </article>
            ))}
            {!services.length && (
              <div className="col-span-full rounded-3xl border-2 border-dashed border-slate-200 bg-white/80 py-12 text-center text-sm font-medium text-slate-400">
                Services coming soon. Check back later!
              </div>
            )}
          </div>
        </section>

        <section
          id="portfolio"
          className="space-y-12 bg-slate-900 px-6 py-16 text-white"
          style={{ backgroundColor: theme.primary }}
        >
          <header className="mx-auto max-w-2xl space-y-3 text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-indigo-200">
              Portfolio
            </p>
            <h2 className="text-3xl font-semibold">
              {portfolioSection.title || 'My Portfolio'}
            </h2>
            <p className="text-sm text-white/70">
              {portfolioSection.subtitle ||
                'A curated collection of stories captured through an artistic lens.'}
            </p>
          </header>
          <div className="mx-auto grid max-w-6xl gap-4 md:grid-cols-3 lg:grid-cols-4">
            {portfolio.map((item, index) => (
              <div
                key={`${item.url}-${index}`}
                className="overflow-hidden rounded-3xl bg-white/10 shadow-lg shadow-black/20"
              >
                <img
                  src={item.url}
                  alt={item.alt || `Portfolio ${index + 1}`}
                  className="h-48 w-full object-cover transition duration-300 hover:scale-105"
                />
              </div>
            ))}
            {!portfolio.length && (
              <div className="col-span-full rounded-3xl border-2 border-dashed border-white/30 py-12 text-center text-sm font-medium text-white/60">
                Portfolio coming soon. Stay tuned!
              </div>
            )}
          </div>
        </section>

        <section
          id="testimonials"
          className="mx-auto max-w-6xl space-y-12 px-6 py-16"
        >
          <header className="space-y-3 text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-indigo-400">
              Testimonials
            </p>
            <h2 className="text-3xl font-semibold text-slate-900">
              {testimonialsSection.title || 'Happy & satisfied clients'}
            </h2>
            <p className="mx-auto max-w-2xl text-sm text-slate-500">
              {testimonialsSection.subtitle ||
                'Here is what some of my satisfied clients have to say about us.'}
            </p>
          </header>
          <div className="grid gap-6 md:grid-cols-2">
            {testimonials.map((item, index) => (
              <blockquote
                key={`${item.author}-${index}`}
                className="rounded-3xl border border-slate-200 bg-white p-6 shadow-lg shadow-slate-900/10"
              >
                <p className="text-sm text-slate-600">“{item.quote}”</p>
                <footer className="mt-4 text-sm font-semibold text-slate-900">
                  {item.author}
                  {item.role ? (
                    <span className="ml-2 text-xs text-slate-400">
                      {item.role}
                    </span>
                  ) : null}
                </footer>
              </blockquote>
            ))}
            {!testimonials.length && (
              <div className="col-span-full rounded-3xl border-2 border-dashed border-slate-200 bg-white/80 py-12 text-center text-sm font-medium text-slate-400">
                Testimonials coming soon.
              </div>
            )}
          </div>
        </section>

        <section
          id="book"
          className="mx-auto max-w-6xl space-y-10 px-6 py-16"
        >
          <div className="grid gap-8 lg:grid-cols-[1.1fr,0.9fr]">
            <div className="space-y-6 rounded-3xl border border-slate-200 bg-white p-8 shadow-xl shadow-slate-900/10">
              <h3 className="text-2xl font-semibold text-slate-900">
                Book a service
              </h3>
              <p className="text-sm text-slate-500">
                Fill the form and Daniel’s team will reach out with available
                dates and details.
              </p>
              <form className="grid gap-4" onSubmit={submitBooking}>
                <input
                  className={textInputClass}
                  placeholder="Full name"
                  value={formState.name}
                  onChange={(event) =>
                    handleFormChange('name', event.target.value)
                  }
                  required
                />
                <input
                  className={textInputClass}
                  placeholder="Email address"
                  value={formState.email}
                  onChange={(event) =>
                    handleFormChange('email', event.target.value)
                  }
                  required
                />
                <input
                  className={textInputClass}
                  placeholder="Phone number"
                  value={formState.phone}
                  onChange={(event) =>
                    handleFormChange('phone', event.target.value)
                  }
                />
                <select
                  className={textInputClass}
                  value={formState.serviceId}
                  onChange={(event) =>
                    handleFormChange('serviceId', event.target.value)
                  }
                >
                  <option value="">Select a service</option>
                  {services.map((service) => (
                    <option key={service.id} value={service.id}>
                      {service.title}
                    </option>
                  ))}
                </select>
                <input
                  className={textInputClass}
                  placeholder="Or describe the service you need"
                  value={formState.serviceName}
                  onChange={(event) =>
                    handleFormChange('serviceName', event.target.value)
                  }
                />
                <input
                  className={textInputClass}
                  placeholder="Preferred date"
                  value={formState.date}
                  onChange={(event) =>
                    handleFormChange('date', event.target.value)
                  }
                  type="date"
                />
                <input
                  className={textInputClass}
                  placeholder="Preferred time"
                  value={formState.startTime}
                  onChange={(event) =>
                    handleFormChange('startTime', event.target.value)
                  }
                  type="time"
                />
                <textarea
                  className={`${textInputClass} min-h-[120px]`}
                  placeholder="Share any additional details"
                  value={formState.notes}
                  onChange={(event) =>
                    handleFormChange('notes', event.target.value)
                  }
                />
                <button
                  type="submit"
                  className="rounded-2xl bg-indigo-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 transition hover:bg-indigo-400"
                >
                  Submit request
                </button>
              </form>
              {status.message && (
                <p className="text-xs font-semibold text-indigo-500">
                  {status.message}
                </p>
              )}
              {status.error && (
                <p className="text-xs font-semibold text-rose-500">
                  {status.error}
                </p>
              )}
            </div>

            <div
              id="contact"
              className="space-y-6 rounded-3xl border border-slate-200 bg-white p-8 shadow-xl shadow-slate-900/10"
            >
              <h3 className="text-2xl font-semibold text-slate-900">
                {contactSection.title || 'Contact us'}
              </h3>
              <p className="text-sm text-slate-500">
                {contactSection.note ||
                  'Discover specialized service within each category.'}
              </p>
              <div className="space-y-4 text-sm font-semibold text-slate-700">
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-indigo-400">
                    Email
                  </p>
                  <p>{contactSection.email || 'janecooper@gmail.com'}</p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-indigo-400">
                    Phone
                  </p>
                  <p>{contactSection.phone || '+91 99999 88888'}</p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-indigo-400">
                    Address
                  </p>
                  <p>{contactSection.address || '302 Murphy Row, NY 10003'}</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer
        className="border-t border-slate-200 bg-white/90 py-6 text-center text-xs text-slate-500"
        style={{ backgroundColor: theme.surface }}
      >
        © {new Date().getFullYear()} {hero.title || 'Daniel Rivers'}. All rights
        reserved.
      </footer>
    </div>
  )
}

export default PublicWebsite

