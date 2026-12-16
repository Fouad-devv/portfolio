import { motion, useScroll } from "motion/react"

export function ScrollProgress() {
  const { scrollYProgress } = useScroll()

  return (
    <motion.div
      role="progressbar"
      aria-label="Progression de lecture"
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 h-[2px] bg-accent z-[9995] origin-left"
      style={{ scaleX: scrollYProgress }}
    />
  )
}
