import PropTypes from 'prop-types'

const defaultTheme = {
  primary: '#111827',
  accent: '#4c1d95',
  background: '#f5efe6',
  surface: '#ffffff',
}

const WebsitePreview = ({
  config,
  services,
  portfolio,
  onBookClick,
  compact,
  mode,
}) => {
  const theme = { ...defaultTheme, ...(config?.theme || {}) }
  const hero = config?.hero || {}
  const brandStrip = config?.brandStrip || {}
  const servicesSection = config?.servicesSection || {}
  const portfolioSection = config?.portfolioSection || {}
  const testimonialsSection = config?.testimonialsSection || {}
  const testimonials = config?.testimonials || []
  const contactSection = config?.contactSection || {}
  const isMobile = mode === 'mobile'

  return (
    <div
      className={`relative w-full overflow-hidden border border-slate-200 shadow-2xl shadow-slate-900/10 ${
        isMobile
          ? 'mx-auto max-w-[380px] rounded-[36px]'
          : 'rounded-4xl'
      }`}
      style={{ backgroundColor: theme.background }}
    >
      <div
        className={`flex items-center justify-between border-b border-slate-200 bg-white/80 ${
          isMobile ? 'px-6 py-5' : 'px-8 py-6'
        }`}
      >
        <div className="text-lg font-semibold tracking-wide text-slate-900">
          {hero.logo || 'LOGO'}
        </div>
        <nav
          className={`hidden items-center gap-6 text-sm font-semibold text-slate-600 ${
            isMobile ? 'sm:flex' : 'md:flex'
          }`}
        >
          <span className="text-slate-900">Home</span>
          <span>Services</span>
          <span>Portfolio</span>
        </nav>
        <button
          type="button"
          className="rounded-full bg-indigo-500 px-4 py-2 text-xs font-semibold text-white shadow-lg shadow-indigo-500/20"
        >
          Edit
        </button>
      </div>

      <section
        className={`${
          isMobile
            ? 'space-y-6 px-6 pb-10 pt-12'
            : 'grid items-center gap-10 px-10 pb-12 pt-14 lg:grid-cols-[1.05fr,1fr]'
        }`}
      >
        <div className="space-y-6">
          <p className="text-sm uppercase tracking-[0.4em] text-indigo-400">
            {hero.subtitle || 'Hi, I am'}
          </p>
          <h1
            className={`text-4xl font-semibold leading-tight text-slate-900 md:text-5xl ${
              isMobile ? 'text-3xl' : ''
            }`}
            style={{ color: theme.primary }}
          >
            {hero.title || 'Daniel Rivers'}
          </h1>
          <p className="max-w-xl text-base leading-relaxed text-slate-600">
            {hero.description ||
              'Daniel Rivers is an award-winning wedding photographer specializing in timeless, documentary-style imagery.'}
          </p>
          <button
            type="button"
            onClick={onBookClick}
            className="rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-slate-900/20 transition hover:bg-slate-800"
            style={{ backgroundColor: theme.primary }}
          >
            {hero.buttonLabel || 'Book Photoshoot Now'}
          </button>
        </div>
        <div className={`relative flex justify-center ${isMobile ? 'mt-8' : ''}`}>
          <div className="relative overflow-hidden rounded-[3rem] border border-slate-200 bg-white shadow-2xl shadow-slate-900/20">
            <img
              src={
                hero.image ||
                'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=80'
              }
              alt={hero.title || 'Hero portrait'}
              className={`object-cover ${
                isMobile ? 'h-[420px] w-[300px]' : 'h-[440px] w-[360px]'
              }`}
            />
          </div>
        </div>
      </section>

      {brandStrip?.enabled !== false && (
        <section
          className="relative flex items-center justify-center bg-slate-900 py-6"
          style={{ backgroundColor: theme.primary }}
        >
          <div className="flex flex-wrap items-center justify-center gap-6 text-xs font-semibold uppercase tracking-[0.3em] text-white/80">
            {(brandStrip.items || []).map((item) => (
              <span key={item} className="flex items-center gap-2">
                {item}
                <span className="text-indigo-300">✶</span>
              </span>
            ))}
          </div>
        </section>
      )}

      <section className={`${isMobile ? 'space-y-8 px-6 py-12' : 'space-y-10 px-8 py-14 md:px-12'}`}>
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
        <div
          className={`grid gap-6 ${
            compact ? 'grid-cols-1 sm:grid-cols-2' : 'grid-cols-1 md:grid-cols-3'
          }`}
        >
          {services.slice(0, compact ? 4 : 6).map((service) => (
            <article
              key={service.id}
              className="flex flex-col justify-between rounded-3xl border border-slate-200 bg-white p-6 shadow-lg shadow-slate-900/10 transition hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="space-y-3">
                <p className="text-xs font-semibold uppercase tracking-widest text-indigo-400">
                  {service.location?.city || 'Rome, Italy'}
                </p>
                <h3 className="text-lg font-semibold text-slate-900">
                  {service.title}
                </h3>
                <p className="text-sm text-slate-500 line-clamp-3">
                  {service.description ||
                    'Documentary-style imagery with an artistic composition.'}
                </p>
              </div>
              <div className="mt-6 flex items-center justify-between text-sm font-semibold text-slate-700">
                <span>${service.price?.amount?.toFixed?.(0) || '240'}</span>
                <span className="text-xs uppercase tracking-[0.3em] text-indigo-400">
                  {service.category || 'Wedding'}
                </span>
              </div>
            </article>
          ))}
          {!services.length && (
            <div className="col-span-full rounded-3xl border-2 border-dashed border-slate-200 bg-white/80 py-12 text-center text-sm font-medium text-slate-400">
              Add services in your dashboard to showcase them here.
            </div>
          )}
        </div>
      </section>

      <section className={`${isMobile ? 'space-y-8 bg-slate-900 px-6 py-12 text-white' : 'space-y-10 bg-slate-900 px-8 py-14 text-white md:px-12'}`}>
        <header className="space-y-3 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-indigo-300">
            Portfolio
          </p>
          <h2 className="text-3xl font-semibold">
            {portfolioSection.title || 'My Portfolio'}
          </h2>
          <p className="mx-auto max-w-2xl text-sm text-white/70">
            {portfolioSection.subtitle ||
              'A curated collection of stories captured through an artistic lens.'}
          </p>
        </header>
        <div
          className={`grid gap-4 ${
            compact
              ? 'grid-cols-2'
              : 'grid-cols-2 md:grid-cols-4'
          }`}
        >
          {portfolio.slice(0, compact ? 6 : 8).map((item, index) => (
            <div
              key={`${item.url}-${index}`}
              className="overflow-hidden rounded-3xl bg-white/10 shadow-lg shadow-black/20"
            >
              <img
                src={item.url}
                alt={item.alt || `Portfolio ${index + 1}`}
                className="h-40 w-full object-cover transition duration-300 hover:scale-105"
              />
            </div>
          ))}
          {!portfolio.length && (
            <div className="col-span-full rounded-3xl border-2 border-dashed border-white/30 py-12 text-center text-sm font-medium text-white/60">
              Upload portfolio images to display them here.
            </div>
          )}
        </div>
      </section>

      <section className={`${isMobile ? 'space-y-8 px-6 py-12' : 'space-y-10 px-8 py-14 md:px-12'}`}>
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
          {testimonials.slice(0, 4).map((item, index) => (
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
              Add testimonials to showcase client feedback.
            </div>
          )}
        </div>
      </section>

      <section className={`${isMobile ? 'space-y-8 bg-slate-900 px-6 py-12 text-white' : 'space-y-10 bg-slate-900 px-8 py-14 text-white md:px-12'}`}>
        <header className="space-y-3 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-indigo-200">
            Contact
          </p>
          <h2 className="text-3xl font-semibold">
            {contactSection.title || 'Contact us'}
          </h2>
          <p className="mx-auto max-w-2xl text-sm text-white/70">
            {contactSection.note ||
              'Discover specialized services within each category.'}
          </p>
        </header>
        <div className="grid gap-6 md:grid-cols-3">
          <div className="rounded-3xl bg-white/10 p-6 shadow-lg shadow-black/20">
            <p className="text-xs uppercase tracking-[0.2em] text-indigo-200">
              Email
            </p>
            <p className="mt-2 text-sm font-semibold">
              {contactSection.email || 'janecooper@gmail.com'}
            </p>
          </div>
          <div className="rounded-3xl bg-white/10 p-6 shadow-lg shadow-black/20">
            <p className="text-xs uppercase tracking-[0.2em] text-indigo-200">
              Phone
            </p>
            <p className="mt-2 text-sm font-semibold">
              {contactSection.phone || '+91 99999 88888'}
            </p>
          </div>
          <div className="rounded-3xl bg-white/10 p-6 shadow-lg shadow-black/20">
            <p className="text-xs uppercase tracking-[0.2em] text-indigo-200">
              Address
            </p>
            <p className="mt-2 text-sm font-semibold">
              {contactSection.address || '302 Murphy Row, Near Walmart'}
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}

WebsitePreview.propTypes = {
  config: PropTypes.object,
  services: PropTypes.arrayOf(PropTypes.shape({})),
  portfolio: PropTypes.arrayOf(PropTypes.shape({})),
  onBookClick: PropTypes.func,
  compact: PropTypes.bool,
  mode: PropTypes.oneOf(['desktop', 'mobile']),
}

WebsitePreview.defaultProps = {
  config: {},
  services: [],
  portfolio: [],
  onBookClick: undefined,
  compact: false,
  mode: 'desktop',
}

export default WebsitePreview

