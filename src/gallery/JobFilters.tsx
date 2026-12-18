export default function JobFilters({
  options,
  filter,
  onChange,
}: {
  options: string[]
  filter: string
  onChange: (filter: string) => void
}) {
  return (
    <div
      className="mt-8 flex flex-wrap gap-2"
      role="group"
      aria-label="Filter jobs"
    >
      {options.map((name) => {
        const selected = filter === name
        return (
          <button
            key={name}
            type="button"
            aria-pressed={selected}
            onClick={() => onChange(name)}
            className={`px-3.5 py-1.5 rounded-full text-sm font-medium transition-colors ${
              selected
                ? "bg-[#1c2b3a] text-white"
                : "bg-white text-[#1c2b3a]/60 border border-[#e0d8cc] hover:text-[#1c2b3a]"
            }`}
          >
            {name}
          </button>
        )
      })}
    </div>
  )
}
