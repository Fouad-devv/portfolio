const PALETTE: Record<string, readonly [string, string]> = {
  ventec: ["#7c6cff", "#22d3ee"],
  "cold-chain": ["#06b6d4", "#0284c7"],
  seismoroute: ["#f97316", "#dc2626"],
  "chatbot-rag": ["#10b981", "#06b6d4"],
  instafrigo: ["#f59e0b", "#ec4899"],
  gmpp: ["#6366f1", "#3b82f6"],
  lumiquality: ["#eab308", "#f97316"],
  micromouse: ["#22c55e", "#10b981"],
  mrp: ["#8b5cf6", "#6366f1"],
  "data-lake": ["#3b82f6", "#8b5cf6"],
  somafaco: ["#06b6d4", "#0d9488"],
}

const FALLBACK: readonly [string, string] = ["#7c6cff", "#a855f7"]

const IMAGES: Record<string, string> = {
  ventec: "/imgs_projects/stagePFA_VentecGRH.jpg",
  "chatbot-rag": "/imgs_projects/ChatBot_RAG.jpg",
  gmpp: "/imgs_projects/GMPP.jpg",
  lumiquality: "/imgs_projects/Lumiquality_IA.jpg",
  mrp: "/imgs_projects/Gestion_de_production_MRP.jpg",
  seismoroute: "/imgs_projects/TSP_APP_SesmoRoute.jpg",
  "cold-chain": "/imgs_projects/ccMonitoring.png",
  micromouse: "/imgs_projects/MicroMouse.png",
  instafrigo: "/imgs_projects/instFrigo.png",
}

export function coverStyle(cover: string): React.CSSProperties {
  const c = PALETTE[cover] ?? FALLBACK
  return {
    background: `linear-gradient(135deg, ${c[0]}40 0%, ${c[1]}25 100%)`,
  }
}

export function coverAccent(cover: string): string {
  return (PALETTE[cover] ?? FALLBACK)[0]
}

export function coverImage(cover: string): string | undefined {
  return IMAGES[cover]
}
