import { AnimatePresence, motion } from "motion/react"
import { useEffect, useState } from "react"

type Props = { roles: readonly string[] }

export function RoleCycler({ roles }: Props) {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % roles.length)
    }, 2500)
    return () => clearInterval(id)
  }, [roles.length])

  const current = roles[index] ?? roles[0] ?? ""

  return (
    <span className="inline-block min-w-[12ch] align-bottom overflow-hidden" style={{ height: "1.3em" }}>
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={index}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
          className="inline-block text-accent"
        >
          {current}
        </motion.span>
      </AnimatePresence>
    </span>
  )
}
