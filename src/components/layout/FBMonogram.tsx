interface Props {
  className?: string
  size?: number
}

export default function FBMonogram({ className = '', size = 32 }: Props) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect width="32" height="32" rx="8" fill="var(--accent)" />
      {/* F */}
      <path
        d="M6 8h8v2.5H8.5V15H14v2.5H8.5V24H6V8Z"
        fill="white"
      />
      {/* B */}
      <path
        d="M17 8h5c2.5 0 4 1.3 4 3.3 0 1.4-.7 2.5-1.8 3 1.4.5 2.3 1.6 2.3 3.2C26.5 20 24.8 24 21 24h-4V8Zm2.5 5.5h2c.9 0 1.5-.6 1.5-1.5s-.6-1.5-1.5-1.5h-2v3Zm0 8h2.3c1.2 0 2.2-.8 2.2-2 0-1.3-1-2-2.2-2h-2.3v4Z"
        fill="white"
      />
    </svg>
  )
}
