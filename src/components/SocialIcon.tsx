const icons = {
  Instagram: (
    <g fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="2" y="2" width="20" height="20" rx="6" />
      <circle cx="12" cy="12" r="4.5" />
      <circle cx="18" cy="6" r="1.25" fill="currentColor" stroke="none" />
    </g>
  ),
  Facebook: (
    <path d="M23 12a11 11 0 1 0-12.72 10.87v-7.69H7.49V12h2.79V9.58c0-2.76 1.64-4.28 4.16-4.28 1.2 0 2.46.21 2.46.21v2.71h-1.39c-1.37 0-1.79.85-1.79 1.72V12h3.05l-.49 3.18h-2.56v7.69A11 11 0 0 0 23 12Z" />
  ),
  TikTok: (
    <path d="M13 2h3.5A5.5 5.5 0 0 0 22 7.5V11a9 9 0 0 1-5.5-1.88v6.63A6.75 6.75 0 1 1 9.75 9H11v3.5H9.75A3.25 3.25 0 1 0 13 15.75Z" />
  ),
  YouTube: (
    <path
      fillRule="evenodd"
      d="M12 4C2 4 1 4.5 1 12s1 8 11 8 11-.5 11-8-1-8-11-8Zm-2 4.5v7l6-3.5Z"
    />
  ),
}

export default function SocialIcon({ name }: { name: keyof typeof icons }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="currentColor"
      className="size-5 shrink-0"
    >
      {icons[name]}
    </svg>
  )
}
