import { motion } from "motion/react"
import { Mail, Folder } from "lucide-react"
import { Link } from "react-router-dom"
import { useLang } from "@/hooks/useLang"

export function CallToAction() {
  const lang = useLang()

  return (
    <section className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
          className="relative rounded-3xl border border-border overflow-hidden p-10 sm:p-14 text-center"
        >
          {/* Gradient bg */}
          <div className="absolute inset-0 bg-gradient-to-br from-accent/8 via-transparent to-accent-2/8 pointer-events-none" />
          {/* Noise overlay re-use */}
          <div className="absolute inset-0 opacity-[0.03] bg-[url('data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22n%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.75%22 numOctaves=%224%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23n)%22/%3E%3C/svg%3E')] bg-[size:200px] pointer-events-none" />

          <div className="relative">
            <h2 className="text-3xl sm:text-4xl font-display font-black text-text mb-4 leading-tight">
              {lang === "fr"
                ? "Construisons quelque chose ensemble"
                : "Let's build something together"}
            </h2>
            <p className="text-muted text-base sm:text-lg mb-8 max-w-lg mx-auto leading-relaxed">
              {lang === "fr"
                ? "Disponible pour un stage PFE de 4 à 6 mois au Maroc, à partir du 20 janvier 2027."
                : "Available for a 4–6 month final-year internship in Morocco, from January 20, 2027."}
            </p>

            <div className="flex flex-wrap justify-center gap-4">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-accent text-white font-medium transition-all duration-200 hover:bg-accent/90 hover:scale-[1.03] active:scale-[0.98]"
              >
                <Mail size={16} />
                {lang === "fr" ? "Me contacter" : "Contact me"}
              </Link>
              <Link
                to="/projets"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-border bg-elevated text-text font-medium transition-all duration-200 hover:border-accent/40 hover:scale-[1.03] active:scale-[0.98]"
              >
                <Folder size={16} />
                {lang === "fr" ? "Voir les projets" : "Browse projects"}
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
