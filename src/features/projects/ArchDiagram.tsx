import { motion } from "motion/react"
import type { ArchNode } from "@/data/types"

type Lang = "fr" | "en"

const NODE_COLORS: Record<NonNullable<ArchNode["type"]>, string> = {
  client: "bg-blue-500/15 border-blue-500/35 text-blue-300 dark:text-blue-300",
  service: "bg-violet-500/15 border-violet-500/35 text-violet-300",
  infra: "bg-orange-500/15 border-orange-500/35 text-orange-300",
  db: "bg-emerald-500/15 border-emerald-500/35 text-emerald-300",
  external: "bg-zinc-500/15 border-zinc-500/35 text-zinc-400",
}

const DEFAULT_COLOR = "bg-zinc-500/10 border-zinc-500/30 text-muted"

function nodeColor(type: ArchNode["type"]): string {
  if (!type) return DEFAULT_COLOR
  return NODE_COLORS[type] ?? DEFAULT_COLOR
}

type LayerDef = { key: string; label: Record<Lang, string>; types: Array<ArchNode["type"]> }

const LAYERS: LayerDef[] = [
  { key: "client", label: { fr: "Client", en: "Client" }, types: ["client"] },
  { key: "service", label: { fr: "Services", en: "Services" }, types: ["service"] },
  { key: "infra", label: { fr: "Infrastructure", en: "Infrastructure" }, types: ["infra"] },
  { key: "db", label: { fr: "Données", en: "Data" }, types: ["db"] },
  { key: "external", label: { fr: "APIs externes", en: "External APIs" }, types: ["external"] },
  { key: "other", label: { fr: "Autre", en: "Other" }, types: [undefined] },
]

type Props = { nodes: ArchNode[]; lang: Lang }

export function ArchDiagram({ nodes, lang }: Props) {
  const nodeMap = new Map(nodes.map((n) => [n.id, n]))

  return (
    <div className="rounded-2xl border border-border bg-elevated p-5 sm:p-6">
      <h3 className="font-display font-bold text-text text-sm uppercase tracking-widest mb-5 opacity-60">
        Architecture
      </h3>

      <div className="flex flex-col gap-4">
        {LAYERS.map((layer) => {
          const layerNodes = nodes.filter((n) => layer.types.includes(n.type))
          if (layerNodes.length === 0) return null

          return (
            <div key={layer.key}>
              <p className="text-xs text-muted mb-2 font-medium">{layer.label[lang]}</p>
              <div className="flex flex-wrap gap-2">
                {layerNodes.map((node, i) => (
                  <motion.div
                    key={node.id}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: i * 0.06 }}
                    className={`group relative flex flex-col px-3 py-2 rounded-xl border text-xs font-mono cursor-default select-none ${nodeColor(node.type)}`}
                  >
                    <span className="font-medium">{node.label}</span>
                    {node.edges && node.edges.length > 0 && (
                      <span className="mt-0.5 text-[10px] opacity-50">
                        → {node.edges.map((id) => nodeMap.get(id)?.label ?? id).join(", ")}
                      </span>
                    )}
                  </motion.div>
                ))}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
