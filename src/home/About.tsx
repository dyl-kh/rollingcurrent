import QuoteLink from "@/components/QuoteLink"

export default function About() {
  return (
    <section id="about" className="py-20 bg-foreground text-white">
      <div className="max-w-5xl mx-auto px-6 grid md:grid-cols-5 gap-10">
        <div className="md:col-span-2">
          <p className="text-orange-300 font-semibold mb-3">About us</p>
          <h2 className="font-display text-4xl font-bold mb-5 leading-tight">
            Hi, I’m Liam.
          </h2>
          <p className="text-white/80 text-xl leading-relaxed mb-7">
            I’m a fully qualified and insured auto electrician based in Geelong.
            I completed my Victron training on the Gold Coast.
          </p>
          <QuoteLink className="inline-block px-5 py-3" href="#contact">
            Talk to Liam
          </QuoteLink>
        </div>
        <div className="md:col-span-3 space-y-5 text-white/85 leading-relaxed">
          <p>
            My automotive journey began in diagnostics, working across all makes
            and models. After completing my apprenticeship, I decided to pursue
            what I was truly passionate about — custom off-grid builds.
          </p>
          <p>
            I’ve always loved the challenge of designing and building off-grid
            systems. I work closely with each client to create a setup tailored
            to their needs and how they plan to use it.
          </p>
          <p>
            Getting your vehicle to a workshop can take a whole day. That’s why
            we come to you.
          </p>
          <p>
            Every build comes with{" "}
            <strong className="text-white">24/7 support</strong>. We also offer
            remote monitoring for extra peace of mind. If you have a warranty
            issue, we work directly with our distributors to get you back on the
            road as quickly as possible.
          </p>
          <p>
            As the business grows, so will our services.{" "}
            <a
              href="#services"
              className="underline underline-offset-4 font-semibold text-orange-300"
            >
              See what we offer today.
            </a>
          </p>
        </div>
      </div>
    </section>
  )
}
