import { AnimatePresence, MotionConfig, motion } from 'motion/react'
import { Outlet, ScrollRestoration, useLocation } from 'react-router-dom'

const PAGE_EASE = [0.22, 1, 0.36, 1] as const

export default function RootLayout() {
  const location = useLocation()

  return (
    <MotionConfig reducedMotion="user">
      <ScrollRestoration />
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={location.pathname}
          className="min-h-screen"
          initial={{ opacity: 0, y: 12, filter: 'blur(4px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          exit={{ opacity: 0, y: -8, filter: 'blur(2px)' }}
          transition={{ duration: 0.42, ease: PAGE_EASE }}
        >
          <Outlet />
        </motion.div>
      </AnimatePresence>
    </MotionConfig>
  )
}
