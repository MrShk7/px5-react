import { useMemo, useRef, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import AuthLayout from '../components/AuthLayout'
import { authSlides } from '../data/authSlides'
import { requestOtp, verifyOtp as verifyOtpRequest } from '../lib/apiClient'
import { useAuth } from '../context/AuthContext.jsx'

const otpDigits = Array.from({ length: 6 })

const VerifyEmail = () => {
  const { state } = useLocation()
  const navigate = useNavigate()
  const { setUser } = useAuth()
  const [status, setStatus] = useState({
    loading: false,
    error: '',
    success: '',
    resendMessage: '',
  })

  const [ digits, setDigits ] = useState(
    otpDigits.map((_, index) => state?.otp?.[index] || '')
  )
  const inputRefs = useRef([])

  const maskedEmail = useMemo(() => {
    if (!state?.email) {
      return 'your email address'
    }
    const [local, domain] = state.email.split('@')
    if (!domain) {
      return state.email
    }
    const maskedLocal =
      local.length <= 3
        ? `${local[0]}***`
        : `${local.slice(0, 2)}********${local.slice(-1)}`
    return `${maskedLocal}@${domain}`
  }, [state?.email])

  const handleChange = (index, event) => {
    const value = event.target.value.replace(/\D/g, '')
    if (!value) {
      updateDigit(index, '')
      return
    }

    updateDigit(index, value[value.length - 1])

    if (index < otpDigits.length - 1) {
      inputRefs.current[index + 1]?.focus()
    }
  }

  const handleKeyDown = (index, event) => {
    if (event.key === 'Backspace' && !digits[index] && index > 0) {
      inputRefs.current[index - 1]?.focus()
    }
  }

  const updateDigit = (index, value) => {
    setDigits((prev) => {
      const next = [...prev]
      next[index] = value
      return next
    })
  }

  const handleSubmit = async (event) => {
    event.preventDefault()

    if (!state?.email) {
      navigate('/login')
      return
    }

    const otp = digits.join('')

    if (otp.length !== otpDigits.length) {
      setStatus((prev) => ({
        ...prev,
        error: 'Please enter the full 6-digit OTP.',
      }))
      return
    }

    setStatus({ loading: true, error: '', success: '', resendMessage: '' })
    try {
      const response = await verifyOtpRequest(state.email, otp)
      const resolvedAccountType =
        state?.accountType || response.user?.accountType || 'freelancer'

      setUser({
        email: response.user?.email || state.email,
        accountType: resolvedAccountType,
        profile: response.user,
        handle: response.user?.handle,
      })

      const shouldOnboard = state?.mode === 'create'

      setStatus({
        loading: false,
        error: '',
        success: shouldOnboard
          ? 'OTP verified! Let’s set up your profile.'
          : 'Welcome back! Redirecting to your services.',
        resendMessage: '',
      })

      setTimeout(() => {
        if (shouldOnboard) {
          navigate('/onboarding', {
            state: { email: state.email, accountType: resolvedAccountType },
          })
        } else {
          navigate('/app/services')
        }
      }, 900)
    } catch (error) {
      setStatus({
        loading: false,
        error: error.message || 'Unable to verify OTP. Please try again.',
        success: '',
        resendMessage: '',
      })
    }
  }

  const handleResend = async () => {
    if (!state?.email) {
      navigate('/login')
      return
    }

    setStatus((prev) => ({
      ...prev,
      resendMessage: '',
      error: '',
      loading: true,
    }))

    try {
      const response = await requestOtp(state.email)
      setDigits(otpDigits.map((_, index) => response.otp[index] || ''))
      setStatus({
        loading: false,
        error: '',
        success: '',
        resendMessage: 'We sent a fresh OTP to your inbox.',
      })
      inputRefs.current[0]?.focus()
    } catch (error) {
      setStatus({
        loading: false,
        error: error.message || 'Could not resend OTP. Please try later.',
        success: '',
        resendMessage: '',
      })
    }
  }

  return (
    <AuthLayout slide={1} slides={authSlides}>
      <div className="space-y-8">
        <motion.div
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-2 text-sm text-slate-500"
          initial={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.4 }}
        >
          <span className="text-lg text-indigo-500">←</span>
          <Link className="font-medium text-slate-500 hover:text-slate-700" to="/login">
            Back to Email
          </Link>
        </motion.div>

        <motion.div
          animate={{ opacity: 1, y: 0 }}
          className="space-y-3"
          initial={{ opacity: 0, y: 20 }}
          transition={{ duration: 0.4, delay: 0.1 }}
        >
          <h1 className="text-2xl font-semibold text-slate-900">
            Confirm Your Mail
          </h1>
          <p className="text-sm text-slate-500">
            Please enter the OTP sent to your email ID: {maskedEmail}
          </p>
        </motion.div>

        <motion.form
          animate={{ opacity: 1, y: 0 }}
          className="space-y-8"
          initial={{ opacity: 0, y: 24 }}
          onSubmit={handleSubmit}
          transition={{ duration: 0.45, delay: 0.15 }}
        >
          <div className="grid grid-cols-6 gap-3">
            {otpDigits.map((_, index) => (
              <motion.input
                key={index}
                ref={(element) => {
                  inputRefs.current[index] = element
                }}
                type="text"
                inputMode="numeric"
                maxLength="1"
                value={digits[index]}
                onChange={(event) => handleChange(index, event)}
                onKeyDown={(event) => handleKeyDown(index, event)}
                className="h-14 rounded-2xl border border-slate-200 bg-white text-center text-lg font-semibold text-slate-700 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200"
                whileFocus={{ scale: 1.05 }}
              />
            ))}
          </div>

          <div className="space-y-4">
            <motion.button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-2xl bg-indigo-500 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-300/40 transition hover:bg-indigo-400 disabled:cursor-not-allowed disabled:bg-indigo-300"
              disabled={status.loading}
              whileHover={{ scale: status.loading ? 1 : 1.01 }}
              whileTap={{ scale: status.loading ? 1 : 0.99 }}
            >
              {status.loading && (
                <motion.span
                  animate={{ rotate: 360 }}
                  className="h-4 w-4 rounded-full border-2 border-white border-t-transparent"
                  transition={{ duration: 0.8, repeat: Infinity, ease: 'linear' }}
                />
              )}
              Verify
            </motion.button>
            <p className="text-center text-xs text-slate-500">
              Didn’t receive the OTP?{' '}
              <button
                type="button"
                className="font-semibold text-indigo-500 hover:text-indigo-400"
                onClick={handleResend}
              >
                Resend OTP
              </button>
            </p>
          </div>
        </motion.form>

        <AnimatePresence>
          {(status.error || status.success || status.resendMessage) && (
            <motion.div
              animate={{ opacity: 1, y: 0 }}
              className="space-y-2"
              exit={{ opacity: 0, y: -10 }}
              initial={{ opacity: 0, y: 10 }}
            >
              {status.error && (
                <div className="rounded-xl bg-red-100 px-3 py-2 text-sm font-medium text-red-600">
                  {status.error}
                </div>
              )}
              {status.success && (
                <div className="rounded-xl bg-emerald-100 px-3 py-2 text-sm font-medium text-emerald-700">
                  {status.success}
                </div>
              )}
              {status.resendMessage && (
                <div className="rounded-xl bg-indigo-100 px-3 py-2 text-sm font-medium text-indigo-700">
                  {status.resendMessage}
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </AuthLayout>
  )
}

export default VerifyEmail

