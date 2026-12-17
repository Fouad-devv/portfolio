import { motion } from "motion/react"
import { Download, Mail, MapPin } from "lucide-react"
import { useState } from "react"
import { Link } from "react-router-dom"
import { profile } from "@/data/profile"
import { useLang } from "@/hooks/useLang"
import { RoleCycler } from "./RoleCycler"

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.09, delayChildren: 0.15 } },
}

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1]

const item = {
  hidden: { y: 24, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.65, ease: EASE },
  },
}

export function Hero() {
  const lang = useLang()
  const [imgError, setImgError] = useState(false)

  return (
    <section className="relative flex flex-col items-center py-12 px-6 lg:min-h-[calc(100svh-var(--header-h))] lg:justify-center lg:py-16">
      <div className="w-full max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-[1fr_auto] gap-8 lg:gap-20 items-center">
          {/* ── Text column ─────────────────────── */}
          <motion.div
            className="flex flex-col gap-5 lg:gap-6"
            variants={container}
            initial="hidden"
            animate="visible"
          >
            {/* Availability badge */}
            <motion.div variants={item}>
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-border bg-elevated text-sm text-muted">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-success opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-success" />
                </span>
                {profile.availability[lang]}
              </div>
            </motion.div>

            {/* Name */}
            <motion.div variants={item}>
              <h1 className="font-display font-black leading-[0.92] tracking-tight select-none">
                <span
                  className="block text-text"
                  style={{ fontSize: "clamp(2.5rem, 10vw, 5rem)" }}
                >
                  Fouad
                </span>
                <span
                  className="block bg-gradient-to-r from-accent via-accent-2 to-accent bg-[length:200%_auto] bg-clip-text text-transparent animate-[gradient_6s_linear_infinite]"
                  style={{ fontSize: "clamp(2.5rem, 10vw, 5rem)" }}
                >
                  BANAN
                </span>
              </h1>
            </motion.div>

            {/* Role line */}
            <motion.div variants={item}>
              <p className="text-xl sm:text-2xl text-muted font-body">
                {lang === "fr" ? "Développeur" : "Developer"}{" "}
                <RoleCycler roles={profile.roleCycle[lang]} />
              </p>
            </motion.div>

            {/* Tagline */}
            <motion.p
              variants={item}
              className="text-base sm:text-lg text-muted max-w-xl leading-relaxed"
            >
              {profile.tagline[lang]}
            </motion.p>

            {/* Location */}
            <motion.div
              variants={item}
              className="inline-flex items-center gap-1.5 text-sm text-muted/70"
            >
              <MapPin size={13} strokeWidth={1.5} />
              {profile.location[lang]}
            </motion.div>

            {/* CTA buttons */}
            <motion.div variants={item} className="flex flex-wrap gap-3 pt-1">
              <a
                href={profile.cvPath}
                download
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-accent text-white font-medium text-sm transition-all duration-200 hover:bg-accent/90 hover:scale-[1.02] active:scale-[0.97]"
              >
                <Download size={15} strokeWidth={2} />
                {lang === "fr" ? "Télécharger CV" : "Download CV"}
              </a>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-border bg-elevated text-text font-medium text-sm transition-all duration-200 hover:border-accent/40 hover:bg-elevated/80 hover:scale-[1.02] active:scale-[0.97]"
              >
                <Mail size={15} strokeWidth={2} />
                {lang === "fr" ? "Me contacter" : "Contact me"}
              </Link>
            </motion.div>
          </motion.div>

          {/* ── Photo column ──────────────────────── */}
          <motion.div
            className="flex justify-center"
            initial={{ opacity: 0, scale: 0.88 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.25, ease: EASE }}
          >
            <div className="relative">
              {/* Soft glow */}
              <div className="absolute inset-0 scale-110 rounded-full bg-accent/20 blur-3xl pointer-events-none" />

              {/* Gradient ring — image nested inside the padding zone */}
              <div
                className="relative w-36 h-36 sm:w-52 sm:h-52 lg:w-72 lg:h-72 rounded-full"
                style={{
                  background: "linear-gradient(135deg, var(--accent), var(--accent-2))",
                  padding: "2.5px",
                }}
              >
                <div className="w-full h-full rounded-full overflow-hidden bg-bg">
                  {imgError ? (
                    <div className="w-full h-full flex items-center justify-center bg-elevated">
                      <span className="text-5xl font-display font-black bg-gradient-to-br from-accent to-accent-2 bg-clip-text text-transparent">
                        FB
                      </span>
                    </div>
                  ) : (
                    <img
                      src={profile.profileImage}
                      alt="Photo de Fouad BANAN"
                      className="w-full h-full object-cover"
                      style={{ objectPosition: "center 15%" }}
                      fetchPriority="high"
                      decoding="async"
                      onError={() => setImgError(true)}
                    />
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator — desktop only */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-2 text-muted/40"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.6 }}
        aria-hidden
      >
        <motion.div
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
          className="w-[22px] h-9 rounded-full border border-muted/25 flex items-start justify-center pt-2"
        >
          <div className="w-[3px] h-2 rounded-full bg-muted/40" />
        </motion.div>
      </motion.div>
    </section>
  )
}
