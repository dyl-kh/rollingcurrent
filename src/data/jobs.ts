import { mediaUrl } from "@/paths"

type BuildEntry = {
  order?: number
  featured?: boolean
  title: string
  category: string
  vehicle: string
  summary: string
  details: string
  highlights: string[]
  equipment: {
    group: string
    items: string[]
  }[]
  services: string[]
  extraPhotos?: {
    src: string
    alt: string
  }[]
  image: string
  reelUrl?: string
  youtubeUrl?: string
}

const entries = import.meta.glob<BuildEntry>("../../content/gallery/*.json", {
  eager: true,
  import: "default",
})

export const JOBS = Object.entries(entries)
  .map(([file, entry]) => ({
    ...entry,
    id: file
      .split("/")
      .pop()!
      .replace(/\.json$/, ""),
    image: mediaUrl(entry.image),
    extraPhotos: entry.extraPhotos?.map((photo) => ({
      ...photo,
      src: mediaUrl(photo.src),
    })),
    highlights: entry.highlights ?? [],
    equipment: entry.equipment ?? [],
    services: entry.services ?? [],
  }))
  .sort((a, b) => (a.order ?? 999) - (b.order ?? 999))

export type Job = typeof JOBS[number]
