import { useCallback, useEffect, useMemo, useState } from 'react'
import { motion as Motion } from 'framer-motion'
import WebsitePreview from '../../components/website/WebsitePreview.jsx'
import {
  getWebsiteConfig,
  updateWebsiteConfig,
  fetchServices,
  fetchPortfolio,
  replacePortfolio,
} from '../../lib/apiClient'
import { useAuth } from '../../context/AuthContext.jsx'

const textInputClass =
  'w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-700 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200'

const WebsiteBuilderPage = () => {
  const { user, setUser } = useAuth()
  const [activePanel, setActivePanel] = useState('hero')
  const [config, setConfig] = useState(null)
  const [services, setServicesState] = useState([])
  const [portfolio, setPortfolio] = useState([])
  const [handle, setHandle] = useState(user?.handle || '')
  const [status, setStatus] = useState({ saving: false, message: '' })
  const [previewMode, setPreviewMode] = useState('desktop')

  const fetchData = useCallback(async () => {
    const [websiteResponse, servicesResponse, portfolioResponse] =
      await Promise.all([getWebsiteConfig(), fetchServices(), fetchPortfolio()])

    const data = websiteResponse.data

    setConfig(data.website)
    setServicesState(data.services || servicesResponse?.data || [])
    setPortfolio(portfolioResponse.data || [])
    if (data.handle) {
      setHandle(data.handle)
      setUser({ ...user, handle: data.handle })
    }
  }, [setUser, user])

  useEffect(() => {
    fetchData().catch((error) => {
      setStatus({
        saving: false,
        message: error.message || 'Failed to load website builder.',
      })
    })
  }, [])

  const builderPanels = useMemo(
    () => [
      { id: 'hero', label: 'Hero section' },
      { id: 'brand', label: 'Brand strip' },
      { id: 'services', label: 'Services' },
      { id: 'portfolio', label: 'Portfolio section' },
      { id: 'gallery', label: 'Portfolio gallery' },
      { id: 'testimonials', label: 'Testimonials' },
      { id: 'contact', label: 'Contact' },
      { id: 'theme', label: 'Theme & SEO' },
    ],
    [],
  )

  const updateConfig = (path, value) => {
    setConfig((prev) => {
      const next = JSON.parse(JSON.stringify(prev || {}))
      const segments = path.split('.')
      let pointer = next
      segments.forEach((segment, index) => {
        if (index === segments.length - 1) {
          pointer[segment] = value
        } else {
          pointer[segment] = pointer[segment] || {}
          pointer = pointer[segment]
        }
      })
      return next
    })
  }

  const hero = config?.hero || {}
  const brandStrip = config?.brandStrip || {}
  const servicesSection = config?.servicesSection || {}
  const portfolioSection = config?.portfolioSection || {}
  const testimonialsSection = config?.testimonialsSection || {}
  const testimonials = config?.testimonials || []
  const contactSection = config?.contactSection || {}
  const theme = config?.theme || {}
  const seo = config?.seo || {}

  const brandItemsText = useMemo(
    () => (brandStrip.items || []).join('\n'),
    [brandStrip.items],
  )

  const handleSave = async () => {
    setStatus({ saving: true, message: '' })
    try {
      await updateWebsiteConfig({
        handle,
        hero,
        brandStrip: {
          ...brandStrip,
          items: brandItemsText
            .split('\n')
            .map((item) => item.trim())
            .filter(Boolean),
        },
        servicesSection,
        portfolioSection,
        testimonialsSection,
        testimonials,
        contactSection,
        theme,
        seo,
      })
      await replacePortfolio(portfolio)
      await fetchData()
      setStatus({ saving: false, message: 'Website saved successfully.' })
    } catch (error) {
      setStatus({
        saving: false,
        message: error.message || 'Failed to save website.',
      })
    }
  }

  const addTestimonial = () => {
    updateConfig('testimonials', [
      ...testimonials,
      { quote: '', author: '', role: '' },
    ])
  }

  const updateTestimonial = (index, field, value) => {
    const next = testimonials.map((item, idx) =>
      idx === index ? { ...item, [field]: value } : item,
    )
    updateConfig('testimonials', next)
  }

  const removeTestimonial = (index) => {
    updateConfig(
      'testimonials',
      testimonials.filter((_, idx) => idx !== index),
    )
  }

  const handleHeroImageUpload = (event) => {
    const file = event.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => {
      updateConfig('hero.image', reader.result)
    }
    reader.readAsDataURL(file)
    event.target.value = ''
  }

  if (!config) {
    return (
      <div className="flex h-full items-center justify-center">
        <Motion.div
          animate={{ rotate: 360 }}
          className="h-10 w-10 rounded-full border-4 border-indigo-200 border-t-indigo-500"
          transition={{ duration: 0.8, repeat: Infinity, ease: 'linear' }}
        />
      </div>
    )
  }

  return (
    <div className="flex h-full flex-col gap-6 px-4 pb-8 sm:px-6 lg:px-0">
      <header className="flex flex-col gap-4 rounded-3xl border border-slate-200 bg-white px-5 py-5 shadow-lg shadow-slate-900/10 md:flex-row md:items-center md:justify-between md:px-6">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-indigo-400">
            Website builder
          </p>
          <h1 className="text-2xl font-semibold text-slate-900">
            Design your public studio site
          </h1>
          <p className="text-sm text-slate-500">
            Customize hero copy, brand colors, services, and testimonials. Your
            site is available at{' '}
            <span className="font-semibold text-indigo-500">
              {handle ? `${window.location.origin}/${handle}` : 'choose a URL'}
            </span>
            .
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <input
            value={handle}
            onChange={(event) => setHandle(event.target.value.toLowerCase())}
            placeholder="website handle"
            className="w-full rounded-2xl border border-slate-200 px-4 py-2 text-sm font-medium text-slate-600 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200 md:w-52"
          />
          <button
            type="button"
            onClick={handleSave}
            disabled={status.saving}
            className="rounded-2xl bg-indigo-500 px-5 py-2 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 transition hover:bg-indigo-400 disabled:cursor-not-allowed disabled:bg-indigo-300"
          >
            {status.saving ? 'Saving...' : 'Save website'}
          </button>
        </div>
      </header>

      {status.message ? (
        <div className="rounded-2xl border border-indigo-200 bg-indigo-50 px-4 py-3 text-sm font-medium text-indigo-700">
          {status.message}
        </div>
      ) : null}

      <div className="grid gap-6 xl:grid-cols-[minmax(0,36fr)_minmax(0,1fr)]">
        <div className="grid flex-1 gap-6 lg:grid-cols-[360px,1fr]">
          <aside className="hidden h-full flex-col gap-4 overflow-y-auto rounded-3xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-900/10 lg:flex">
            <nav className="flex flex-col gap-2">
              {builderPanels.map((panel) => (
                <button
                  key={panel.id}
                  type="button"
                  onClick={() => setActivePanel(panel.id)}
                  className={`flex items-center justify-between rounded-2xl px-4 py-3 text-left text-sm font-semibold transition ${
                    activePanel === panel.id
                      ? 'bg-indigo-500 text-white shadow-lg shadow-indigo-500/20'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {panel.label}
                </button>
              ))}
            </nav>

            <div className="h-px w-full bg-slate-200" />

            <div className="flex-1 overflow-y-auto">
              {activePanel === 'hero' && (
                <div className="space-y-4">
                  <label className="block text-sm font-semibold text-slate-600">
                    Hero subtitle
                    <input
                      className={textInputClass}
                      value={hero.subtitle || ''}
                      onChange={(event) =>
                        updateConfig('hero.subtitle', event.target.value)
                      }
                    />
                  </label>
                  <label className="block text-sm font-semibold text-slate-600">
                    Hero title
                    <input
                      className={textInputClass}
                      value={hero.title || ''}
                      onChange={(event) =>
                        updateConfig('hero.title', event.target.value)
                      }
                    />
                  </label>
                  <label className="block text-sm font-semibold text-slate-600">
                    Description
                    <textarea
                      className={`${textInputClass} min-h-[120px]`}
                      value={hero.description || ''}
                      onChange={(event) =>
                        updateConfig('hero.description', event.target.value)
                      }
                    />
                  </label>
                  <label className="block text-sm font-semibold text-slate-600">
                    Button label
                    <input
                      className={textInputClass}
                      value={hero.buttonLabel || ''}
                      onChange={(event) =>
                        updateConfig('hero.buttonLabel', event.target.value)
                      }
                    />
                  </label>
                  <label className="block text-sm font-semibold text-slate-600">
                    Hero image
                    <div className="mt-2 flex flex-col gap-3">
                      <label className="flex h-12 cursor-pointer items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-white text-sm font-semibold text-slate-600 transition hover:border-indigo-300 hover:text-indigo-600">
                        Upload image
                        <input
                          type="file"
                          accept="image/png,image/jpeg,image/jpg"
                          className="hidden"
                          onChange={handleHeroImageUpload}
                        />
                      </label>
                      <p className="text-xs text-slate-400">
                        Prefer a hosted image? Paste the URL below.
                      </p>
                      <input
                        className={textInputClass}
                        value={hero.image || ''}
                        onChange={(event) =>
                          updateConfig('hero.image', event.target.value)
                        }
                        placeholder="https://..."
                      />
                    </div>
                  </label>
                </div>
              )}

              {activePanel === 'brand' && (
                <div className="space-y-4">
                  <label className="flex items-center gap-3 text-sm font-semibold text-slate-600">
                    <input
                      type="checkbox"
                      checked={brandStrip.enabled !== false}
                      onChange={(event) =>
                        updateConfig('brandStrip.enabled', event.target.checked)
                      }
                      className="h-4 w-4 rounded border-slate-300 text-indigo-500 focus:ring-indigo-200"
                    />
                    Show brand strip
                  </label>
                  <label className="block text-sm font-semibold text-slate-600">
                    Items (one per line)
                    <textarea
                      className={`${textInputClass} min-h-[160px]`}
                      value={brandItemsText}
                      onChange={(event) =>
                        updateConfig(
                          'brandStrip.items',
                          event.target.value.split('\n'),
                        )
                      }
                    />
                  </label>
                </div>
              )}

              {activePanel === 'services' && (
                <div className="space-y-4">
                  <label className="block text-sm font-semibold text-slate-600">
                    Section title
                    <input
                      className={textInputClass}
                      value={servicesSection.title || ''}
                      onChange={(event) =>
                        updateConfig('servicesSection.title', event.target.value)
                      }
                    />
                  </label>
                  <label className="block text-sm font-semibold text-slate-600">
                    Subtitle
                    <textarea
                      className={`${textInputClass} min-h-[120px]`}
                      value={servicesSection.subtitle || ''}
                      onChange={(event) =>
                        updateConfig(
                          'servicesSection.subtitle',
                          event.target.value,
                        )
                      }
                    />
                  </label>
                  <p className="rounded-2xl bg-slate-50 p-4 text-xs text-slate-500">
                    Services are pulled automatically from your dashboard. Add or
                    edit them from the Services tab.
                  </p>
                </div>
              )}

              {activePanel === 'portfolio' && (
                <div className="space-y-4">
                  <label className="block text-sm font-semibold text-slate-600">
                    Section title
                    <input
                      className={textInputClass}
                      value={portfolioSection.title || ''}
                      onChange={(event) =>
                        updateConfig('portfolioSection.title', event.target.value)
                      }
                    />
                  </label>
                  <label className="block text-sm font-semibold text-slate-600">
                    Subtitle
                    <textarea
                      className={`${textInputClass} min-h-[120px]`}
                      value={portfolioSection.subtitle || ''}
                      onChange={(event) =>
                        updateConfig(
                          'portfolioSection.subtitle',
                          event.target.value,
                        )
                      }
                    />
                  </label>
                  <p className="rounded-2xl bg-slate-50 p-4 text-xs text-slate-500">
                    Portfolio images are managed in onboarding and the Services
                    module. Add up to 10 images to highlight on your site.
                  </p>
                </div>
              )}

              {activePanel === 'gallery' && (
                <div className="space-y-5">
                  <p className="text-sm font-semibold text-slate-600">
                    Portfolio gallery
                  </p>
                  <p className="text-xs text-slate-500">
                    Upload or remove images that appear in the public website’s
                    portfolio grid. Drag-and-drop ordering coming soon.
                  </p>
                  <div className="grid gap-4 md:grid-cols-2">
                    {portfolio.map((item, index) => (
                      <div
                        key={`${item.url}-${index}`}
                        className="group relative overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-md shadow-slate-900/10"
                      >
                        <img
                          src={item.url}
                          alt={item.alt || `Portfolio ${index + 1}`}
                          className="h-40 w-full object-cover transition duration-300 group-hover:scale-105"
                        />
                        <button
                          type="button"
                          onClick={() => {
                            setPortfolio((prev) =>
                              prev.filter((_, idx) => idx !== index),
                            )
                          }}
                          className="absolute right-3 top-3 hidden rounded-full bg-black/60 px-3 py-1 text-xs font-semibold text-white backdrop-blur group-hover:inline-flex"
                        >
                          Remove
                        </button>
                      </div>
                    ))}
                    {portfolio.length < 20 && (
                      <label className="flex h-40 cursor-pointer items-center justify-center rounded-3xl border-2 border-dashed border-slate-200 bg-slate-50 text-sm font-semibold text-slate-500 hover:border-indigo-300 hover:text-indigo-500">
                        <input
                          type="file"
                          accept="image/png,image/jpeg,image/jpg"
                          multiple
                          className="hidden"
                          onChange={(event) => {
                            const files = Array.from(event.target.files || [])
                            const limited = files.slice(0, 20 - portfolio.length)
                            limited.forEach((file) => {
                              const reader = new FileReader()
                              reader.onload = () => {
                                setPortfolio((prev) => [
                                  ...prev,
                                  { url: reader.result, alt: file.name },
                                ])
                              }
                              reader.readAsDataURL(file)
                            })
                            event.target.value = ''
                          }}
                        />
                        + Add images
                      </label>
                    )}
                  </div>
                </div>
              )}

              {activePanel === 'testimonials' && (
                <div className="space-y-4">
                  <label className="block text-sm font-semibold text-slate-600">
                    Section title
                    <input
                      className={textInputClass}
                      value={testimonialsSection.title || ''}
                      onChange={(event) =>
                        updateConfig(
                          'testimonialsSection.title',
                          event.target.value,
                        )
                      }
                    />
                  </label>
                  <label className="block text-sm font-semibold text-slate-600">
                    Subtitle
                    <textarea
                      className={`${textInputClass} min-h-[120px]`}
                      value={testimonialsSection.subtitle || ''}
                      onChange={(event) =>
                        updateConfig(
                          'testimonialsSection.subtitle',
                          event.target.value,
                        )
                      }
                    />
                  </label>
                  <div className="space-y-4">
                    {testimonials.map((testimonial, index) => (
                      <div
                        key={`testimonial-${index}`}
                        className="space-y-3 rounded-2xl border border-slate-200 bg-slate-50 p-4"
                      >
                        <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
                          Testimonial {index + 1}
                          <button
                            type="button"
                            onClick={() => removeTestimonial(index)}
                            className="text-rose-500 hover:underline"
                          >
                            Remove
                          </button>
                        </div>
                        <textarea
                          className={`${textInputClass} min-h-[100px]`}
                          placeholder="Quote"
                          value={testimonial.quote || ''}
                          onChange={(event) =>
                            updateTestimonial(index, 'quote', event.target.value)
                          }
                        />
                        <input
                          className={textInputClass}
                          placeholder="Author"
                          value={testimonial.author || ''}
                          onChange={(event) =>
                            updateTestimonial(index, 'author', event.target.value)
                          }
                        />
                        <input
                          className={textInputClass}
                          placeholder="Role"
                          value={testimonial.role || ''}
                          onChange={(event) =>
                            updateTestimonial(index, 'role', event.target.value)
                          }
                        />
                      </div>
                    ))}
                    <button
                      type="button"
                      onClick={addTestimonial}
                      className="w-full rounded-2xl border border-dashed border-slate-300 py-3 text-sm font-semibold text-slate-500 hover:border-indigo-300 hover:text-indigo-500"
                    >
                      + Add testimonial
                    </button>
                  </div>
                </div>
              )}

              {activePanel === 'contact' && (
                <div className="space-y-4">
                  <label className="block text-sm font-semibold text-slate-600">
                    Title
                    <input
                      className={textInputClass}
                      value={contactSection.title || ''}
                      onChange={(event) =>
                        updateConfig('contactSection.title', event.target.value)
                      }
                    />
                  </label>
                  <label className="block text-sm font-semibold text-slate-600">
                    Note
                    <textarea
                      className={`${textInputClass} min-h-[120px]`}
                      value={contactSection.note || ''}
                      onChange={(event) =>
                        updateConfig('contactSection.note', event.target.value)
                      }
                    />
                  </label>
                  <label className="block text-sm font-semibold text-slate-600">
                    Email
                    <input
                      className={textInputClass}
                      value={contactSection.email || ''}
                      onChange={(event) =>
                        updateConfig('contactSection.email', event.target.value)
                      }
                    />
                  </label>
                  <label className="block text-sm font-semibold text-slate-600">
                    Phone
                    <input
                      className={textInputClass}
                      value={contactSection.phone || ''}
                      onChange={(event) =>
                        updateConfig('contactSection.phone', event.target.value)
                      }
                    />
                  </label>
                  <label className="block text-sm font-semibold text-slate-600">
                    Address
                    <textarea
                      className={`${textInputClass} min-h-[80px]`}
                      value={contactSection.address || ''}
                      onChange={(event) =>
                        updateConfig('contactSection.address', event.target.value)
                      }
                    />
                  </label>
                </div>
              )}

              {activePanel === 'theme' && (
                <div className="space-y-4">
                  <label className="block text-sm font-semibold text-slate-600">
                    Primary color
                    <input
                      className={textInputClass}
                      value={theme.primary || ''}
                      onChange={(event) =>
                        updateConfig('theme.primary', event.target.value)
                      }
                    />
                  </label>
                  <label className="block text-sm font-semibold text-slate-600">
                    Accent color
                    <input
                      className={textInputClass}
                      value={theme.accent || ''}
                      onChange={(event) =>
                        updateConfig('theme.accent', event.target.value)
                      }
                    />
                  </label>
                  <label className="block text-sm font-semibold text-slate-600">
                    Background color
                    <input
                      className={textInputClass}
                      value={theme.background || ''}
                      onChange={(event) =>
                        updateConfig('theme.background', event.target.value)
                      }
                    />
                  </label>
                  <label className="block text-sm font-semibold text-slate-600">
                    Surface color
                    <input
                      className={textInputClass}
                      value={theme.surface || ''}
                      onChange={(event) =>
                        updateConfig('theme.surface', event.target.value)
                      }
                    />
                  </label>
                  <label className="block text-sm font-semibold text-slate-600">
                    SEO title
                    <input
                      className={textInputClass}
                      value={seo.headline || ''}
                      onChange={(event) =>
                        updateConfig('seo.headline', event.target.value)
                      }
                    />
                  </label>
                  <label className="block text-sm font-semibold text-slate-600">
                    SEO description
                    <textarea
                      className={`${textInputClass} min-h-[120px]`}
                      value={seo.description || ''}
                      onChange={(event) =>
                        updateConfig('seo.description', event.target.value)
                      }
                    />
                  </label>
                </div>
              )}
            </div>
          </aside>
          <form
            onSubmit={handleSave}
            className="flex-1 space-y-10 lg:border-l lg:border-slate-200 lg:pl-10"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-indigo-400">
                  Website preview
                </p>
                <h3 className="text-lg font-semibold text-slate-900">
                  See how your site looks to visitors
                </h3>
              </div>
              <div className="flex rounded-2xl border border-slate-200 bg-white p-1 shadow-sm">
                {[
                  { id: 'desktop', label: 'Desktop', icon: '🖥️' },
                  { id: 'mobile', label: 'Mobile', icon: '📱' },
                ].map((option) => (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => setPreviewMode(option.id)}
                    className={`flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition ${previewMode === option.id
                      ? 'bg-indigo-500 text-white shadow-lg shadow-indigo-500/20'
                      : 'text-slate-600 hover:bg-indigo-50 hover:text-indigo-600'
                      }`}
                  >
                    <span>{option.icon}</span>
                    {option.label}
                  </button>
                ))}
              </div>
            </div>
            <div className="overflow-hidden rounded-3xl border border-slate-200 bg-slate-100 p-4">
              <WebsitePreview
                config={config}
                services={services}
                portfolio={portfolio}
                compact={previewMode === 'mobile'}
                mode={previewMode}
              />
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}

export default WebsiteBuilderPage

