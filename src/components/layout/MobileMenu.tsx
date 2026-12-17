import { AnimatePresence, motion } from "motion/react"
import { useEffect, useRef } from "react"
import { NavLink, useLocation } from "react-router-dom"
import { useTheme } from "@/app/providers/useTheme"
import { useLangContext } from "@/app/providers/LangProvider"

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
  const { resolved, setTheme, theme } = useTheme()
  const { lang, toggleLang } = useLangContext()

  const toggleTheme = () => {
    if (theme === "system") setTheme(resolved === "dark" ? "light" : "dark")
    else setTheme(theme === "dark" ? "light" : "dark")
  }

  // Close on navigation
  useEffect(() => {
    onClose()
  }, [location.pathname, onClose])

  // Escape key
  useEffect(() => {
    if (!open) return
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose()
    }
    document.addEventListener("keydown", handler)
    return () => document.removeEventListener("keydown", handler)
  }, [open, onClose])

  // Lock body scroll and return focus
  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden"
      closeRef.current?.focus()
    } else {
      document.body.style.overflow = ""
    }
    return () => {
      document.body.style.overflow = ""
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
                      isActive ? "text-accent" : "text-text hover:text-accent"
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
              className="mt-6 flex flex-col items-center gap-4"
            >
              <a
                href={cvHref}
                download
                className="rounded-lg bg-accent px-6 py-3 font-mono text-sm font-semibold uppercase tracking-widest text-white transition-opacity hover:opacity-80"
              >
                CV
              </a>
              <div className="flex items-center gap-4 mt-2">
                <button
                  onClick={toggleLang}
                  aria-label={lang === "fr" ? "Switch to English" : "Passer en français"}
                  className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg px-3 py-2 font-mono text-sm font-semibold uppercase tracking-widest text-muted hover:text-text transition-colors"
                >
                  {lang === "fr" ? "EN" : "FR"}
                </button>
                <button
                  onClick={toggleTheme}
                  aria-label={resolved === "dark" ? "Passer en thème clair" : "Passer en thème sombre"}
                  className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg p-2 text-muted hover:text-text transition-colors"
                >
                  {resolved === "dark" ? (
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                      <circle cx="12" cy="12" r="5" />
                      <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
                    </svg>
                  ) : (
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                    </svg>
                  )}
                </button>
              </div>
            </motion.div>
          </nav>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
