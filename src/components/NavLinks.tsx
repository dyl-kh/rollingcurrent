import { useRef, useState } from "react"
import { SERVICES } from "@/data/services"
import { withBase } from "@/paths"

const NAV_LINKS = [
  { label: "Services", href: "/services" },
  { label: "Gallery", href: "/gallery" },
  { label: "Service area", href: "/#service-area" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/#contact" },
]

const styles = {
  desktop:
    "text-sm font-medium transition-colors duration-200 text-[#1c2b3a]/60 hover:text-accent aria-[current=page]:text-accent",
  mobile:
    "text-base font-medium transition-colors py-1 text-[#1c2b3a]/70 hover:text-accent aria-[current=page]:text-accent",
  footer: "text-xs text-[#1c2b3a]/40 hover:text-accent transition-colors",
}

function ServicesDropdown({ current }: { current: boolean }) {
  const [open, setOpen] = useState(false)
  const trigger = useRef<HTMLAnchorElement>(null)

  return (
    <div
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={(event) => {
        if (!event.currentTarget.querySelector("li :focus-visible"))
          setOpen(false)
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false)
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          trigger.current?.focus()
          setOpen(false)
        }
      }}
    >
      <a
        ref={trigger}
        href={withBase("/services")}
        aria-current={current ? "page" : undefined}
        aria-expanded={open}
        onFocus={() => setOpen(true)}
        onKeyDown={(event) => {
          if (event.key === "ArrowDown") {
            event.preventDefault()
            setOpen(true)
          }
        }}
        className={`${styles.desktop} flex items-center gap-1`}
      >
        Services
        <svg
          aria-hidden="true"
          viewBox="0 0 12 12"
          className={`size-3 transition-transform ${open ? "rotate-180" : ""}`}
        >
          <path
            d="m2 4 4 4 4-4"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          />
        </svg>
      </a>
      {open && (
        <div className="absolute left-0 top-full w-80 pt-4">
          <ul className="max-h-[calc(100dvh-6rem)] overflow-y-auto rounded-xl border border-border bg-white p-2 shadow-lg">
            {SERVICES.map((service) => (
              <li key={service.id}>
                <a
                  href={withBase(`/services#${service.id}`)}
                  onClick={() => setOpen(false)}
                  className="block rounded-md px-3 py-2.5 text-sm font-medium hover:bg-background hover:text-accent focus-visible:bg-background focus-visible:text-accent"
                >
                  {service.title}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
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
  return NAV_LINKS.map(({ href, label }) =>
    variant === "desktop" && href === "/services" ? (
      <ServicesDropdown key={href} current={pathname === href} />
    ) : (
      <a
        key={href}
        href={withBase(href)}
        aria-current={href === pathname ? "page" : undefined}
        onClick={onNavigate}
        className={styles[variant]}
      >
        {label}
      </a>
    ),
  )
}
