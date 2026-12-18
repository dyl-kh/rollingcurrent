type SectionHeadingProps = {
  label: string
  title: string
  description: string
  width?: "sm" | "md"
}

export default function SectionHeading({
  label,
  title,
  description,
  width = "md",
}: SectionHeadingProps) {
  return (
    <div className="text-center mb-14">
      <p className="text-[#e04a1a] text-sm font-semibold mb-3">{label}</p>
      <h2 className="font-display text-4xl font-bold text-[#1c2b3a]">
        {title}
      </h2>
      <p
        className={`mt-3 text-[#1c2b3a]/55 mx-auto ${
          width === "sm" ? "max-w-sm" : "max-w-md"
        }`}
      >
        {description}
      </p>
    </div>
  )
}
