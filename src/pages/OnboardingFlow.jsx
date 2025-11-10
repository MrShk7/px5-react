import { useEffect, useMemo, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { motion as Motion, AnimatePresence } from 'framer-motion'
import { checkHandleAvailability, submitOnboarding } from '../lib/apiClient'
import { useAuth } from '../context/AuthContext.jsx'
import slugify from '../utils/slugify'

const inputBaseClass =
  'w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-700 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200 placeholder:font-normal placeholder:text-slate-400'

const selectBaseClass =
  'w-full appearance-none rounded-2xl border border-slate-200 bg-white px-4 py-3 text-left text-sm font-medium text-slate-700 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200'

const accountButtons = [
  {
    id: 'freelancer',
    label: 'Freelancer',
    icon: '📷',
  },
  {
    id: 'studio',
    label: 'Studio',
    icon: '🏢',
  },
]

const socialFields = [
  { id: 'facebook', label: 'Facebook' },
  { id: 'pinterest', label: 'Pinterest' },
  { id: 'youtube', label: 'YouTube' },
  { id: 'tiktok', label: 'TikTok' },
  { id: 'instagram', label: 'Instagram' },
  { id: 'linkedin', label: 'LinkedIn' },
]

const defaultPortfolioImages = []

const initialFormValues = (email = '') => ({
  email,
  userName: '',
  accountType: 'freelancer',
  nature: '',
  experience: '',
  handle: '',
  phoneCode: '+91',
  phoneNumber: '',
  country: '',
  city: '',
  bio: '',
  studioName: '',
  contactPerson: '',
  studioPhoneCode: '+91',
  studioPhoneNumber: '',
  studioCountry: '',
  studioCity: '',
  studioBio: '',
  social: socialFields.reduce(
    (acc, field) => ({
      ...acc,
      [field.id]: '',
    }),
    {},
  ),
  portfolioPhotos: defaultPortfolioImages.map((url, index) => ({
    url,
    alt: `Portfolio ${index + 1}`,
  })),
})

const OnboardingFlow = () => {
  const { state } = useLocation()
  const navigate = useNavigate()
  const { user, setUser } = useAuth()

  const initialAccountType =
    state?.accountType || user?.accountType || 'freelancer'

  const baseFormValues = useMemo(() => {
    const base = initialFormValues(state?.email || user?.email)
    return {
      ...base,
      accountType: initialAccountType,
      handle: user?.handle || base.handle,
      portfolioPhotos:
        user?.portfolio?.length
          ? user.portfolio.map((item, index) => ({
              url: item.url,
              alt: item.alt || `Portfolio ${index + 1}`,
            }))
          : base.portfolioPhotos,
    }
  }, [state?.email, user?.email, user?.portfolio, user?.handle, initialAccountType])

  const [handleStatus, setHandleStatus] = useState({
    handle: baseFormValues.handle,
    checking: false,
    available: Boolean(baseFormValues.handle),
    message: baseFormValues.handle
      ? 'Using existing handle.'
      : 'Enter a username to generate your website URL.',
  })
  const [formValues, setFormValues] = useState(baseFormValues)
  useEffect(() => {
    setFormValues(baseFormValues)
    setHandleStatus({
      handle: baseFormValues.handle,
      checking: false,
      available: Boolean(baseFormValues.handle),
      message: baseFormValues.handle
        ? 'Using existing handle.'
        : 'Enter a username to generate your website URL.',
    })
  }, [baseFormValues])
  const [accountType, setAccountType] = useState(initialAccountType)
  const [step, setStep] = useState(0)
  const [status, setStatus] = useState({
    loading: false,
    message: '',
    error: '',
  })

  const steps = useMemo(
    () => [
      {
        id: 'profession',
        label: 'Step 1',
        title: 'About Your Profession',
        description: 'Tell us who you are and the type of photography you do.',
      },
      {
        id: accountType === 'studio' ? 'studio' : 'self',
        label: 'Step 2',
        title: accountType === 'studio' ? 'About Studio' : 'About Yourself',
        description:
          'Share a bit about your journey and where you’re based.',
      },
      {
        id: 'portfolio',
        label: 'Step 3',
        title: 'Your Portfolio',
        description: 'Showcase your best work (max 10 images).',
      },
      {
        id: 'social',
        label: 'Step 4',
        title: 'Social handles',
        description: 'Share where clients can follow your work.',
      },
    ],
    [accountType],
  )

  const activeStep = steps[step]

  const updateForm = (field, value) => {
    setFormValues((prev) => ({
      ...prev,
      [field]: value,
    }))
  }

  const updateSocial = (field, value) => {
    setFormValues((prev) => ({
      ...prev,
      social: {
        ...prev.social,
        [field]: value,
      },
    }))
  }

  useEffect(() => {
    const slug = slugify(formValues.userName || '')
    if (slug !== formValues.handle) {
      updateForm('handle', slug)
    }
  }, [formValues.userName])

  useEffect(() => {
    const slug = formValues.handle || ''

    if (!slug) {
      setHandleStatus({
        handle: '',
        checking: false,
        available: false,
        message: 'Enter a username to generate your website URL.',
      })
      return
    }

    let ignore = false
    setHandleStatus({ handle: slug, checking: true, available: false, message: '' })

    const timeout = setTimeout(async () => {
      try {
        const response = await checkHandleAvailability(
          slug,
          formValues.email || state?.email || user?.email,
        )
        if (!ignore) {
          setHandleStatus({
            handle: slug,
            checking: false,
            available: response.data.available,
            message: response.data.available
              ? 'This handle is available.'
              : 'This handle is already taken. Please choose another username.',
          })
        }
      } catch (error) {
        if (!ignore) {
          setHandleStatus({
            handle: slug,
            checking: false,
            available: false,
            message: error.message || 'Unable to verify handle availability.',
          })
        }
      }
    }, 400)

    return () => {
      ignore = true
      clearTimeout(timeout)
    }
  }, [formValues.handle, formValues.email, state?.email, user?.email])

  const addPortfolioPhoto = (url) => {
    if (!url) return
    setFormValues((prev) => {
      const current = prev.portfolioPhotos ?? []
      if (current.find((item) => item.url === url)) {
        return prev
      }
      const next = [
        ...current.slice(0, 10),
        {
          url,
          alt: `Portfolio ${current.length + 1}`,
        },
      ]
      return { ...prev, portfolioPhotos: next.slice(-10) }
    })
  }

  const removePortfolioPhoto = (index) => {
    setFormValues((prev) => ({
      ...prev,
      portfolioPhotos: (prev.portfolioPhotos ?? []).filter(
        (_, idx) => idx !== index,
      ),
    }))
  }

  const goNext = () => {
    setStep((value) => Math.min(value + 1, steps.length - 1))
  }

  const goPrevious = () => {
    setStep((value) => Math.max(value - 1, 0))
  }

  const composePayload = () => ({
    email: formValues.email || state?.email || '',
    accountType,
    handle: formValues.handle,
    profession: {
      userName: formValues.userName,
      nature: formValues.nature,
      experience: formValues.experience,
    },
    profile:
      accountType === 'studio'
        ? {
            studioName: formValues.studioName,
            contactPerson: formValues.contactPerson,
            phone: {
              code: formValues.studioPhoneCode,
              number: formValues.studioPhoneNumber,
            },
            location: {
              country: formValues.studioCountry,
              city: formValues.studioCity,
            },
            bio: formValues.studioBio,
          }
        : {
            name: formValues.userName,
            phone: {
              code: formValues.phoneCode,
              number: formValues.phoneNumber,
            },
            location: {
              country: formValues.country,
              city: formValues.city,
            },
            bio: formValues.bio,
          },
    social: formValues.social,
    portfolio: (formValues.portfolioPhotos ?? []).slice(0, 10),
  })

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (step < steps.length - 1) {
      goNext()
      return
    }

    setStatus({ loading: true, message: '', error: '' })

    try {
      const payload = composePayload()
      const response = await submitOnboarding(payload)

      setUser({
        email: response.data.email,
        accountType: response.data.accountType,
        profile: response.data,
        portfolio: response.data.portfolio,
      })

      setStatus({
        loading: false,
        message: 'All set! Redirecting you to your services workspace.',
        error: '',
      })

      setTimeout(() => {
        navigate('/app/services')
      }, 900)
    } catch (error) {
      setStatus({
        loading: false,
        message: '',
        error: error.message || 'Unable to save onboarding details.',
      })
    }
  }

  const animatedContainer = {
    initial: { opacity: 0, y: 16 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -16 },
    transition: { duration: 0.4, ease: 'easeOut' },
  }

  const handleValid = Boolean(formValues.handle) && handleStatus.available
  const canProceed =
    !status.loading && (step !== 0 || (handleValid && !handleStatus.checking))

  return (
    <div className="min-h-screen bg-[#f5efe6] px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-5xl flex-col gap-8 rounded-[40px] bg-white px-6 py-10 shadow-xl shadow-slate-900/10 md:flex-row md:px-10 md:py-12">
        <aside className="md:w-60">
          <ol className="space-y-6 text-sm font-semibold text-slate-600">
            {steps.map((item, index) => {
              const isCompleted = index < step
              const isActive = index === step
              return (
                <li key={item.id} className="relative pl-8">
                  <span
                    className={`absolute left-0 top-1 flex h-5 w-5 items-center justify-center rounded-full border text-xs ${
                      isCompleted
                        ? 'border-green-500 bg-green-500 text-white'
                        : isActive
                          ? 'border-indigo-500 bg-indigo-500 text-white'
                          : 'border-slate-300 bg-white text-slate-400'
                    }`}
                  >
                    {isCompleted ? '✓' : index + 1}
                  </span>
                  <div className="space-y-1">
                    <p
                      className={`text-xs uppercase tracking-wide ${
                        isActive ? 'text-indigo-500' : 'text-slate-400'
                      }`}
                    >
                      {item.label}
                    </p>
                    <p
                      className={`text-sm ${
                        isActive
                          ? 'text-slate-900'
                          : isCompleted
                            ? 'text-slate-700'
                            : 'text-slate-500'
                      }`}
                    >
                      {item.title}
                    </p>
                  </div>
                  {index < steps.length - 1 && (
                    <span className="absolute left-2 top-7 h-10 w-px bg-slate-200" />
                  )}
                </li>
              )
            })}
          </ol>
          <button
            type="button"
            className="mt-10 text-xs font-semibold text-indigo-500 underline-offset-4 hover:underline"
            onClick={() => window.open('/app/website', '_blank')}
          >
            Preview your page
          </button>
        </aside>

        <form
          onSubmit={handleSubmit}
          className="flex-1 space-y-10 md:border-l md:border-slate-200 md:pl-10"
        >
          <Motion.header
            animate={{ opacity: 1, y: 0 }}
            className="space-y-2"
            initial={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.45 }}
          >
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-indigo-400">
              {activeStep.label}
            </p>
            <h1 className="text-2xl font-semibold text-slate-900">
              {activeStep.title}
            </h1>
            <p className="text-sm text-slate-500">{activeStep.description}</p>
          </Motion.header>

          <AnimatePresence mode="wait">
            {activeStep.id === 'profession' && (
              <Motion.div key="profession" {...animatedContainer} className="space-y-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-600">
                    User Name
                  </label>
                  <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-sm focus-within:border-indigo-500 focus-within:ring-2 focus-within:ring-indigo-200">
                    <span className="text-lg text-indigo-500">👤</span>
                    <input
                      type="text"
                      value={formValues.userName}
                      onChange={(event) => {
                        const value = event.target.value
                        updateForm('userName', value)
                        const slug = slugify(value)
                        updateForm('handle', slug)
                      }}
                      className="w-full border-none bg-transparent text-sm font-medium text-slate-700 outline-none placeholder:text-slate-400"
                    />
                  </div>
                  <div className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-xs font-semibold text-slate-500">
                    <div className="flex items-center justify-between gap-3">
                      <span className="uppercase tracking-[0.3em] text-slate-400">Website URL</span>
                      <span className="text-slate-700">pixlfy.com/u/{formValues.handle || 'username'}</span>
                    </div>
                    <p
                      className={`mt-2 text-[0.7rem] font-semibold ${
                        handleStatus.checking
                          ? 'text-slate-500'
                          : handleStatus.available
                            ? 'text-emerald-500'
                            : 'text-rose-500'
                      }`}
                    >
                      {handleStatus.checking
                        ? 'Checking availability…'
                        : handleStatus.message}
                    </p>
                  </div>
                </div>

                <div className="space-y-3">
                  <span className="text-sm font-medium text-slate-600">
                    Account Type
                  </span>
                  <div className="grid grid-cols-2 gap-3">
                    {accountButtons.map((option) => {
                      const active = option.id === accountType
                      return (
                        <Motion.button
                          key={option.id}
                          type="button"
                          onClick={() => {
                            setAccountType(option.id)
                            updateForm('accountType', option.id)
                          }}
                          whileHover={{ scale: 1.01 }}
                          whileTap={{ scale: 0.99 }}
                          className={`rounded-2xl border px-4 py-4 text-left text-sm font-semibold transition ${
                            active
                              ? 'border-indigo-500 bg-indigo-50 text-indigo-600 shadow-sm'
                              : 'border-slate-200 bg-white text-slate-600 hover:border-indigo-200'
                          }`}
                        >
                          <span className="flex items-center gap-3">
                            <span className="text-lg">{option.icon}</span>
                            {option.label}
                          </span>
                        </Motion.button>
                      )
                    })}
                  </div>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-600">
                      Nature of photography
                    </label>
                    <select
                      className={selectBaseClass}
                      value={formValues.nature}
                      onChange={(event) => updateForm('nature', event.target.value)}
                    >
                      <option value="" disabled>
                        Select
                      </option>
                      <option value="wedding">Wedding</option>
                      <option value="portrait">Portrait</option>
                      <option value="fashion">Fashion</option>
                      <option value="travel">Travel</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-600">
                      Years of Experience
                    </label>
                    <input
                      type="number"
                      placeholder="Ex: 4"
                      min="0"
                      value={formValues.experience}
                      onChange={(event) => updateForm('experience', event.target.value)}
                      className={inputBaseClass}
                    />
                  </div>
                </div>
              </Motion.div>
            )}

            {activeStep.id === 'self' && (
              <Motion.div key="self" {...animatedContainer} className="space-y-5">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-600">Name</label>
                  <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-sm focus-within:border-indigo-500 focus-within:ring-2 focus-within:ring-indigo-200">
                    <span className="text-lg text-indigo-500">👤</span>
                    <input
                      type="text"
                      value={formValues.userName}
                      onChange={(event) => updateForm('userName', event.target.value)}
                      className="w-full border-none bg-transparent text-sm font-medium text-slate-700 outline-none"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-600">
                    Phone No.
                  </label>
                  <div className="flex gap-3">
                    <select
                      className="w-24 rounded-2xl border border-slate-200 bg-white px-3 py-3 text-sm font-medium text-slate-600 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200"
                      value={formValues.phoneCode}
                      onChange={(event) => updateForm('phoneCode', event.target.value)}
                    >
                      <option value="+91">+91</option>
                      <option value="+1">+1</option>
                      <option value="+44">+44</option>
                    </select>
                    <input
                      type="tel"
                      value={formValues.phoneNumber}
                      onChange={(event) => updateForm('phoneNumber', event.target.value)}
                      className={`${inputBaseClass} flex-1`}
                    />
                  </div>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-600">
                      Country
                    </label>
                    <select
                      className={selectBaseClass}
                      value={formValues.country}
                      onChange={(event) => updateForm('country', event.target.value)}
                    >
                      <option value="" disabled>
                        Select
                      </option>
                      <option value="india">India</option>
                      <option value="usa">United States</option>
                      <option value="uk">United Kingdom</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-600">
                      City
                    </label>
                    <select
                      className={selectBaseClass}
                      value={formValues.city}
                      onChange={(event) => updateForm('city', event.target.value)}
                    >
                      <option value="" disabled>
                        Select
                      </option>
                      <option value="mumbai">Mumbai</option>
                      <option value="delhi">Delhi</option>
                      <option value="bangalore">Bangalore</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-600">Bio</label>
                  <textarea
                    rows={4}
                    placeholder="Enter your details"
                    value={formValues.bio}
                    onChange={(event) => updateForm('bio', event.target.value)}
                    className={`${inputBaseClass} resize-none`}
                  />
                </div>
              </Motion.div>
            )}

            {activeStep.id === 'studio' && (
              <Motion.div key="studio" {...animatedContainer} className="space-y-5">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-600">
                    Studio Name
                  </label>
                  <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-sm focus-within:border-indigo-500 focus-within:ring-2 focus-within:ring-indigo-200">
                    <span className="text-lg text-indigo-500">🏢</span>
                    <input
                      type="text"
                      value={formValues.studioName}
                      onChange={(event) => updateForm('studioName', event.target.value)}
                      className="w-full border-none bg-transparent text-sm font-medium text-slate-700 outline-none"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-600">
                    Contact Person Name
                  </label>
                  <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-sm focus-within:border-indigo-500 focus-within:ring-2 focus-within:ring-indigo-200">
                    <span className="text-lg text-indigo-500">👤</span>
                    <input
                      type="text"
                      value={formValues.contactPerson}
                      onChange={(event) => updateForm('contactPerson', event.target.value)}
                      className="w-full border-none bg-transparent text-sm font-medium text-slate-700 outline-none"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-600">
                    Phone No.
                  </label>
                  <div className="flex gap-3">
                    <select
                      className="w-24 rounded-2xl border border-slate-200 bg-white px-3 py-3 text-sm font-medium text-slate-600 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200"
                      value={formValues.studioPhoneCode}
                      onChange={(event) =>
                        updateForm('studioPhoneCode', event.target.value)
                      }
                    >
                      <option value="+91">+91</option>
                      <option value="+1">+1</option>
                      <option value="+44">+44</option>
                    </select>
                    <input
                      type="tel"
                      value={formValues.studioPhoneNumber}
                      onChange={(event) =>
                        updateForm('studioPhoneNumber', event.target.value)
                      }
                      className={`${inputBaseClass} flex-1`}
                    />
                  </div>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-600">
                      Country
                    </label>
                    <select
                      className={selectBaseClass}
                      value={formValues.studioCountry}
                      onChange={(event) =>
                        updateForm('studioCountry', event.target.value)
                      }
                    >
                      <option value="" disabled>
                        Select
                      </option>
                      <option value="india">India</option>
                      <option value="usa">United States</option>
                      <option value="uk">United Kingdom</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-600">
                      City
                    </label>
                    <select
                      className={selectBaseClass}
                      value={formValues.studioCity}
                      onChange={(event) => updateForm('studioCity', event.target.value)}
                    >
                      <option value="" disabled>
                        Select
                      </option>
                      <option value="mumbai">Mumbai</option>
                      <option value="delhi">Delhi</option>
                      <option value="bangalore">Bangalore</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-600">Bio</label>
                  <textarea
                    rows={4}
                    placeholder="Enter your bio"
                    value={formValues.studioBio}
                    onChange={(event) => updateForm('studioBio', event.target.value)}
                    className={`${inputBaseClass} resize-none`}
                  />
                </div>
              </Motion.div>
            )}

            {activeStep.id === 'portfolio' && (
              <Motion.div key="portfolio" {...animatedContainer} className="space-y-6">
                <label className="block rounded-3xl border-2 border-dashed border-slate-200 bg-white px-6 py-12 text-center cursor-pointer">
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-indigo-50 text-2xl text-indigo-500">
                    ⬆️
                  </div>
                  <h3 className="mt-4 text-lg font-semibold text-slate-900">
                    Upload Photo
                  </h3>
                  <p className="text-sm text-slate-500">
                    Size: 2 MB &nbsp;•&nbsp; Type: JPG, PNG & JPEG
                  </p>
                  <input
                    type="file"
                    accept="image/png,image/jpeg,image/jpg"
                    multiple
                    className="hidden"
                    onChange={(event) => {
                      const files = Array.from(event.target.files || []).slice(0, 10)
                      files.forEach((file) => {
                        const reader = new FileReader()
                        reader.onload = () => {
                          addPortfolioPhoto(reader.result)
                        }
                        reader.readAsDataURL(file)
                      })
                      event.target.value = ''
                    }}
                  />
                  <span className="mt-6 inline-block rounded-full bg-indigo-500 px-5 py-2 text-sm font-semibold text-white shadow-lg shadow-indigo-500/20 transition hover:bg-indigo-400">
                    Browse files
                  </span>
                </label>

                <div className="grid gap-4 md:grid-cols-3">
                  {(formValues.portfolioPhotos ?? []).slice(0, 10).map((photo, index) => (
                    <div
                      key={photo.url || index}
                      className="group relative overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-md shadow-slate-900/10"
                    >
                      <img
                        src={photo.url}
                        alt={photo.alt || `Portfolio ${index + 1}`}
                        className="h-40 w-full object-cover transition duration-300 group-hover:scale-105"
                      />
                      <button
                        type="button"
                        onClick={() => removePortfolioPhoto(index)}
                        className="absolute right-3 top-3 hidden rounded-full bg-black/60 px-2 py-1 text-xs font-semibold text-white backdrop-blur group-hover:inline-flex"
                      >
                        Remove
                      </button>
                    </div>
                  ))}
                  {formValues.portfolioPhotos?.length < 10 && (
                    <button
                      type="button"
                      className="flex h-40 items-center justify-center rounded-3xl border-2 border-dashed border-slate-200 bg-white text-sm font-semibold text-slate-500 hover:border-indigo-300 hover:text-indigo-500"
                      onClick={() => {
                        const url = window.prompt('Paste an image URL')
                        if (url) {
                          addPortfolioPhoto(url)
                        }
                      }}
                    >
                      + Add photo
                    </button>
                  )}
                </div>
              </Motion.div>
            )}

            {activeStep.id === 'social' && (
              <Motion.div key="social" {...animatedContainer} className="space-y-5">
                {socialFields.map((platform) => (
                  <div className="space-y-2" key={platform.id}>
                    <label className="text-sm font-medium text-slate-600">
                      {platform.label}
                    </label>
                    <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-sm focus-within:border-indigo-500 focus-within:ring-2 focus-within:ring-indigo-200">
                      <span className="text-lg text-indigo-500">🔗</span>
                      <input
                        type="url"
                        value={formValues.social[platform.id]}
                        onChange={(event) =>
                          updateSocial(platform.id, event.target.value)
                        }
                        className="w-full border-none bg-transparent text-sm font-medium text-slate-700 outline-none"
                      />
                    </div>
                  </div>
                ))}
              </Motion.div>
            )}
          </AnimatePresence>

          <footer className="flex items-center justify-between">
            <Motion.button
              type="button"
              onClick={goPrevious}
              disabled={step === 0}
              className={`flex items-center gap-2 rounded-2xl border px-5 py-3 text-sm font-semibold transition ${
                step === 0
                  ? 'cursor-not-allowed border-slate-200 text-slate-300'
                  : 'border-slate-200 text-slate-600 hover:border-indigo-200 hover:text-indigo-500'
              }`}
              whileHover={{ scale: step === 0 ? 1 : 1.01 }}
              whileTap={{ scale: step === 0 ? 1 : 0.98 }}
            >
              <span>←</span>
              Back
            </Motion.button>

            <Motion.button
              type="submit"
              className="flex items-center gap-2 rounded-2xl bg-indigo-500 px-8 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-300/40 transition hover:bg-indigo-400 disabled:cursor-not-allowed disabled:bg-indigo-300"
              disabled={!canProceed}
              whileHover={{ scale: status.loading ? 1 : 1.01 }}
              whileTap={{ scale: status.loading ? 1 : 0.99 }}
            >
              {status.loading && (
                <Motion.span
                  animate={{ rotate: 360 }}
                  className="h-4 w-4 rounded-full border-2 border-white border-t-transparent"
                  transition={{ duration: 0.8, repeat: Infinity, ease: 'linear' }}
                />
              )}
              {step === steps.length - 1 ? 'Finish' : 'Next'}
            </Motion.button>
          </footer>
        </form>
      </div>
    </div>
  )
}

export default OnboardingFlow

