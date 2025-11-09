import { useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { fetchProfile } from '../../lib/apiClient'
import { useAuth } from '../../context/AuthContext.jsx'

const socialDefinitions = [
  { id: 'instagram', label: 'Instagram', icon: '📸' },
  { id: 'facebook', label: 'Facebook', icon: '📘' },
  { id: 'pinterest', label: 'Pinterest', icon: '📌' },
  { id: 'youtube', label: 'YouTube', icon: '▶️' },
  { id: 'tiktok', label: 'TikTok', icon: '🎵' },
  { id: 'linkedin', label: 'LinkedIn', icon: '💼' },
  { id: 'twitter', label: 'Twitter', icon: '🐦' },
  { id: 'website', label: 'Website', icon: '🌐' },
]

const ProfilePage = () => {
  const [profile, setProfile] = useState(null)
  const [status, setStatus] = useState({ loading: false, error: '' })
  const { setUser, logout } = useAuth()
  const navigate = useNavigate()
  const [menuOpen, setMenuOpen] = useState(false)
  const menuRef = useRef(null)

  const loadProfile = async () => {
    setStatus({ loading: true, error: '' })
    try {
      const response = await fetchProfile()
      setProfile(response.data)
      setUser({
        email: response.data.email,
        accountType: response.data.accountType,
        handle: response.data.handle,
        profile: response.data,
      })
      setStatus({ loading: false, error: '' })
    } catch (error) {
      setStatus({ loading: false, error: error.message || 'Failed to load profile.' })
    }
  }

  useEffect(() => {
    loadProfile()
  }, [])

  useEffect(() => {
    if (!menuOpen) return
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setMenuOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [menuOpen])

  const displayName = useMemo(() => {
    if (!profile) return ''
    if (profile.accountType === 'studio') {
      return profile.studioProfile?.studioName || profile.profession?.userName || profile.email
    }
    return (
      profile.individualProfile?.displayName ||
      profile.profession?.userName ||
      profile.email
    )
  }, [profile])

  const initials = useMemo(() => {
    if (!displayName) return 'P'
    return displayName
      .split(' ')
      .map((part) => part[0])
      .join('')
      .slice(0, 2)
      .toUpperCase()
  }, [displayName])

  const accountInfo = profile?.accountType === 'studio'
    ? profile?.studioProfile
    : profile?.individualProfile

  const socialLinks = profile?.socialLinks || {}

  if (status.loading) {
    return (
      <div className="flex h-full items-center justify-center">
        <motion.div
          animate={{ rotate: 360 }}
          className="h-10 w-10 rounded-full border-4 border-indigo-200 border-t-indigo-500"
          transition={{ duration: 0.8, repeat: Infinity, ease: 'linear' }}
        />
      </div>
    )
  }

  if (status.error) {
    return (
      <div className="rounded-3xl border border-rose-200 bg-rose-50 px-6 py-5 text-sm font-semibold text-rose-600">
        {status.error}
      </div>
    )
  }

  if (!profile) {
    return null
  }

  return (
    <div className="flex h-full flex-col gap-6">
      <header className="flex flex-col gap-4 rounded-3xl border border-slate-200 bg-white px-6 py-6 shadow-xl shadow-slate-900/10 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-4">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-indigo-500/10 text-xl font-semibold text-indigo-600">
            {initials}
          </div>
          <div>
            <h1 className="text-2xl font-semibold text-slate-900">{displayName}</h1>
            <p className="text-sm text-slate-500">{profile.handle || profile.email}</p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => navigate('/onboarding', {
              state: { email: profile.email, accountType: profile.accountType },
            })}
            className="rounded-2xl border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-600 transition hover:border-indigo-200 hover:text-indigo-600"
          >
            ✏️ Edit
          </button>
          <div className="relative" ref={menuRef}>
            <button
              type="button"
              onClick={() => setMenuOpen((value) => !value)}
              className="flex items-center gap-2 rounded-2xl border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-600 transition hover:border-indigo-200 hover:text-indigo-600"
            >
              ⋯ More
            </button>
            {menuOpen && (
              <div className="absolute right-0 mt-2 w-36 rounded-2xl border border-slate-200 bg-white p-2 text-sm font-semibold text-slate-600 shadow-lg shadow-slate-900/10">
                <button
                  type="button"
                  onClick={() => {
                    logout()
                    setMenuOpen(false)
                  }}
                  className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-left hover:bg-slate-100"
                >
                  ↪︎ Log out
                </button>
                <button
                  type="button"
                  onClick={() => {
                    window.alert('Account deletion is coming soon.')
                    setMenuOpen(false)
                  }}
                  className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-left text-rose-600 hover:bg-rose-50"
                >
                  🗑 Delete
                </button>
              </div>
            )}
          </div>
        </div>
      </header>

      <section className="space-y-6 rounded-3xl border border-slate-200 bg-white px-6 py-6 shadow-xl shadow-slate-900/10">
        <header>
          <h2 className="text-lg font-semibold text-slate-900">About your profession</h2>
          <p className="text-sm text-slate-500">Overview of your expertise and experience.</p>
        </header>
        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Account type</p>
            <p className="mt-1 text-sm font-semibold text-slate-700">
              {profile.accountType === 'studio' ? 'Studio' : 'Freelancer'}
            </p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Years of experience</p>
            <p className="mt-1 text-sm font-semibold text-slate-700">
              {profile.profession?.experience ?? 0} years
            </p>
          </div>
          <div className="md:col-span-2">
            <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
              Nature of photography
            </p>
            <p className="mt-1 text-sm font-semibold text-slate-700">
              {profile.profession?.nature || 'Not specified'}
            </p>
          </div>
        </div>
      </section>

      <section className="space-y-6 rounded-3xl border border-slate-200 bg-white px-6 py-6 shadow-xl shadow-slate-900/10">
        <header>
          <h2 className="text-lg font-semibold text-slate-900">
            {profile.accountType === 'studio' ? 'About your studio' : 'About yourself'}
          </h2>
          <p className="text-sm text-slate-500">
            Contact information and biography that appears on proposals and your website.
          </p>
        </header>
        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Phone number</p>
            <p className="mt-1 text-sm font-semibold text-slate-700">
              {accountInfo?.phone?.code || ''} {accountInfo?.phone?.number || 'Not provided'}
            </p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Email ID</p>
            <p className="mt-1 text-sm font-semibold text-slate-700">{profile.email}</p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Country</p>
            <p className="mt-1 text-sm font-semibold text-slate-700">
              {accountInfo?.location?.country || 'Not specified'}
            </p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-slate-400">City</p>
            <p className="mt-1 text-sm font-semibold text-slate-700">
              {accountInfo?.location?.city || 'Not specified'}
            </p>
          </div>
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Bio</p>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            {accountInfo?.bio || 'Add a short biography to introduce yourself to clients.'}
          </p>
        </div>
      </section>

      <section className="space-y-4 rounded-3xl border border-slate-200 bg-white px-6 py-6 shadow-xl shadow-slate-900/10">
        <header>
          <h2 className="text-lg font-semibold text-slate-900">Social handles</h2>
          <p className="text-sm text-slate-500">
            Share where clients can follow your work. Leave empty to hide them.
          </p>
        </header>
        <div className="flex flex-wrap gap-3">
          {socialDefinitions.map((network) => {
            const href = socialLinks[network.id]
            const isActive = Boolean(href)
            return (
              <a
                key={network.id}
                href={href || undefined}
                target={isActive ? '_blank' : undefined}
                rel={isActive ? 'noopener noreferrer' : undefined}
                className={`flex h-12 w-12 items-center justify-center rounded-full border text-xl transition ${
                  isActive
                    ? 'border-indigo-500 bg-indigo-50 text-indigo-600 hover:bg-indigo-100'
                    : 'border-slate-200 bg-white text-slate-300'
                }`}
                aria-disabled={!isActive}
              >
                {network.icon}
              </a>
            )
          })}
        </div>
      </section>
    </div>
  )
}

export default ProfilePage
