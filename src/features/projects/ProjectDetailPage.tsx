import { motion } from "motion/react"
import { useParams, Link, Navigate } from "react-router-dom"
import { ArrowLeft, ExternalLink, Lock, CheckCircle, Code2 } from "lucide-react"
import { projects } from "@/data/projects"
import { useLang } from "@/hooks/useLang"
import { coverStyle, coverAccent, coverImage } from "./coverColors"
import { ArchDiagram } from "./ArchDiagram"

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1]

const listItem = {
  hidden: { x: -12, opacity: 0 },
  visible: (i: number) => ({
    x: 0,
    opacity: 1,
    transition: { duration: 0.45, delay: i * 0.07, ease: EASE },
  }),
}

export default function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>()
  const lang = useLang()

  const project = projects.find((p) => p.slug === slug)
  if (!project) return <Navigate to="/projets" replace />

  const accent = coverAccent(project.cover)

  return (
    <main className="min-h-screen pt-10 md:pt-12 pb-24 px-6">
      <div className="max-w-5xl mx-auto">
        {/* Back */}
        <Link
          to="/projets"
          className="inline-flex items-center gap-1.5 text-sm text-muted hover:text-text transition-colors mb-8 group"
        >
          <ArrowLeft
            size={15}
            className="group-hover:-translate-x-0.5 transition-transform duration-200"
          />
          {lang === "fr" ? "Tous les projets" : "All projects"}
        </Link>

        {/* Hero cover */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: EASE }}
          className="relative rounded-2xl overflow-hidden mb-10"
          style={coverImage(project.cover) ? undefined : coverStyle(project.cover)}
        >
          {/* Photo or dot-grid background */}
          {coverImage(project.cover) ? (
            <>
              <img
                src={coverImage(project.cover)}
                alt={`Aperçu de ${project.title[lang]}`}
                className="absolute inset-0 w-full h-full object-cover object-top"
                fetchPriority="high"
                decoding="async"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/20" />
            </>
          ) : (
            <div
              className="absolute inset-0 opacity-20"
              style={{
                backgroundImage:
                  "radial-gradient(circle, rgba(255,255,255,0.15) 1px, transparent 1px)",
                backgroundSize: "28px 28px",
              }}
            />
          )}
          <div className="relative px-8 py-10 sm:px-12 sm:py-14">
            {/* Badges */}
            <div className="flex flex-wrap gap-2 mb-5">
              {project.categories.map((cat) => (
                <span
                  key={cat}
                  className="px-2.5 py-0.5 text-xs rounded-full bg-black/40 text-white/80 backdrop-blur-sm border border-white/15 uppercase tracking-wide font-medium"
                >
                  {cat}
                </span>
              ))}
              {project.year && (
                <span className="px-2.5 py-0.5 text-xs rounded-full bg-black/40 text-white/60 backdrop-blur-sm border border-white/10">
                  {project.year}
                </span>
              )}
              {project.visibility === "private" && (
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 text-xs rounded-full bg-black/40 text-white/60 backdrop-blur-sm border border-white/10">
                  <Lock size={10} />
                  {lang === "fr" ? "Privé" : "Private"}
                </span>
              )}
            </div>
            <h1 className="font-display font-black text-white text-3xl sm:text-4xl leading-tight mb-2">
              {project.title[lang]}
            </h1>
            <p className="text-white/70 text-base sm:text-lg">{project.subtitle[lang]}</p>
            <p className="text-white/50 text-sm mt-2">{project.context[lang]}</p>

            {/* Links */}
            <div className="flex gap-3 mt-6">
              {project.links.repo && (
                <a
                  href={project.links.repo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-white/10 text-white text-sm font-medium backdrop-blur-sm border border-white/15 hover:bg-white/20 transition-colors"
                >
                  <Code2 size={14} />
                  GitHub
                </a>
              )}
              {project.links.live && (
                <a
                  href={project.links.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-white/10 text-white text-sm font-medium backdrop-blur-sm border border-white/15 hover:bg-white/20 transition-colors"
                >
                  <ExternalLink size={14} />
                  {lang === "fr" ? "Site" : "Live"}
                </a>
              )}
            </div>
          </div>
        </motion.div>

        {/* Content grid */}
        <div className="grid lg:grid-cols-[1fr_340px] gap-10">
          {/* Left: summary + highlights */}
          <div className="flex flex-col gap-8">
            {/* Summary */}
            <motion.section
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1, ease: EASE }}
            >
              <h2 className="font-display font-bold text-text text-lg mb-3">
                {lang === "fr" ? "Résumé" : "Summary"}
              </h2>
              <p className="text-muted leading-relaxed">{project.summary[lang]}</p>
            </motion.section>

            {/* Highlights */}
            <motion.section
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              <h2 className="font-display font-bold text-text text-lg mb-4">
                {lang === "fr" ? "Points clés" : "Key highlights"}
              </h2>
              <ul className="flex flex-col gap-3">
                {project.highlights[lang].map((point, i) => (
                  <motion.li
                    key={i}
                    custom={i}
                    variants={listItem}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.1 }}
                    className="flex items-start gap-3 text-muted leading-relaxed"
                  >
                    <CheckCircle
                      size={16}
                      className="shrink-0 mt-0.5"
                      style={{ color: accent }}
                    />
                    <span>{point}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.section>
          </div>

          {/* Right: architecture + stack */}
          <div className="flex flex-col gap-6">
            {/* Architecture */}
            {project.architecture && project.architecture.length > 0 && (
              <motion.div
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.15, ease: EASE }}
              >
                <ArchDiagram nodes={project.architecture} lang={lang} />
              </motion.div>
            )}

            {/* Stack */}
            <motion.div
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.25, ease: EASE }}
              className="rounded-2xl border border-border bg-elevated p-5"
            >
              <h3 className="font-display font-bold text-text text-sm uppercase tracking-widest mb-4 opacity-60">
                Stack
              </h3>
              <div className="flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 text-xs rounded-lg bg-surface border border-border text-muted font-mono"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>
        </div>

        {/* Navigate */}
        <div className="mt-16 pt-8 border-t border-border flex justify-between items-center">
          <Link
            to="/projets"
            className="inline-flex items-center gap-1.5 text-sm text-muted hover:text-text transition-colors group"
          >
            <ArrowLeft
              size={14}
              className="group-hover:-translate-x-0.5 transition-transform"
            />
            {lang === "fr" ? "Retour aux projets" : "Back to projects"}
          </Link>
          <Link
            to="/contact"
            className="text-sm text-accent hover:underline underline-offset-4"
          >
            {lang === "fr" ? "Me contacter →" : "Contact me →"}
          </Link>
        </div>
      </div>
    </main>
  )
}
