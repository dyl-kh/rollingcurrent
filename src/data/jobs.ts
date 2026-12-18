import horseFloat from "@/imports/horse-float.svg"

export type Job = {
  id: string
  title: string
  category: string
  vehicle: string
  summary: string
  details: string
  image: string
  reelUrl?: string
  youtubeUrl?: string
}

const img = (id: string) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1400&q=80`

export const JOBS: Job[] = [
  {
    id: "horse-float",
    title: "Horse float for event weekends",
    category: "Horse floats",
    vehicle: "Two-horse float",
    summary:
      "Power for early starts, overnight stays and packing up after dark at the showgrounds.",
    details:
      "A dedicated house battery runs the fridge, water pump and living area lights while the tow vehicle is disconnected. Fixed solar tops it up during the day. A DC-DC charger draws power through an Anderson plug on the drive home. Separate switches let you light the tack area without turning on every light in the float.",
    image: horseFloat,
  },
  {
    id: "wagon-dual-battery",
    title: "Wagon dual battery",
    category: "Dual Battery",
    vehicle: "4WD wagon",
    summary:
      "Lithium house battery and a DC-DC charger, so the fridge runs all night.",
    details:
      "200Ah lithium, a Victron DC-DC charger, and a fused fridge circuit. The starter battery stays isolated, so the wagon still fires after a cold night.",
    image: img("photo-1511527844068-006b95d162c2"),
  },
  {
    id: "pickup-light-bar",
    title: "Pickup light bar",
    category: "Lighting",
    vehicle: "4WD pickup",
    summary:
      "Light bar and driving lights on relays, switches, and proper fusing.",
    details:
      "LED light bar and driving lights on relays, switched from the cab. Each circuit is fused back at the battery and loomed clear of heat and moving parts.",
    image: img("photo-1559416523-140ddc3d238c"),
  },
  {
    id: "camper-solar",
    title: "Camper solar system",
    category: "Solar",
    vehicle: "Pop-top camper",
    summary: "Rooftop panels into a Victron MPPT, sized for days off the grid.",
    details:
      "Rooftop solar, a Victron MPPT, and a lithium bank sized for the fridge, lights, and a few cloudy days. It charges from the car while driving and from the panels once you are set up.",
    image: img("photo-1527786356703-4b100091cd2c"),
  },
  {
    id: "van-reverse-camera",
    title: "Touring van reverse camera",
    category: "Cameras",
    vehicle: "Touring van",
    summary:
      "Rear camera and monitor that stay live while you are manoeuvring.",
    details:
      "Camera at the rear, wired to a monitor up front. The picture comes on with reverse and can be left on while parking on a tight site.",
    image: img("photo-1469854523086-cc02fe5d8800"),
  },
  {
    id: "caravan-fitout",
    title: "Caravan 12V fitout",
    category: "Caravans",
    vehicle: "Touring caravan",
    summary: "Interior power, lighting, and an Anderson plug for the tow.",
    details:
      "House power and lighting in the van, plus an Anderson plug, electric brakes, and a breakaway battery on the tow. Wired so the caravan can sit on its own once you unhitch.",
    image: img("photo-1523987355523-c7b5b0dd90a7"),
  },
  {
    id: "wagon-house-battery",
    title: "Wagon house battery",
    category: "Dual Battery",
    vehicle: "4WD wagon",
    summary: "A second battery for weekends away, isolated from the starter.",
    details:
      "AGM house battery, DC-DC charging, and a cabin switch for the accessories. Cable runs are fused at the battery so a fault in the back cannot take the starter with it.",
    image: img("photo-1533473359331-0135ef1b58bf"),
  },
  {
    id: "camper-conversion",
    title: "Camper van electrics",
    category: "Fitouts",
    vehicle: "Camper van",
    summary:
      "Living electrics for a weekender: lights, USB, and a house battery.",
    details:
      "House battery, fused distribution, warm interior lighting, and USB through the living space. Laid out so the van can sit off-grid for a weekend without a generator.",
    image: img("photo-1561361513-2d000a50f0dc"),
  },
]
