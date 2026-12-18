import QuoteLink from "@/components/QuoteLink"

export default function Hero() {
  return (
    <section className="relative min-h-[85svh] flex items-center bg-[#faf7f2] overflow-hidden">
      {/* Subtle warm texture shape */}
      <div
        className="absolute right-0 top-0 bottom-0 w-1/2 hidden md:block"
        style={{
          background: "linear-gradient(135deg, #f4ede0 0%, #eedfc8 100%)",
        }}
      />
      <div className="absolute right-0 top-0 bottom-0 w-1/2 hidden md:block overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=900&fit=crop&auto=format"
          alt=""
          className="w-full h-full object-cover opacity-60"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to right, #faf7f2 0%, transparent 30%)",
          }}
        />
      </div>

      <div className="relative max-w-5xl mx-auto px-6 pt-28 pb-20 w-full grid md:grid-cols-2 gap-12 items-center">
        <div>
          <div
            className="inline-block px-3 py-1 rounded-full text-xs font-semibold mb-6"
            style={{ background: "#f0ebe2", color: "#e04a1a" }}
          >
            Geelong · Mobile auto electrician
          </div>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-[#1c2b3a] leading-tight mb-5">
            Off-grid power.
            <br />
            Installed
            <br />
            <span style={{ color: "#e04a1a" }}>where you are.</span>
          </h1>
          <p className="text-[#1c2b3a]/60 text-lg leading-relaxed mb-8 max-w-sm">
            Custom 12V systems for horse floats, caravans, motorhomes and 4WDs.
            We come to you across Geelong and the towns of western and central
            Victoria.
          </p>
          <div className="flex flex-wrap gap-3">
            <QuoteLink href="#contact" className="px-6 py-3 duration-200">
              Get a Free Quote
            </QuoteLink>
            <a
              href="#services"
              className="font-display px-6 py-3 rounded border border-[#1c2b3a]/20 text-[#1c2b3a]/70 font-semibold hover:border-[#1c2b3a]/40 hover:text-[#1c2b3a] transition-colors duration-200 text-sm"
            >
              See Our Services
            </a>
          </div>

          <a
            href="#service-area"
            className="inline-block mt-5 font-semibold underline underline-offset-4"
          >
            Check our service area
          </a>
          {/* Trust bar */}
          <div className="mt-12 flex flex-wrap gap-6">
            {[
              { text: "Qualified and insured", dot: "#e04a1a" },
              { text: "24/7 support on every build", dot: "#1878c8" },
              { text: "Victron trained", dot: "#8ac43c" },
            ].map((t) => (
              <span
                key={t.text}
                className="flex items-center gap-2 text-sm text-[#1c2b3a]/50"
              >
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <circle
                    cx="7"
                    cy="7"
                    r="6"
                    stroke={t.dot}
                    strokeWidth="1.4"
                  />
                  <path
                    d="M4.5 7l2 2 3-3"
                    stroke={t.dot}
                    strokeWidth="1.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                {t.text}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
