import icons from "./serviceIcons.json"

type ServiceEntry = {
  id: string
  title: string
  summary: string
  desc: string
  icon: keyof typeof icons
  related?: string
  order?: number
  featured?: boolean
}

const entries = import.meta.glob<ServiceEntry>(
  "../../content/services/*.json",
  {
    eager: true,
    import: "default",
  },
)

export const SERVICES = Object.values(entries)
  .sort((a, b) => (a.order ?? 999) - (b.order ?? 999))
  .map((service) => ({
    ...service,
    path: icons[service.icon] ?? icons["dc-dc"],
  }))

export type Service = typeof SERVICES[number]
