import SocialIcon from "./SocialIcon"
import NavLinks from "./NavLinks"
import { contact } from "@/data/contact"

export default function Footer() {
  return (
    <footer className="border-t border-border pt-8 pb-24 bg-background">
      <div className="max-w-5xl mx-auto px-6 flex flex-wrap justify-between gap-6">
        <div>
          <span className="font-display font-bold">Rolling Current</span>
          <p className="text-foreground/65 text-sm">
            © {new Date().getFullYear()} Rolling Current Auto Electrical
          </p>
        </div>
        <div className="space-y-4">
          <nav className="flex flex-wrap gap-4">
            <NavLinks variant="footer" />
          </nav>
          <div className="flex flex-wrap gap-4 text-sm">
            {contact.socials.map(({ name, url }) =>
              url ? (
                <a
                  key={name}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-semibold transition-colors hover:text-accent-hover"
                >
                  <SocialIcon name={name} />
                  {name}
                </a>
              ) : (
                <span
                  key={name}
                  className="inline-flex items-center gap-1.5 text-foreground/60"
                >
                  <SocialIcon name={name} />
                  {name} (coming soon)
                </span>
              ),
            )}
          </div>
        </div>
      </div>
    </footer>
  )
}
