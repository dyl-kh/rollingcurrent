import { withBase } from "@/paths"

const NAV_LINKS = [
  { label: "Services", href: "/#services" },
  { label: "Gallery", href: "/gallery" },
  { label: "Service area", href: "/#service-area" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/#contact" },
]

const styles = {
  desktop:
    "text-sm font-medium transition-colors duration-200 text-[#1c2b3a]/60 hover:text-[#e04a1a] aria-[current=page]:text-[#e04a1a]",
  mobile:
    "text-base font-medium transition-colors py-1 text-[#1c2b3a]/70 hover:text-[#e04a1a] aria-[current=page]:text-[#e04a1a]",
  footer: "text-xs text-[#1c2b3a]/40 hover:text-[#e04a1a] transition-colors",
}

type NavLinksProps = {
  variant: keyof typeof styles
  pathname?: string
  onNavigate?: () => void
}

export default function NavLinks({
  variant,
  pathname,
  onNavigate,
}: NavLinksProps) {
  return NAV_LINKS.map(({ href, label }) => (
    <a
      key={href}
      href={withBase(href)}
      aria-current={href === pathname ? "page" : undefined}
      onClick={onNavigate}
      className={styles[variant]}
    >
      {label}
    </a>
  ))
}
