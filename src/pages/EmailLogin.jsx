import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion as Motion } from 'framer-motion'
import { GoogleLogin } from '@react-oauth/google'
import AuthLayout from '../components/AuthLayout'
import { authSlides } from '../data/authSlides'
import { requestOtp, socialLogin } from '../lib/apiClient'
import { useAuth } from '../context/AuthContext.jsx'

const hasGoogleClient = Boolean(import.meta.env.VITE_GOOGLE_CLIENT_ID)

const EmailLogin = () => {
  const [email, setEmail] = useState('')
  const [mode, setMode] = useState('login')
  const [status, setStatus] = useState({
    loading: false,
    error: '',
    otp: '',
  })
  const [socialStatus, setSocialStatus] = useState({
    loading: false,
    error: '',
  })
  const navigate = useNavigate()
  const { setUser } = useAuth()

  const handleSubmit = async (event) => {
    event.preventDefault()
    setStatus({ loading: true, error: '', otp: '' })

    try {
      const response = await requestOtp(email)
      setStatus({ loading: false, error: '', otp: response.otp })

      navigate('/verify-email', {
        state: {
          email,
          otp: response.otp,
          expiresAt: response.expiresAt,
          mode,
          accountType: response.user?.accountType,
        },
      })
    } catch (error) {
      setStatus({
        loading: false,
        error: error.message || 'Failed to send OTP. Please try again.',
        otp: '',
      })
    }
  }

  const heading = useMemo(() => {
    if (mode === 'create') {
      return 'Create Your PixLFY Account'
    }
    return 'Welcome back to PixLFY'
  }, [mode])

  const subtitle =
    mode === 'create'
      ? 'Enter your email and choose your account type to get started.'
      : 'Enter your email to sign in and manage your studio.'

  return (
    <AuthLayout slide={0} slides={authSlides}>
      <div className="space-y-10">
        <Motion.header
          animate={{ opacity: 1, y: 0 }}
          className="space-y-2"
          initial={{ opacity: 0, y: 20 }}
          transition={{ duration: 0.4 }}
        >
          <h1 className="text-2xl font-semibold text-slate-900">{heading}</h1>
          <p className="text-sm text-slate-500">{subtitle}</p>
        </Motion.header>

        <Motion.form
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
          initial={{ opacity: 0, y: 16 }}
          onSubmit={handleSubmit}
          transition={{ delay: 0.1, duration: 0.5 }}
        >
          <div className="grid gap-3 sm:grid-cols-2">
            {[
              { id: 'login', label: 'Login' },
              { id: 'create', label: 'Create Account' },
            ].map((option) => {
              const isActive = mode === option.id
              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => setMode(option.id)}
                  className={`w-full rounded-2xl border px-5 py-3 text-sm font-semibold transition ${
                    isActive
                      ? 'border-indigo-500 bg-indigo-50 text-indigo-600 shadow-sm'
                      : 'border-slate-200 bg-white text-slate-600 hover:border-indigo-200'
                  }`}
                >
                  {option.label}
                </button>
              )
            })}
          </div>

          <div className="space-y-2">
            <label
              className="text-sm font-medium text-slate-600"
              htmlFor="email"
            >
              Email ID
            </label>
            <Motion.div
              animate={{ boxShadow: status.loading ? '0px 0px 0px rgba(0,0,0,0)' : undefined }}
              className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-sm focus-within:border-indigo-500 focus-within:ring-2 focus-within:ring-indigo-200"
              initial={{ boxShadow: 'none' }}
            >
              <span className="text-lg text-indigo-500">✉️</span>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="you@example.com"
                className="w-full border-none bg-transparent text-sm font-medium text-slate-800 outline-none placeholder:text-slate-400"
                required
              />
            </Motion.div>
          </div>

          <Motion.button
            whileHover={{ scale: status.loading ? 1 : 1.01 }}
            whileTap={{ scale: status.loading ? 1 : 0.99 }}
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded-2xl bg-indigo-500 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-300/40 transition hover:bg-indigo-400 disabled:cursor-not-allowed disabled:bg-indigo-300"
            disabled={status.loading}
          >
            {status.loading && (
              <Motion.span
                animate={{ rotate: 360 }}
                className="h-4 w-4 rounded-full border-2 border-white border-t-transparent"
                transition={{ duration: 0.8, repeat: Infinity, ease: 'linear' }}
              />
            )}
            Send OTP
          </Motion.button>

          {status.error && (
            <Motion.p
              animate={{ opacity: 1, y: 0 }}
              className="rounded-xl bg-red-100 px-3 py-2 text-sm font-medium text-red-600"
              initial={{ opacity: 0, y: -8 }}
            >
              {status.error}
            </Motion.p>
          )}
        </Motion.form>

        {hasGoogleClient ? (
          <div className="space-y-4">
            <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.3em] text-slate-400">
              <span className="hidden h-px flex-1 bg-slate-200 sm:block" />
              <span>Or continue with</span>
              <span className="hidden h-px flex-1 bg-slate-200 sm:block" />
            </div>

            <div
              className={`flex justify-center ${
                socialStatus.loading ? 'pointer-events-none opacity-60' : ''
              }`}
            >
              <GoogleLogin
                onSuccess={async (credentialResponse) => {
                  if (!credentialResponse?.credential) {
                    setSocialStatus({ loading: false, error: 'Missing Google credential. Please try again.' })
                    return
                  }
                  setSocialStatus({ loading: true, error: '' })
                  try {
                    const response = await socialLogin(credentialResponse.credential)
                    setUser(response.user)

                    const hasProfile = Boolean(
                      response.user?.profession?.userName ||
                        response.user?.individualProfile?.displayName ||
                        response.user?.studioProfile?.studioName,
                    )

                    if (hasProfile) {
                      navigate('/app/services', { replace: true })
                    } else {
                      navigate('/onboarding', {
                        replace: true,
                        state: {
                          email: response.user?.email,
                          accountType: response.user?.accountType,
                        },
                      })
                    }
                  } catch (error) {
                    setSocialStatus({
                      loading: false,
                      error: error.message || 'Unable to sign in with Google. Please try again.',
                    })
                  }
                }}
                onError={() =>
                  setSocialStatus({
                    loading: false,
                    error: 'Google sign-in was cancelled or failed. Please try again.',
                  })
                }
              />
            </div>

            {socialStatus.loading && (
              <p className="text-center text-xs text-slate-500">Signing you in with Google…</p>
            )}

            {socialStatus.error && (
              <Motion.p
                animate={{ opacity: 1, y: 0 }}
                className="rounded-xl bg-red-100 px-3 py-2 text-sm font-medium text-red-600"
                initial={{ opacity: 0, y: -8 }}
              >
                {socialStatus.error}
              </Motion.p>
            )}
          </div>
        ) : null}
      </div>
    </AuthLayout>
  )
}

export default EmailLogin

