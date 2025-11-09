import { Link } from 'react-router-dom'
import { useState } from 'react'

const features = [
  {
    title: 'Manage Service',
    description:
      'Showcase curated photography packages, set pricing, and highlight what makes every shoot unique.',
  },
  {
    title: 'Manage Booking',
    description:
      'Accept inquiries, schedule sessions, and keep your pipeline organised without leaving Pixlfy.',
  },
  {
    title: 'Manage Portfolio',
    description:
      'Publish galleries that reflect your brand aesthetic and update them in seconds as new work drops.',
  },
]

const reasons = [
  {
    title: 'No-Code Portfolio Website Builder',
    description:
      'Launch a polished photography site in minutes—no developers, no plugins, just pure creativity.',
  },
  {
    title: 'Sell Photography Services Easily',
    description:
      'Package sessions, add upsells, and accept bookings with a streamlined client experience.',
  },
  {
    title: 'Personalized Photographer URL',
    description:
      'Secure a branded link that clients remember and share with confidence everywhere online.',
  },
  {
    title: 'Manage your booking',
    description:
      'Keep track of upcoming shoots, timelines, and client details in one intuitive dashboard.',
  },
]

const steps = [
  {
    label: 'STEP 1',
    title: 'Sign Up & Create your Profile',
    description:
      'Introduce your photography style, upload a headline image, and set the tone for your brand.',
  },
  {
    label: 'STEP 2',
    title: 'Choose a Template, Upload Your Work & Add services',
    description:
      'Select a layout crafted for photographers, import galleries, and configure your offerings.',
  },
  {
    label: 'STEP 3',
    title: 'Share Your Site, Start getting Clients, & Manage Booking',
    description:
      'Publish instantly, share your new website, and start filling your calendar with dream clients.',
  },
]

const faqItems = [
  {
    question: 'How do I create an account on Pixlfy?',
    answer:
      'Click “Get Started Free”, verify your email, and follow the onboarding prompts. Your dashboard is ready in under two minutes.',
  },
  {
    question: 'What is the Pixlfy?',
    answer:
      'Pixlfy is an all-in-one platform designed for photographers. Build a portfolio website, sell services, manage bookings, and nurture client relationships—all without touching code.',
  },
  {
    question: 'Is there a tutorial or help guide to get started?',
    answer:
      'Yes! Our onboarding flow walks you through the essential steps and the Help Center features deep dives on every module.',
  },
  {
    question: 'Are there any service fees or commissions?',
    answer:
      'Pixlfy charges zero commissions on your bookings. Choose the plan that matches your business goals and keep your earnings.',
  },
]

const MarketingHome = () => {
  const [mobileNavOpen, setMobileNavOpen] = useState(false)

  return (
    <div className="min-h-screen bg-[#f5efe6] text-slate-900">
      <header className="mx-auto max-w-6xl px-5 pb-16 pt-6 sm:px-6 lg:px-8">
        <nav className="flex items-center justify-between gap-4 text-sm font-semibold text-slate-600">
          <div className="flex items-center gap-3 text-lg font-semibold tracking-wide text-slate-900">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-500/10 text-lg text-indigo-600">
              📸
            </span>
            PIXLFY
          </div>
          <button
            type="button"
            className="flex items-center gap-2 rounded-full border border-slate-300 px-4 py-2 text-xs font-semibold text-slate-600 transition hover:border-indigo-300 hover:text-indigo-600 md:hidden"
            onClick={() => setMobileNavOpen((value) => !value)}
          >
            Menu
            <span className="text-base">▾</span>
          </button>
          <div className="hidden items-center gap-8 md:flex">
            <a href="#home" className="transition hover:text-indigo-600">
              Home
            </a>
            <a href="#features" className="transition hover:text-indigo-600">
              Feature
            </a>
            <a href="#why" className="transition hover:text-indigo-600">
              Why
            </a>
            <a href="#portfolio" className="transition hover:text-indigo-600">
              Portfolio
            </a>
          </div>
          <div className="hidden items-center gap-3 md:flex">
            <Link
              to="/login"
              className="rounded-full border border-slate-300 px-4 py-2 text-xs font-semibold text-slate-600 transition hover:border-indigo-300 hover:text-indigo-600"
            >
              Log in
            </Link>
            <Link
              to="/login"
              className="rounded-full bg-indigo-600 px-4 py-2 text-xs font-semibold text-white shadow-lg shadow-indigo-600/30 transition hover:bg-indigo-500"
            >
              Get Started Free
            </Link>
          </div>
        </nav>

        {mobileNavOpen && (
          <div className="mt-4 space-y-3 rounded-3xl border border-slate-200 bg-white p-5 text-sm font-semibold text-slate-600 shadow-xl shadow-slate-900/10 md:hidden">
            {[
              { label: 'Home', href: '#home' },
              { label: 'Feature', href: '#features' },
              { label: 'Why', href: '#why' },
              { label: 'Portfolio', href: '#portfolio' },
            ].map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileNavOpen(false)}
                className="block rounded-2xl px-4 py-2 transition hover:bg-indigo-50 hover:text-indigo-600"
              >
                {link.label}
              </a>
            ))}
            <div className="flex flex-col gap-3 pt-2">
              <Link
                to="/login"
                onClick={() => setMobileNavOpen(false)}
                className="rounded-full border border-slate-300 px-4 py-2 text-xs font-semibold text-slate-600 transition hover:border-indigo-300 hover:text-indigo-600"
              >
                Log in
              </Link>
              <Link
                to="/login"
                onClick={() => setMobileNavOpen(false)}
                className="rounded-full bg-indigo-600 px-4 py-2 text-xs font-semibold text-white shadow-lg shadow-indigo-600/30 transition hover:bg-indigo-500"
              >
                Get Started Free
              </Link>
            </div>
          </div>
        )}

        <div id="home" className="mt-16 grid gap-12 text-center lg:grid-cols-[1.05fr,0.95fr] lg:text-left">
          <div className="space-y-6">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-indigo-400">
              Welcome to Pixlfy
            </p>
            <h1 className="text-4xl font-semibold leading-tight text-slate-900 sm:text-[44px]">
              Create Your Photography Portfolio and Start Selling in Minutes
            </h1>
            <p className="text-base leading-relaxed text-slate-600">
              A powerful platform for photographers to showcase, sell, and grow—all in one place. Design a portfolio website, promote services, and manage bookings with ease.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4 lg:justify-start">
              <Link
                to="/login"
                className="rounded-full bg-indigo-600 px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-600/30 transition hover:bg-indigo-500"
              >
                Get Started Free
              </Link>
              <a
                href="#why"
                className="text-sm font-semibold text-indigo-600 transition hover:text-indigo-500"
              >
                Why Pixlfy?
              </a>
            </div>
          </div>

          <div className="relative">
            <div className="absolute inset-0 -skew-y-3 rounded-[40px] bg-gradient-to-b from-indigo-100 via-white to-indigo-50 shadow-xl shadow-indigo-200/30" />
            <div className="relative grid gap-4 rounded-[36px] bg-white p-5 shadow-2xl shadow-indigo-500/10 sm:p-6">
              <img
                src="https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=800&q=80"
                alt="Designer board"
                className="h-56 w-full rounded-3xl object-cover sm:h-64"
              />
              <div className="grid gap-3 sm:grid-cols-2">
                <img
                  src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=600&q=80"
                  alt="Portfolio tile"
                  className="h-36 w-full rounded-3xl object-cover sm:h-40"
                />
                <img
                  src="https://images.unsplash.com/photo-1524502397800-2eeaad7c3fe5?auto=format&fit=crop&w=600&q=80"
                  alt="Client gallery"
                  className="h-36 w-full rounded-3xl object-cover sm:h-40"
                />
              </div>
            </div>
          </div>
        </div>
      </header>

      <section id="features" className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <div className="mb-10 text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-indigo-400">
              Customize your website according your needs
            </p>
            <p className="mt-3 text-sm text-slate-500">
              Curate pages, galleries, booking flows, and client experiences to match your photography brand.
            </p>
          </div>
          <div className="grid gap-6 sm:grid-cols-3">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="rounded-3xl border border-slate-200 bg-white px-5 py-6 text-left shadow-lg shadow-slate-900/10"
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-500/10 text-lg text-indigo-600">
                  ✦
                </div>
                <h3 className="text-lg font-semibold text-slate-900">
                  {feature.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-500">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="why" className="bg-slate-900 py-20 text-white sm:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <header className="mb-12 text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-indigo-200">
              Why Choose Us
            </p>
            <h2 className="mt-3 text-3xl font-semibold">
              A powerful platform for photographers to showcase.
            </h2>
          </header>
          <div className="grid gap-8 lg:grid-cols-[0.8fr,1fr]">
            <div className="flex items-center justify-center">
              <img
                src="https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=600&q=80"
                alt="Photographer"
                className="max-h-[420px] w-full rounded-[32px] object-cover shadow-2xl shadow-white/10"
              />
            </div>
            <div className="grid gap-6 sm:grid-cols-2">
              {reasons.map((reason) => (
                <div
                  key={reason.title}
                  className="rounded-3xl border border-white/10 bg-white/5 px-5 py-6 shadow-lg shadow-black/20"
                >
                  <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-2xl bg-indigo-500/10 text-indigo-200">
                    ✹
                  </div>
                  <h3 className="text-lg font-semibold leading-tight">
                    {reason.title}
                  </h3>
                  <p className="mt-3 text-sm text-indigo-100/80">
                    {reason.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="portfolio" className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <header className="mb-12 text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-indigo-400">
              How it works
            </p>
            <h2 className="mt-3 text-3xl font-semibold text-slate-900">
              A powerful platform for photographers to showcase, sell, and grow.
            </h2>
          </header>
          <div className="grid gap-8 lg:grid-cols-[0.7fr,1fr]">
            <div className="space-y-6">
              {steps.map((step) => (
                <div key={step.title} className="rounded-3xl border border-slate-200 bg-white px-6 py-5 shadow-lg shadow-slate-900/10">
                  <p className="text-xs font-semibold uppercase tracking-[0.3em] text-indigo-400">
                    {step.label}
                  </p>
                  <h3 className="mt-2 text-lg font-semibold text-slate-900">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-500">{step.description}</p>
                </div>
              ))}
            </div>
            <div className="space-y-6 rounded-[32px] bg-[#f5efe6] p-5 shadow-inner shadow-slate-200 sm:p-6">
              <div className="rounded-3xl bg-white p-5 shadow-lg shadow-slate-900/10 sm:p-6">
                <p className="text-sm font-semibold text-slate-500">Create Account</p>
                <p className="mt-3 text-xs text-slate-400">Please enter your Email to Create Account</p>
                <div className="mt-4 space-y-3">
                  <label className="block text-xs font-semibold text-slate-500">
                    Email ID
                  </label>
                  <input
                    type="email"
                    defaultValue="janecooper@gmail.com"
                    className="w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm font-medium text-slate-700 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200"
                  />
                  <button className="w-full rounded-2xl bg-indigo-600 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-600/30 transition hover:bg-indigo-500">
                    Continue
                  </button>
                </div>
              </div>
              <div className="rounded-3xl bg-white p-5 shadow-lg shadow-slate-900/10 sm:p-6">
                <p className="text-sm font-semibold text-slate-500">About Your Profession</p>
                <div className="mt-4 space-y-4">
                  <label className="block text-xs font-semibold text-slate-500">
                    User Name
                  </label>
                  <input
                    type="text"
                    defaultValue="Jane Cooper"
                    className="w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm font-medium text-slate-700 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200"
                  />
                  <div className="grid gap-3 sm:grid-cols-2">
                    {['Freelancer', 'Studio'].map((option) => (
                      <button
                        key={option}
                        type="button"
                        className={`rounded-2xl border px-4 py-3 text-sm font-semibold transition ${
                          option === 'Freelancer'
                            ? 'border-indigo-500 bg-indigo-50 text-indigo-600 shadow-sm'
                            : 'border-slate-200 bg-white text-slate-500 hover:border-indigo-200'
                        }`}
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-5xl px-5 sm:px-6 lg:px-8">
          <header className="mb-12 text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-indigo-400">
              Frequently Asked Questions
            </p>
            <h2 className="mt-3 text-3xl font-semibold text-slate-900">
              Everything you need to know, all in one place
            </h2>
          </header>
          <div className="space-y-4">
            {faqItems.map((faq, index) => (
              <details
                key={faq.question}
                className="group rounded-2xl border border-slate-200 bg-white px-5 py-5 shadow-lg shadow-slate-900/10 sm:px-6"
                open={index === 1}
              >
                <summary className="flex cursor-pointer items-center justify-between text-sm font-semibold text-slate-700">
                  {faq.question}
                  <span className="rounded-full bg-slate-100 px-3 py-1 text-xs text-slate-500 transition group-open:bg-indigo-500/10 group-open:text-indigo-600">
                    {index === 1 ? '-' : '+'}
                  </span>
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-slate-500">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <footer className="bg-slate-900 py-16 text-white">
        <div className="mx-auto flex max-w-6xl flex-col gap-10 px-5 sm:px-6 lg:flex-row lg:items-start lg:justify-between lg:px-8">
          <div className="max-w-sm space-y-4">
            <div className="flex items-center gap-3 text-lg font-semibold tracking-wide">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-500/10 text-lg text-indigo-200">
                📸
              </span>
              PIXLFY
            </div>
            <p className="text-sm text-indigo-100/90">
              A powerful platform for photographers to showcase, sell, and grow—all in one place.
            </p>
          </div>
          <div className="flex flex-1 flex-col gap-6 lg:flex-row lg:justify-end">
            <div>
              <h4 className="text-sm font-semibold uppercase tracking-[0.2em] text-indigo-200">
                Company
              </h4>
              <ul className="mt-3 space-y-2 text-sm text-indigo-100/80">
                <li>
                  <a href="#home" className="transition hover:text-white">
                    Home
                  </a>
                </li>
                <li>
                  <a href="#features" className="transition hover:text-white">
                    Feature
                  </a>
                </li>
                <li>
                  <a href="#why" className="transition hover:text-white">
                    Why Pixlfy
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-semibold uppercase tracking-[0.2em] text-indigo-200">
                Newsletter
              </h4>
              <p className="mt-3 max-w-xs text-sm text-indigo-100/80">
                Stay inspired with monthly tips, trends, and success stories from photographers like you.
              </p>
              <div className="mt-4 flex rounded-2xl bg-white/10 p-1">
                <input
                  type="email"
                  placeholder="jane@pixlfy.com"
                  className="flex-1 rounded-2xl bg-transparent px-3 py-2 text-sm font-medium text-white placeholder:text-indigo-200 focus:outline-none"
                />
                <button className="rounded-2xl bg-indigo-500 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-indigo-600/30 transition hover:bg-indigo-400">
                  Send
                </button>
              </div>
            </div>
          </div>
        </div>
        <p className="mt-10 text-center text-xs text-indigo-200/70">
          © {new Date().getFullYear()} Pixlfy. All rights reserved.
        </p>
      </footer>
    </div>
  )
}

export default MarketingHome
