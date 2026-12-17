import { motion } from "motion/react"
import { ArrowRight, Lock } from "lucide-react"
import { Link, useNavigate } from "react-router-dom"
import { featuredProjects } from "@/data/projects"
import type { Category } from "@/data/types"
import { useLang } from "@/hooks/useLang"
import { ProjectCover } from "@/features/projects/ProjectCover"

type Lang = "fr" | "en"

const CAT_LABELS: Record<Category, Record<Lang, string>> = {
  fullstack: { fr: "Full-Stack", en: "Full-Stack" },
  ai: { fr: "IA", en: "AI" },
  iot: { fr: "IoT", en: "IoT" },
  optimization: { fr: "Optimisation", en: "Optimization" },
  data: { fr: "Data", en: "Data" },
  web: { fr: "Web", en: "Web" },
}

function catLabel(cat: Category, lang: Lang): string {
  return CAT_LABELS[cat]?.[lang] ?? cat
}

const PREVIEW = featuredProjects.slice(0, 3)

const cardVariants = {
  hidden: { y: 32, opacity: 0 },
  visible: (i: number) => ({
    y: 0,
    opacity: 1,
    transition: { duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
  }),
}

export function FeaturedProjects() {
  const lang = useLang()
  const navigate = useNavigate()

  return (
    <section className="py-12 md:py-20 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex items-baseline justify-between mb-10">
          <h2 className="text-2xl sm:text-3xl font-display font-bold text-text">
            {lang === "fr" ? "Projets récents" : "Recent projects"}
          </h2>
          <Link
            to="/projets"
            className="inline-flex items-center gap-1 text-sm text-accent hover:underline underline-offset-4"
          >
            {lang === "fr" ? "Voir tous" : "See all"}
            <ArrowRight size={14} />
          </Link>
        </div>

        {/* Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {PREVIEW.map((project, i) => (
            <motion.article
              key={project.slug}
              custom={i}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.1 }}
              whileHover={{ y: -5 }}
              transition={{ duration: 0.2 }}
              onClick={() => { void navigate(`/projets/${project.slug}`) }}
              className="group rounded-2xl border border-border bg-surface overflow-hidden flex flex-col cursor-pointer"
            >
              {/* Cover */}
              <ProjectCover cover={project.cover}>
                {/* Chips */}
                <div className="absolute bottom-3 left-3 right-3 flex flex-wrap items-end justify-between gap-1">
                  <div className="flex flex-wrap gap-1.5">
                    {project.categories.slice(0, 2).map((cat) => (
                      <span
                        key={cat}
                        className="px-2 py-0.5 text-xs rounded-full bg-black/40 text-white backdrop-blur-sm border border-white/10"
                      >
                        {catLabel(cat, lang)}
                      </span>
                    ))}
                  </div>
                  <span className="text-xs text-white/60">{project.year}</span>
                </div>
                {/* Private badge */}
                {project.visibility === "private" && (
                  <div className="absolute top-3 right-3">
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 text-xs rounded-full bg-black/40 text-white/70 backdrop-blur-sm border border-white/10">
                      <Lock size={10} />
                      {lang === "fr" ? "Privé" : "Private"}
                    </span>
                  </div>
                )}
              </ProjectCover>

              {/* Body */}
              <div className="flex flex-col gap-3 p-5 flex-1">
                <h3 className="font-display font-bold text-text leading-snug line-clamp-2 group-hover:text-accent transition-colors duration-200">
                  {project.title[lang]}
                </h3>
                <p className="text-sm text-muted leading-relaxed line-clamp-3">
                  {project.summary[lang]}
                </p>

                {/* Stack */}
                <div className="flex flex-wrap gap-1.5 mt-auto pt-2">
                  {project.stack.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-0.5 text-xs rounded-md bg-elevated border border-border text-muted"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.stack.length > 4 && (
                    <span className="px-2 py-0.5 text-xs rounded-md bg-elevated border border-border text-muted">
                      +{project.stack.length - 4}
                    </span>
                  )}
                </div>

                {/* Link */}
                <Link
                  to={`/projets/${project.slug}`}
                  className="mt-3 inline-flex items-center gap-1.5 text-sm text-accent font-medium hover:gap-2.5 transition-all duration-200"
                >
                  {lang === "fr" ? "Cas d'usage" : "Case study"}
                  <ArrowRight size={14} />
                </Link>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
