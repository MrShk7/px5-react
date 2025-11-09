import PropTypes from 'prop-types'
import { AnimatePresence, motion } from 'framer-motion'

const SidePanelCarousel = ({ activeIndex = 0, slides = [] }) => {
  if (!slides.length) {
    return null
  }

  const activeSlide = slides[Math.min(activeIndex, slides.length - 1)]

  return (
    <div className="w-full max-w-sm text-center lg:max-w-md">
      <div className="mb-10 flex items-center justify-center gap-2">
        <motion.img
          alt="PixLFY logo"
          animate={{ rotate: 0, scale: 1 }}
          className="h-11 w-11 rounded-full bg-white p-2 shadow"
          initial={{ rotate: -20, scale: 0.9 }}
          src={activeSlide.logo}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        />
        <motion.span
          animate={{ opacity: 1, x: 0 }}
          className="text-2xl font-semibold tracking-wide text-slate-900"
          initial={{ opacity: 0, x: -12 }}
          transition={{ duration: 0.5 }}
        >
          PIXLFY
        </motion.span>
      </div>

      <div className="overflow-hidden rounded-3xl bg-white shadow-2xl shadow-black/20">
        <AnimatePresence mode="wait">
          <motion.img
            key={activeSlide.id}
            alt={activeSlide.title}
            animate={{ opacity: 1, scale: 1 }}
            className="h-64 w-full object-cover sm:h-80"
            exit={{ opacity: 0, scale: 1.05 }}
            initial={{ opacity: 0, scale: 0.95 }}
            src={activeSlide.image}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          />
        </AnimatePresence>
      </div>

      <div className="mt-10 space-y-3">
        <AnimatePresence mode="wait">
          <motion.div
            key={`${activeSlide.id}-text`}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            initial={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.45 }}
          >
            <h3 className="text-lg font-semibold text-slate-900">
              {activeSlide.title}
            </h3>
            <p className="text-sm leading-relaxed text-slate-600">
              {activeSlide.description}
            </p>
          </motion.div>
        </AnimatePresence>
        <div className="flex justify-center gap-2 pt-2">
          {slides.map((slide, index) => (
            <motion.span
              key={slide.id}
              animate={{
                opacity: index === activeIndex ? 1 : 0.4,
                scale: index === activeIndex ? 1.2 : 1,
              }}
              className="h-2 w-2 rounded-full bg-indigo-500"
              transition={{ duration: 0.3 }}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

SidePanelCarousel.propTypes = {
  activeIndex: PropTypes.number,
  slides: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string.isRequired,
      title: PropTypes.string.isRequired,
      description: PropTypes.string.isRequired,
      image: PropTypes.string.isRequired,
      logo: PropTypes.string.isRequired,
    }),
  ),
}

export default SidePanelCarousel
