import { AnimatePresence, MotionConfig, motion } from "motion/react"
import { Outlet, ScrollRestoration, useLocation } from "react-router-dom"
import AnimatedBackground from "@/components/background/AnimatedBackground"
import Footer from "@/components/layout/Footer"
import Navbar from "@/components/layout/Navbar"
import { ScrollProgress } from "@/components/ux/ScrollProgress"
import { CustomCursor } from "@/components/ux/CustomCursor"
import { IntroAnimation } from "@/components/ux/IntroAnimation"

const PAGE_EASE = [0.22, 1, 0.36, 1] as const

export default function RootLayout() {
  const location = useLocation()

  return (
    <MotionConfig reducedMotion="user">
      <ScrollRestoration />
      <IntroAnimation />
      <ScrollProgress />
      <CustomCursor />

      {/* Skip link for keyboard/screen reader users */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Aller au contenu principal
      </a>

      <AnimatedBackground />
      <Navbar />

      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={location.pathname}
          id="main-content"
          className="flex min-h-screen flex-col pt-20"
          initial={{ opacity: 0, y: 12, filter: "blur(4px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          exit={{ opacity: 0, y: -8, filter: "blur(2px)" }}
          transition={{ duration: 0.42, ease: PAGE_EASE }}
        >
          <div className="flex-1">
            <Outlet />
          </div>
          <Footer />
        </motion.div>
      </AnimatePresence>
    </MotionConfig>
  )
}
