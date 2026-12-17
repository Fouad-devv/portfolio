import { coverStyle, coverImage } from "./coverColors"

type Props = {
  cover: string
  height?: string
  children?: React.ReactNode
}

export function ProjectCover({ cover, height = "h-44", children }: Props) {
  const img = coverImage(cover)

  return (
    <div className={`relative ${height} overflow-hidden`} style={img ? undefined : coverStyle(cover)}>
      {img ? (
        <>
          <img
            src={img}
            alt=""
            aria-hidden="true"
            loading="lazy"
            decoding="async"
            className="absolute inset-0 w-full h-full object-cover object-top"
          />
          {/* Dark gradient overlay so text stays legible */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-black/10" />
        </>
      ) : (
        /* Dot-grid pattern for gradient covers */
        <div
          className="absolute inset-0 opacity-25"
          style={{
            backgroundImage:
              "radial-gradient(circle, rgba(255,255,255,0.15) 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }}
        />
      )}
      {children}
    </div>
  )
}
