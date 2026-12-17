import { motion } from "motion/react"
import { useCallback, useState } from "react"
import { Link, NavLink } from "react-router-dom"
import { useTheme } from "@/app/providers/useTheme"
import { useLangContext } from "@/app/providers/LangProvider"
import { useScrolled } from "@/hooks/useScrolled"
import FBMonogram from "./FBMonogram"
import MobileMenu from "./MobileMenu"

const CV_HREF = "/cv/CV_DEV_Fouad_BANAN.pdf"

const NAV_ITEMS = {
  fr: [
    { to: "/", label: "Accueil" },
    { to: "/projets", label: "Projets" },
    { to: "/parcours", label: "Parcours" },
    { to: "/contact", label: "Contact" },
  ],
  en: [
    { to: "/", label: "Home" },
    { to: "/projets", label: "Projects" },
    { to: "/parcours", label: "Journey" },
    { to: "/contact", label: "Contact" },
  ],
}

function ThemeToggle() {
  const { resolved, setTheme, theme } = useTheme()

  const toggle = () => {
    if (theme === "system") {
      setTheme(resolved === "dark" ? "light" : "dark")
    } else {
      setTheme(theme === "dark" ? "light" : "dark")
    }
  }

  return (
    <button
      onClick={toggle}
      aria-label={resolved === "dark" ? "Passer en thème clair" : "Passer en thème sombre"}
      className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg p-2 text-muted transition-colors hover:text-text"
    >
      <motion.div
        key={resolved}
        initial={{ rotate: -30, opacity: 0 }}
        animate={{ rotate: 0, opacity: 1 }}
        transition={{ duration: 0.25 }}
      >
        {resolved === "dark" ? (
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            aria-hidden="true"
          >
            <circle cx="12" cy="12" r="5" />
            <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
          </svg>
        ) : (
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            aria-hidden="true"
          >
            <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
          </svg>
        )}
      </motion.div>
    </button>
  )
}

function LangToggle() {
  const { lang, toggleLang } = useLangContext()
  return (
    <button
      onClick={toggleLang}
      aria-label={lang === "fr" ? "Switch to English" : "Passer en français"}
      className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg px-2.5 font-mono text-xs font-semibold uppercase tracking-widest text-muted transition-colors hover:text-text"
    >
      {lang === "fr" ? "EN" : "FR"}
    </button>
  )
}

export default function Navbar() {
  const { lang } = useLangContext()
  const scrolled = useScrolled()
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = useCallback(() => setMenuOpen(false), [])

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
          scrolled ? "border-b border-border bg-bg/90 py-3 shadow-sm backdrop-blur-md" : "py-5"
        }`}
      >
        <nav
          className="mx-auto flex max-w-[1200px] items-center justify-between px-6"
          aria-label="Navigation principale"
        >
          {/* Logo */}
          <Link to="/" aria-label="Fouad BANAN — Accueil">
            <FBMonogram size={36} />
          </Link>

          {/* Desktop links */}
          <ul className="hidden items-center gap-1 md:flex" role="list">
            {NAV_ITEMS[lang].map(({ to, label }) => (
              <li key={to}>
                <NavLink
                  to={to}
                  end={to === "/"}
                  className="relative rounded-lg px-4 py-2 font-mono text-sm uppercase tracking-widest text-muted transition-colors hover:text-text"
                >
                  {({ isActive }) => (
                    <>
                      {isActive && (
                        <motion.span
                          layoutId="nav-pill"
                          className="absolute inset-0 rounded-lg bg-accent/10"
                          transition={{ type: "spring", stiffness: 500, damping: 35 }}
                        />
                      )}
                      <span className={`relative ${isActive ? "text-accent" : ""}`}>{label}</span>
                    </>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>

          {/* Right controls */}
          <div className="flex items-center gap-2">
            <LangToggle />
            <ThemeToggle />

            {/* CV download (desktop) */}
            <a
              href={CV_HREF}
              download
              className="hidden rounded-lg border border-accent/40 px-4 py-1.5 font-mono text-xs font-semibold uppercase tracking-widest text-accent transition-all hover:bg-accent/10 md:flex"
            >
              CV
            </a>

            {/* Hamburger (mobile) */}
            <button
              onClick={() => setMenuOpen(true)}
              aria-label="Ouvrir le menu"
              aria-expanded={menuOpen}
              className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg p-2 text-muted transition-colors hover:text-text md:hidden"
            >
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
              >
                <path d="M3 12h18M3 6h18M3 18h18" />
              </svg>
            </button>
          </div>
        </nav>
      </header>

      <MobileMenu open={menuOpen} onClose={closeMenu} items={NAV_ITEMS[lang]} cvHref={CV_HREF} />
    </>
  )
}
