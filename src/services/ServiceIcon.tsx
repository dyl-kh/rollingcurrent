export default function ServiceIcon({ path }: { path: string }) {
  return (
    <svg
      width="26"
      height="26"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="text-accent shrink-0"
      aria-hidden="true"
    >
      <path d={path} />
    </svg>
  )
}
