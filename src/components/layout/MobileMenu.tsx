import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useRef } from 'react'
import { NavLink, useLocation } from 'react-router-dom'

interface NavItem {
  to: string
  label: string
}

interface Props {
  open: boolean
  onClose: () => void
  items: NavItem[]
  cvHref: string
}

const STAGGER = 0.06

export default function MobileMenu({ open, onClose, items, cvHref }: Props) {
  const location = useLocation()
  const closeRef = useRef<HTMLButtonElement>(null)

  // Close on navigation
  useEffect(() => {
    onClose()
  }, [location.pathname, onClose])

  // Escape key
  useEffect(() => {
    if (!open) return
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', handler)
    return () => document.removeEventListener('keydown', handler)
  }, [open, onClose])

  // Lock body scroll and return focus
  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden'
      closeRef.current?.focus()
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Menu de navigation"
          className="fixed inset-0 z-50 flex flex-col bg-bg"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Close button */}
          <div className="flex justify-end p-6">
            <button
              ref={closeRef}
              onClick={onClose}
              aria-label="Fermer le menu"
              className="rounded-lg p-2 text-muted transition-colors hover:text-text focus-visible:outline-accent"
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
              >
                <path d="M18 6L6 18M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Nav links */}
          <nav className="flex flex-1 flex-col items-center justify-center gap-2">
            {items.map((item, i) => (
              <motion.div
                key={item.to}
                initial={{ opacity: 0, x: -24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -24 }}
                transition={{ delay: i * STAGGER, duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              >
                <NavLink
                  to={item.to}
                  className={({ isActive }) =>
                    `font-display text-4xl font-semibold transition-colors ${
                      isActive ? 'text-accent' : 'text-text hover:text-accent'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              </motion.div>
            ))}

            <motion.div
              initial={{ opacity: 0, x: -24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -24 }}
              transition={{
                delay: items.length * STAGGER,
                duration: 0.35,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mt-6"
            >
              <a
                href={cvHref}
                download
                className="rounded-lg bg-accent px-6 py-3 font-mono text-sm font-semibold uppercase tracking-widest text-white transition-opacity hover:opacity-80"
              >
                CV
              </a>
            </motion.div>
          </nav>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
