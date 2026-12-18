import { useState } from "react";
import logoImg from "@/imports/logo.png";
import { withBase } from "@/paths";
import NavLinks from "./NavLinks";
import QuoteLink from "./QuoteLink";

export default function Header({
  scrolled,
  pathname,
}: {
  scrolled: boolean;
  pathname: string;
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);
  const raised = scrolled || pathname !== "/";

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        raised
          ? "bg-white/95 backdrop-blur-md shadow-sm py-3"
          : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-5xl mx-auto px-6 flex items-center justify-between">
        <a href={withBase("/")} className="flex items-center gap-2.5">
          <img
            src={logoImg}
            alt="Rolling Current logo"
            className="w-9 h-9 object-contain"
          />
          <span className="font-display text-lg font-bold tracking-tight text-[#1c2b3a]">
            Rolling Current
          </span>
        </a>

        <nav className="hidden lg:flex items-center gap-7">
          <NavLinks variant="desktop" pathname={pathname} />
          <QuoteLink className="px-5 py-2 duration-200" />
        </nav>

        {/* Mobile hamburger */}
        <button
          className="lg:hidden p-2 text-[#1c2b3a]/70 hover:text-[#1c2b3a]"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
        >
          <svg
            width="22"
            height="22"
            viewBox="0 0 22 22"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          >
            <path
              d={menuOpen ? "M4 4L18 18M18 4L4 18" : "M3 6H19M3 11H19M3 16H19"}
            />
          </svg>
        </button>
      </div>

      {menuOpen && (
        <div className="lg:hidden bg-white border-t border-[#e0d8cc] px-6 py-5 flex flex-col gap-4">
          <NavLinks
            variant="mobile"
            pathname={pathname}
            onNavigate={closeMenu}
          />
          <QuoteLink
            className="mt-1 px-5 py-3 text-center"
            onClick={closeMenu}
          />
        </div>
      )}
    </header>
  );
}
