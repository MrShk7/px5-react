import PropTypes from 'prop-types'
import { motion } from 'framer-motion'
import SidePanelCarousel from './SidePanelCarousel'

const fadeInUp = {
  initial: { opacity: 0, translateY: 24 },
  animate: { opacity: 1, translateY: 0 },
  transition: { duration: 0.6, ease: 'easeOut' },
}

const AuthLayout = ({
  children,
  slide,
  slides,
  background = 'bg-sand-100',
}) => {
  return (
    <div className="flex min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100">
      <div className="flex w-full flex-col lg:flex-row">
        <motion.main
          {...fadeInUp}
          className="flex-1 px-6 py-12 sm:px-10 lg:px-16 xl:px-24"
        >
          <motion.div
            animate={{ opacity: 1 }}
            className="mx-auto w-full max-w-xl"
            initial={{ opacity: 0 }}
            transition={{ delay: 0.1, duration: 0.5 }}
          >
            {children}
          </motion.div>
        </motion.main>

        <motion.aside
          animate={{ opacity: 1, translateX: 0 }}
          className={`flex w-full flex-1 items-center justify-center bg-[#eadfce] px-10 py-16 ${background}`}
          initial={{ opacity: 0, translateX: 40 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          <SidePanelCarousel activeIndex={slide} slides={slides} />
        </motion.aside>
      </div>
    </div>
  )
}

AuthLayout.propTypes = {
  children: PropTypes.node.isRequired,
  slide: PropTypes.number,
  slides: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string.isRequired,
      title: PropTypes.string.isRequired,
      description: PropTypes.string.isRequired,
      image: PropTypes.string.isRequired,
    }),
  ),
  background: PropTypes.string,
}

export default AuthLayout
