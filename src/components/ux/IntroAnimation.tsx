import { AnimatePresence, motion } from "motion/react"
import { useEffect, useState } from "react"

function alreadyPlayed(): boolean {
  try {
    return !!sessionStorage.getItem("intro-played")
  } catch {
    return true
  }
}

function markPlayed() {
  try {
    sessionStorage.setItem("intro-played", "1")
  } catch {
    // ignore
  }
}

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1]

export function IntroAnimation() {
  const [visible, setVisible] = useState(() => !alreadyPlayed())

  useEffect(() => {
    if (!visible) return
    const id = setTimeout(() => {
      setVisible(false)
      markPlayed()
    }, 1600)
    return () => clearTimeout(id)
  }, [visible])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 z-[9990] flex flex-col items-center justify-center bg-bg"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.7, ease: EASE }}
          aria-hidden="true"
        >
          {/* Monogram */}
          <motion.div
            initial={{ opacity: 0, scale: 0.75 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, ease: EASE }}
            className="font-display text-7xl sm:text-8xl font-black bg-gradient-to-r from-accent to-accent-2 bg-clip-text text-transparent select-none"
          >
            FB
          </motion.div>

          {/* Name */}
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3, ease: EASE }}
            className="mt-3 font-mono text-xs uppercase tracking-[0.3em] text-muted"
          >
            Fouad BANAN
          </motion.p>

          {/* Loading line */}
          <motion.div
            className="absolute bottom-0 left-0 h-[2px] bg-gradient-to-r from-accent to-accent-2"
            initial={{ width: "0%" }}
            animate={{ width: "100%" }}
            transition={{ duration: 1.4, ease: "linear" }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  )
}
