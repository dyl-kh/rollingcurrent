import type { ReactNode } from "react"
import { withBase } from "@/paths"

type QuoteLinkProps = {
  children?: ReactNode
  className?: string
  onClick?: () => void
  href?: string
}

export default function QuoteLink({
  children = "Get a Quote",
  className = "",
  onClick,
  href = withBase("/#contact"),
}: QuoteLinkProps) {
  return (
    <a
      href={href}
      onClick={onClick}
      className={`font-display rounded bg-[#e04a1a] text-white text-sm font-semibold hover:bg-[#c43c10] transition-colors ${className}`}
    >
      {children}
    </a>
  )
}
