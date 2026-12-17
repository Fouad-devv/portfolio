import { motion, AnimatePresence } from "motion/react"
import { useState } from "react"
import { Copy, Check, Mail, ExternalLink, Download, MapPin } from "lucide-react"
import { profile } from "@/data/profile"
import { useLang } from "@/hooks/useLang"

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1]

function CopyField({ label, value, href }: { label: string; value: string; href?: string }) {
  const [copied, setCopied] = useState(false)

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(value)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      /* clipboard unavailable */
    }
  }

  return (
    <div className="group flex items-center justify-between gap-4 rounded-xl border border-border bg-surface px-4 py-3.5 hover:border-accent/30 transition-all duration-200">
      <div className="flex flex-col min-w-0">
        <span className="text-xs text-muted uppercase tracking-wide mb-0.5">{label}</span>
        {href ? (
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-text font-medium truncate hover:text-accent transition-colors flex items-center gap-1.5"
          >
            {value}
            <ExternalLink size={11} className="shrink-0 opacity-50" />
          </a>
        ) : (
          <span className="text-sm text-text font-medium truncate">{value}</span>
        )}
      </div>
      <button
        onClick={() => { void handleCopy() }}
        aria-label={`Copier ${label}`}
        className="shrink-0 w-8 h-8 rounded-lg flex items-center justify-center text-muted hover:text-accent hover:bg-elevated transition-all duration-200"
      >
        <AnimatePresence mode="wait" initial={false}>
          {copied ? (
            <motion.span
              key="check"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0 }}
              transition={{ duration: 0.2 }}
            >
              <Check size={14} className="text-success" />
            </motion.span>
          ) : (
            <motion.span
              key="copy"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0 }}
              transition={{ duration: 0.2 }}
            >
              <Copy size={14} />
            </motion.span>
          )}
        </AnimatePresence>
      </button>
    </div>
  )
}

export default function ContactPage() {
  const lang = useLang()

  return (
    <main className="min-h-screen pt-10 md:pt-12 pb-24 px-6">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: EASE }}
          className="mb-12"
        >
          <h1 className="text-4xl sm:text-5xl font-display font-black text-text mb-3">
            {lang === "fr" ? "Me contacter" : "Contact me"}
          </h1>
          <p className="text-muted text-lg leading-relaxed">
            {lang === "fr"
              ? "Je suis disponible pour un stage PFE de 4 à 6 mois, à partir du 20 janvier 2027. N'hésitez pas à me contacter."
              : "I am available for a 4–6 month final-year internship from January 20, 2027. Feel free to reach out."}
          </p>
        </motion.div>

        {/* Availability */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1, ease: EASE }}
          className="flex items-center gap-2 mb-8 px-4 py-3 rounded-xl bg-success/8 border border-success/20"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-success opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-success" />
          </span>
          <span className="text-sm text-success/90 font-medium">{profile.availability[lang]}</span>
        </motion.div>

        {/* Contact fields */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15, ease: EASE }}
          className="flex flex-col gap-3 mb-8"
        >
          <CopyField
            label={lang === "fr" ? "Adresse e-mail" : "Email address"}
            value={profile.email}
            href={`mailto:${profile.email}`}
          />
          <CopyField
            label="LinkedIn"
            value={profile.linkedin.replace("https://", "")}
            href={profile.linkedin}
          />
          <CopyField
            label="GitHub"
            value={profile.github.replace("https://", "")}
            href={profile.github}
          />
          <div className="flex items-center gap-2 px-4 py-3.5 rounded-xl border border-border bg-surface text-muted">
            <MapPin size={14} strokeWidth={1.5} className="shrink-0" />
            <span className="text-sm">{profile.location[lang]}</span>
          </div>
        </motion.div>

        {/* Email CTA */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2, ease: EASE }}
          className="flex flex-wrap gap-3"
        >
          <a
            href={`mailto:${profile.email}?subject=${encodeURIComponent(lang === "fr" ? "Opportunité de stage PFE" : "Final-year internship opportunity")}`}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-accent text-white font-medium text-sm transition-all duration-200 hover:bg-accent/90 hover:scale-[1.02] active:scale-[0.98]"
          >
            <Mail size={15} />
            {lang === "fr" ? "Envoyer un e-mail" : "Send an email"}
          </a>
          <a
            href={profile.cvPath}
            download
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-border bg-elevated text-text font-medium text-sm transition-all duration-200 hover:border-accent/40 hover:scale-[1.02] active:scale-[0.98]"
          >
            <Download size={15} />
            {lang === "fr" ? "Télécharger CV" : "Download CV"}
          </a>
        </motion.div>
      </div>
    </main>
  )
}
