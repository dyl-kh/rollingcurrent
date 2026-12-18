import { contact } from "@/data/contact"

export default function ContactDetails() {
  return (
    <div className="md:col-span-2 space-y-6">
      <div>
        <h3 className="font-display font-semibold text-xl mb-2">
          Contact Liam
        </h3>
        {contact.phone ? (
          <a className="block underline" href={`tel:${contact.phone}`}>
            {contact.phone}
          </a>
        ) : (
          <p className="text-foreground/60">Phone number coming soon</p>
        )}
        <a
          className="break-all underline underline-offset-4"
          href={`mailto:${contact.email}`}
        >
          {contact.email}
        </a>
      </div>
      <div>
        <h3 className="font-display font-semibold text-xl mb-2">
          Mobile installations
        </h3>
        <p>Geelong and regional western and central Victoria</p>
        <a className="underline underline-offset-4" href="#service-area">
          See the coverage map
        </a>
      </div>
      <div>
        <h3 className="font-display font-semibold text-xl mb-2">
          After your install
        </h3>
        <p>24/7 support on every build, with optional remote monitoring.</p>
      </div>
    </div>
  )
}
