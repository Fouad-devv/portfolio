import { motion, useMotionValue, useSpring } from "motion/react"
import { useEffect, useState } from "react"

export function CustomCursor() {
  const [isTouch] = useState(() => window.matchMedia("(pointer: coarse)").matches)
  const [visible, setVisible] = useState(false)
  const [hovering, setHovering] = useState(false)

  const rawX = useMotionValue(-200)
  const rawY = useMotionValue(-200)
  const springX = useSpring(rawX, { stiffness: 180, damping: 28, mass: 0.4 })
  const springY = useSpring(rawY, { stiffness: 180, damping: 28, mass: 0.4 })

  useEffect(() => {
    if (isTouch) return

    document.body.style.cursor = "none"

    const onMove = (e: MouseEvent) => {
      rawX.set(e.clientX)
      rawY.set(e.clientY)
      if (!visible) setVisible(true)
    }

    const onOver = (e: MouseEvent) => {
      const el = (e.target as Element).closest("a, button, [role='button'], [tabindex]")
      setHovering(!!el)
    }

    const onLeave = () => setVisible(false)

    document.addEventListener("mousemove", onMove)
    document.addEventListener("mouseover", onOver)
    document.addEventListener("mouseleave", onLeave)

    return () => {
      document.body.style.cursor = ""
      document.removeEventListener("mousemove", onMove)
      document.removeEventListener("mouseover", onOver)
      document.removeEventListener("mouseleave", onLeave)
    }
  }, [isTouch, rawX, rawY, visible])

  if (isTouch) return null

  return (
    <>
      {/* Dot — tracks cursor exactly */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed z-[9999] rounded-full bg-accent"
        style={{
          x: rawX,
          y: rawY,
          translateX: "-50%",
          translateY: "-50%",
          width: 6,
          height: 6,
          opacity: visible ? 1 : 0,
        }}
      />
      {/* Ring — spring lag */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed z-[9998] rounded-full border border-accent/60"
        style={{
          x: springX,
          y: springY,
          translateX: "-50%",
          translateY: "-50%",
          opacity: visible ? 0.8 : 0,
        }}
        animate={{ width: hovering ? 36 : 24, height: hovering ? 36 : 24 }}
        transition={{ duration: 0.2 }}
      />
    </>
  )
}
