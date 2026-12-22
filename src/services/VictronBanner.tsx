import { withBase } from "@/paths"
import victronLogo from "@/imports/victron-logo.svg"

export default function VictronBanner() {
  return (
    <div className="mt-10 rounded-lg border border-[#1B72BE]/20 bg-[#1B72BE]/5 p-6 flex flex-col sm:flex-row items-center justify-between gap-5">
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5">
        <img
          src={victronLogo}
          alt="Victron Energy"
          className="h-10 w-auto shrink-0"
        />
        <div className="border-l border-[#1B72BE]/20 pl-5">
          <p className="font-display text-sm font-bold text-[#1B72BE]">
            Victron-trained auto electrician
          </p>
          <p className="text-sm text-[#1c2b3a]/55 mt-0.5">
            We design and install complete Victron Energy power systems — from a
            single DC-DC charger to a full solar, battery, and inverter setup
            for your camper or motorhome.
          </p>
        </div>
      </div>
      <a
        href={withBase("/#contact")}
        className="font-display shrink-0 px-5 py-2.5 rounded border border-[#1B72BE] text-[#1B72BE] text-sm font-semibold hover:bg-[#1B72BE] hover:text-white transition-all duration-200 whitespace-nowrap"
      >
        Get an Estimate
      </a>
    </div>
  )
}
