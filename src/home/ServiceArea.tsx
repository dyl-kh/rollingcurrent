import { contact } from "@/data/contact";
import QuoteLink from "@/components/QuoteLink";

const locations = [
  { name: "Warrnambool", x: 68, y: 255, dx: -44, dy: -16 },
  { name: "Ballarat", x: 255, y: 120, dx: -32, dy: -17 },
  { name: "Macedon Ranges", x: 384, y: 58, dx: -96, dy: -17 },
  { name: "Surf Coast", x: 326, y: 255, dx: -104, dy: 6 },
  { name: "Bellarine", x: 382, y: 224, dx: 13, dy: 7 },
];

function CoverageMap() {
  return (
    <figure>
      <svg
        viewBox="0 0 500 350"
        role="img"
        aria-label="Indicative coverage from Geelong to the Bellarine, Surf Coast, Warrnambool, Ballarat and Macedon Ranges"
        className="rounded-xl w-full bg-[#d4e7ec] font-display"
      >
        <path
          fill="#ede7d9"
          d="M0 0H500V128L462 135 433 164 405 172 375 197 350 204 403 213 412 227 365 240 323 271 272 289 250 333 219 324 196 294 131 284 70 264 0 285Z"
        />
        <path
          fill="#c9d9bc"
          stroke="#75956b"
          strokeWidth="2"
          strokeDasharray="5 4"
          d="M24 250Q45 160 172 122L231 84 370 26Q428 25 402 75L331 133 355 197 344 204 395 216 399 227 361 237 321 266 272 285 225 302 196 288 125 278 70 261Z"
        />
        <g
          fill="none"
          stroke="white"
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M68 255L143 224 224 233 296 207 342 207 382 224M326 255L342 207 295 171 255 120 317 85 384 58" />
        </g>
        <g fill="#1c2b3a" fontSize="18" fontWeight="600">
          {locations.map(({ name, x, y, dx, dy }) => (
            <g key={name} transform={`translate(${x} ${y})`}>
              <circle r="6" stroke="white" strokeWidth="2" />
              <text x={dx} y={dy}>
                {name}
              </text>
            </g>
          ))}
          <circle
            cx="342"
            cy="207"
            r="10"
            stroke="white"
            strokeWidth="3"
            className="fill-accent"
          />
          <text x="318" y="196" textAnchor="end" fontSize="22" fontWeight="700">
            Geelong
          </text>
        </g>
        <g fill="#6a6257" fontSize="15">
          <circle cx="391" cy="121" r="3" />
          <text x="400" y="126">
            Melton
          </text>
          <circle cx="382" cy="165" r="3" />
          <text x="391" y="170">
            Werribee
          </text>
        </g>
        <text
          x="376"
          y="310"
          fill="#507c8a"
          fontSize="14"
          letterSpacing="2"
          textAnchor="middle"
        >
          BASS STRAIT
        </text>
      </svg>
      <figcaption className="mt-3 text-sm text-foreground/70">
        Green shows indicative mobile coverage. Map is not to scale.
      </figcaption>
    </figure>
  );
}

export default function ServiceArea() {
  return (
    <section id="service-area" className="bg-background py-20">
      <div className="max-w-5xl mx-auto px-6 grid md:grid-cols-2 gap-10 items-center">
        <div>
          <p className="text-accent text-sm font-semibold mb-3">Service area</p>
          <h2 className="font-display text-4xl font-bold mb-5">
            Based in Geelong. We come to you.
          </h2>
          <div className="space-y-4 text-foreground/80 leading-relaxed">
            <p>
              We cover all of Geelong, the Bellarine Peninsula and the Surf
              Coast. We also travel across western and central Victoria to
              Ballarat, Warrnambool, the Macedon Ranges and surrounding regional
              areas.
            </p>
            <p>
              Outside our listed service areas? Contact Liam to discuss how we
              may be able to assist.
            </p>
          </div>
          <QuoteLink
            className="inline-block mt-6 px-5 py-3"
            href={contact.phone ? `tel:${contact.phone}` : "#contact"}
          >
            {contact.phone ? "Call Liam" : "Unsure? Get in Contact"}
          </QuoteLink>
        </div>
        <CoverageMap />
      </div>
    </section>
  );
}
