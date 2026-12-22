import { withBase } from "@/paths"

export default function FloatingCTA({ visible }: { visible: boolean }) {
  return (
    <a
      tabIndex={visible ? 0 : -1}
      aria-hidden={!visible}
      href={withBase("/#contact")}
      className={`font-display fixed bottom-6 right-6 z-40 flex items-center gap-2 px-5 py-3 rounded-full bg-accent text-accent-foreground text-sm font-semibold shadow-lg hover:bg-accent-hover transition-all duration-300 ${
        visible
          ? "translate-y-0 opacity-100"
          : "translate-y-16 opacity-0 pointer-events-none"
      }`}
      style={{ boxShadow: "0 4px 20px rgba(192,120,64,0.35)" }}
    >
      <svg width="15" height="15" viewBox="0 0 15 15" fill="none">
        <path
          d="M2 3a1 1 0 011-1h2.5a1 1 0 01.97.757l.5 2a1 1 0 01-.42 1.052l-.9.6a8 8 0 003.94 3.94l.6-.9a1 1 0 011.052-.42l2 .5A1 1 0 0114 10.5V13a1 1 0 01-1 1A11 11 0 012 3z"
          fill="white"
        />
      </svg>
      Get in Touch
    </a>
  )
}
