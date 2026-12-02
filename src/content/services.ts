import type { ImageKey } from "./images";

/**
 * COOLEX services: the six in the company profile, plus four confirmed by COOLEX.
 * Copy describes how each service is carried out; it makes no claims
 * (warranty periods, response times, prices) that the company hasn't confirmed.
 */

export type IconName =
  | "home" | "building" | "wrench" | "network" | "wind" | "layers"
  | "calendar" | "gauge" | "fan" | "refresh" | "sliders" | "headset";

export type Service = {
  slug: string;
  title: string;
  short: string;
  intro: string;
  icon: IconName;
  image: ImageKey;
  segment: "Projects" | "Care";
  includes: string[];
  idealFor: string[];
  faqs: { q: string; a: string }[];
};

export const services: Service[] = [
  {
    slug: "professional-installation",
    title: "Professional Installation",
    short: "Systems sized for the space and installed to manufacturer standards, from a single room to a full building.",
    intro:
      "A system only performs as well as it is installed. We survey the site, recommend the right Daikin equipment for the load and layout, and install it with correct piping, drainage and electrical work, then commission it before handover.",
    icon: "building",
    image: "vrvInstall",
    segment: "Projects",
    includes: [
      "Site survey and heat-load assessment",
      "Equipment recommendation from Daikin and other leading brands",
      "Refrigerant piping, insulation, drainage and electrical connections",
      "Ducting and grilles for ducted systems",
      "Testing, commissioning and a walkthrough of the controls",
    ],
    idealFor: ["Homes and premium residences", "Offices, retail stores and showrooms", "Banks, clinics, labs and industrial sites"],
    faqs: [
      { q: "Do you visit the site before quoting?", a: "Yes. A survey lets us size the system correctly and plan pipe routes, unit positions and power requirements before we quote." },
      { q: "Can work be planned around business hours?", a: "For commercial premises we agree a schedule with you in advance so installation causes as little disruption as possible." },
    ],
  },
  {
    slug: "annual-maintenance-contracts",
    title: "Annual Maintenance Contracts (AMC)",
    short: "Scheduled preventive service that keeps your systems efficient and turns breakdowns into planned visits.",
    intro:
      "An AMC keeps equipment running efficiently, extends its working life and gives you one point of contact for every unit you own. We agree a visit schedule that suits how hard your systems work.",
    icon: "calendar",
    image: "projCassette",
    segment: "Care",
    includes: [
      "Scheduled preventive maintenance visits",
      "Cleaning of filters, coils, blowers and drain lines",
      "Electrical and refrigerant pressure checks",
      "Service record for every unit under contract",
      "Priority attention for breakdown calls from AMC customers",
    ],
    idealFor: ["Homes with several units", "Offices and retail chains", "Facilities that can't afford downtime"],
    faqs: [
      { q: "Comprehensive or non-comprehensive?", a: "A non-comprehensive AMC covers service and labour. A comprehensive AMC also covers most spare parts. We'll explain what each includes for your equipment before you choose." },
      { q: "Can you take over maintenance of units you didn't install?", a: "Yes. We inspect the existing equipment first and tell you about anything that needs attention before the contract starts." },
    ],
  },
  {
    slug: "repairs-troubleshooting",
    title: "Repairs & Troubleshooting",
    short: "Diagnosis of the real cause behind weak cooling, leaks, noise, tripping or error codes, and a repair that lasts.",
    intro:
      "Most faults give early signs: weak cooling, water leaks, unusual noise or an error code. Our technicians find the cause, explain the repair and its cost before starting, and test the system once it's fixed.",
    icon: "wrench",
    image: "fitoutCeiling",
    segment: "Care",
    includes: [
      "Fault diagnosis for cooling, electrical and refrigerant problems",
      "Repair or replacement of failed components",
      "Leak detection and refrigerant charging to specification",
      "Estimate shared before any part is replaced",
      "Performance check after the repair",
    ],
    idealFor: ["Split, tower, cassette, ductable and VRV systems", "Daikin and other leading brands", "Homes and businesses"],
    faqs: [
      { q: "What should I tell you when I call?", a: "The type of unit, what it's doing (or not doing) and any error code on the display. A photo of the unit's label on WhatsApp helps us bring the right parts." },
    ],
  },
  {
    slug: "upgrades-replacements",
    title: "Upgrades & Replacements",
    short: "Replace ageing or inefficient equipment with current, energy-efficient technology, planned around your existing installation.",
    intro:
      "Older systems cost more to run and fail more often. We assess what you have, recommend whether to repair, upgrade or replace, and reuse existing piping or ducting where it is safe and sensible to do so.",
    icon: "refresh",
    image: "teamLifting",
    segment: "Projects",
    includes: [
      "Assessment of the existing system and its condition",
      "Repair, upgrade or replace recommendation with reasons",
      "Selection of energy-efficient replacement equipment",
      "Removal of old units and refrigerant recovery",
      "Installation, commissioning and handover",
    ],
    idealFor: ["Systems that are old or frequently breaking down", "Renovations and fit-outs", "Moving to inverter or VRV technology"],
    faqs: [
      { q: "Can existing copper piping be reused?", a: "Sometimes. It depends on its size, condition and the refrigerant the new system uses. We check before recommending it." },
    ],
  },
  {
    slug: "customised-solutions",
    title: "Customised Solutions",
    short: "Design-and-build air conditioning for projects that need more than a standard unit: large floors, retail, labs and luxury homes.",
    intro:
      "Every building is different. For larger or more demanding projects we design the system around the space, from VRV and ducted systems to air handling units, and deliver it as a single design-and-build package.",
    icon: "sliders",
    image: "jewelleryStore",
    segment: "Projects",
    includes: [
      "Requirement study and load calculation",
      "System design: VRV, ductable, cassette or AHU-based",
      "Ducting and air distribution planning",
      "Coordination with interior, electrical and civil teams",
      "Design-and-build delivery with commissioning",
    ],
    idealFor: ["Corporate offices and banks", "Retail stores and jewellery showrooms", "Healthcare, labs and premium residences"],
    faqs: [
      { q: "Do you handle design-and-build projects?", a: "Yes. For BNM Jewellers we delivered a design-and-build project with 17 TR ductable units: supply, installation, testing and commissioning." },
    ],
  },
  {
    slug: "post-installation-support",
    title: "Post-Installation Support",
    short: "Help that continues after handover: warranty assistance, servicing and a team that knows your system.",
    intro:
      "Our relationship doesn't end at commissioning. We stay available for questions, warranty assistance and servicing, and because we installed the system we already know how it's set up.",
    icon: "headset",
    image: "thermostat",
    segment: "Care",
    includes: [
      "Handover walkthrough of controls and settings",
      "Assistance with manufacturer warranty claims",
      "Follow-up service visits",
      "Advice on efficient operation",
      "Easy upgrade to an annual maintenance contract",
    ],
    idealFor: ["Every COOLEX installation", "Homeowners new to VRV or ducted systems", "Facility teams"],
    faqs: [
      { q: "Who do I contact after installation?", a: "Call or WhatsApp our team on the numbers on the Contact page. We keep a record of your installation so we can help quickly." },
    ],
  },
  {
    slug: "central-air-conditioning",
    title: "Central AC & Chilled Water Systems",
    short: "Chilled water plants, air handling units and central systems for large floors and whole buildings.",
    intro:
      "Large spaces need a central approach. We supply, install, test and commission chilled water air handling units, chilled water cassettes and other central systems, as we did for Unity Small Finance Bank at Rupa Renaissance, Turbhe.",
    icon: "wind",
    image: "projOpenPlan",
    segment: "Projects",
    includes: [
      "System selection for the building and its load",
      "Chilled water air handling units and fan coil or cassette units",
      "Chilled water piping, insulation and valves",
      "Supply and return ducting with grilles and diffusers",
      "Testing, balancing and commissioning",
    ],
    idealFor: ["Banks and corporate offices", "Large retail and commercial floors", "Healthcare and lab facilities"],
    faqs: [
      { q: "Do you handle supply as well as installation?", a: "Yes. For central and chilled water projects we handle supply, installation, testing and commissioning." },
    ],
  },
  {
    slug: "ducting-ventilation",
    title: "Ducting & Ventilation",
    short: "Supply and return ducting, fresh-air and exhaust systems, fabricated and installed for quiet, even airflow.",
    intro:
      "Good ducting is quiet, leak-free and balanced. We install supply, return, fresh-air and exhaust ductwork for ductable, AHU and central systems, and balance the system so every space gets its share of air.",
    icon: "fan",
    image: "ductingCeiling",
    segment: "Projects",
    includes: [
      "Rectangular and spiral ductwork",
      "Fresh-air and exhaust systems",
      "Thermal and acoustic insulation",
      "Grilles, diffusers and volume control dampers",
      "Airflow checks and balancing",
    ],
    idealFor: ["Open-plan offices", "Retail stores and showrooms", "Kitchens, basements and service areas"],
    faqs: [
      { q: "Can existing ducting be modified during a renovation?", a: "Yes. We survey the existing ducting and re-route or resize it to suit the new layout." },
    ],
  },
  {
    slug: "ac-gas-refilling",
    title: "AC Gas Refilling",
    short: "Leak detection and repair first, then a correct refrigerant charge to the manufacturer's specification.",
    intro:
      "Refrigerant doesn't get used up: if it's low, there is a leak. We find and fix the leak, pressure-test and vacuum the system, then charge the correct refrigerant to the manufacturer's specification.",
    icon: "gauge",
    image: "outdoorPanel",
    segment: "Care",
    includes: [
      "Leak detection on joints, coils and valves",
      "Leak repair and brazing",
      "Pressure testing and vacuuming",
      "Refrigerant charging to specification",
      "Cooling performance check",
    ],
    idealFor: ["Weak or no cooling", "Ice forming on pipes", "Outdoor unit running without cooling"],
    faqs: [
      { q: "How do I know if my AC needs gas?", a: "Common signs are weak cooling, frost on the copper pipe or an outdoor unit that runs without cooling the room. A technician confirms it with a pressure reading." },
    ],
  },
  {
    slug: "heating-solutions",
    title: "Heating Solutions",
    short: "Heat pump air conditioners that cool in summer and heat when it's cold, from one efficient system.",
    intro:
      "Many modern air conditioners and VRV systems can also heat. We recommend and install heat pump systems where year-round comfort is needed, so one system handles both cooling and heating.",
    icon: "home",
    image: "heroInterior",
    segment: "Projects",
    includes: [
      "Assessment of heating and cooling needs",
      "Heat pump split and VRV system selection",
      "Installation and commissioning",
      "Controls setup for heating and cooling modes",
      "Maintenance under AMC",
    ],
    idealFor: ["Homes in cooler regions", "Hotels and guest rooms", "Offices that need year-round comfort"],
    faqs: [
      { q: "Is a heat pump AC efficient for heating?", a: "Heat pumps move heat rather than generating it, which makes them an efficient way to heat many spaces. We'll advise whether it suits yours." },
    ],
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
