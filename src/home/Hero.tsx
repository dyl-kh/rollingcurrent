import { withBase } from "@/paths"
import QuoteLink from "@/components/QuoteLink";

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
          src="https://sarvelectrics.com.au/assets/img/hero.webp"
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
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-[#1c2b3a] leading-tight mb-5">
            Powering your
            <br />
            <span className="text-accent">Adventure</span>
          </h1>
          <p className="text-[#1c2b3a]/60 text-lg leading-relaxed mb-8 max-w-sm">
            Our mobile auto electrician designs and installs custom 12V systems
            for horse floats, caravans, motorhomes and 4WDs. We come to you
            in Geelong and throughout western and central Victoria.
          </p>
          <div className="flex flex-wrap gap-3">
            <QuoteLink href="#contact" className="px-6 py-3 duration-200">
              Get a Free Estimate
            </QuoteLink>
            <a
              href={withBase("/services")}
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
          <ul className="mt-8 max-w-sm space-y-2.5 border-t border-[#1c2b3a]/15 pt-5 text-sm font-medium text-[#1c2b3a]/80">
            {[
              "Fully qualified and insured",
              "Victron trained",
              "24/7 support on every build",
            ].map((benefit) => (
              <li key={benefit} className="flex items-center gap-3">
                <svg
                  aria-hidden="true"
                  className="size-4 shrink-0 text-accent"
                  viewBox="0 0 16 16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="m3 8 3 3 7-7" />
                </svg>
                {benefit}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
