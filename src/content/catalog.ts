import type { ImageKey } from "./images";
import type { IconKey } from "@/components/ui/Icon";

/**
 * COOLEX content, taken from the company profile (Coolex_Profile_Presentation.pdf).
 * Nothing here is invented: where the brochure is silent, the item is left out.
 */

/* ───────────── Products (Daikin range shown in the brochure) ───────────── */

export type ProductKind = "vrv" | "cassette" | "ductable" | "ahu" | "split" | "window" | "tower" | "commercial";

export type Product = {
  kind: ProductKind;
  name: string;
  summary: string;
  /** Short description of the system type (shown where capacity used to be). */
  type: string;
  bestFor: string;
  highlights: string[];
};

export const products: Product[] = [
  {
    kind: "vrv",
    name: "Daikin VRV Systems",
    summary: "One compact outdoor unit serves many indoor units, adjusting refrigerant flow to what each room actually needs. Individual room control with excellent part-load efficiency.",
    type: "Variable refrigerant volume",
    bestFor: "Offices, banks, hotels, premium residences",
    highlights: ["Individual room control", "Efficient at part load", "Compact outdoor plant"],
  },
  {
    kind: "cassette",
    name: "Ceiling Cassette Units",
    summary: "Mounted flush in the false ceiling with multi-directional air flow, cassettes cool open areas evenly and keep walls free for interiors.",
    type: "Ceiling-mounted indoor unit",
    bestFor: "Offices, retail stores, showrooms, clinics",
    highlights: ["Even air distribution", "Concealed in the ceiling", "Suits open floor plans"],
  },
  {
    kind: "ductable",
    name: "Ductable Units",
    summary: "A concealed unit that feeds several spaces through ducts and grilles. Central-AC comfort with nothing visible in the room but a discreet grille.",
    type: "Concealed ducted unit",
    bestFor: "Villas, office floors, showrooms",
    highlights: ["Fully concealed", "Several rooms from one unit", "Fresh-air integration"],
  },
  {
    kind: "ahu",
    name: "Air Handling Units (AHU)",
    summary: "Air handling units, including chilled water AHUs, condition, filter and circulate air for big floors and specialised spaces through the building's ducting.",
    type: "Central / chilled water",
    bestFor: "Large commercial floors, labs, healthcare",
    highlights: ["Filtration and fresh air", "Large air volumes", "Ducted distribution"],
  },
  {
    kind: "split",
    name: "Split ACs",
    summary: "A slim indoor unit with the compressor outside. Quiet, efficient inverter models for bedrooms, living rooms and cabins.",
    type: "Wall-mounted split",
    bestFor: "Bedrooms, living rooms, cabins",
    highlights: ["Inverter models", "Low indoor noise", "Heat pump options"],
  },
  {
    kind: "tower",
    name: "Tower ACs",
    summary: "Floor-standing units for large rooms and halls that need fast cooling without ceiling or wall work.",
    type: "Floor-standing",
    bestFor: "Halls, shops, banquet spaces",
    highlights: ["Long air throw", "No ceiling work", "High capacity"],
  },
];

/** Shown with the product range. */
export const brandNote = "Authorised Daikin dealer. We also supply and install other leading air conditioning brands.";

/* ───────────── Projects ───────────── */

export type ProjectCategory = "Banking" | "Retail" | "Commercial";

export type Project = {
  title: string;
  category: ProjectCategory;
  year?: string;
  location?: string;
  detail: string;
  scope?: string;
  image?: ImageKey;
};

/** Named projects from the brochure's milestones and photos. */
export const featuredProjects: Project[] = [
  { title: "Unity Small Finance Bank", category: "Banking", year: "2024", location: "Rupa Renaissance, Turbhe", detail: "Air conditioning for a 25,000 sq ft area.", scope: "Chilled water air handling units with chilled water cassettes: supply, installation, testing and commissioning." },
  { title: "BNM Jewellers", category: "Retail", year: "2026", detail: "Design-and-build project with a 360 HP air conditioning installation.", scope: "17 TR ductable units: supply, installation, testing and commissioning." },
  { title: "CaratLane stores", category: "Retail", detail: "Ceiling cassette air conditioning for CaratLane jewellery showrooms, from fit-out to finished store.", image: "clTwinCassettes" },
];

/** Real project photographs from the brochure ("Glimpse of our projects"). */
export const projectPhotos: { image: ImageKey; caption: string; cat: "Retail" | "Offices" | "On site" }[] = [
  { image: "clTwinCassettes", caption: "CaratLane showroom, twin ceiling cassettes", cat: "Retail" },
  { image: "vrvInstall", caption: "Daikin VRV S outdoor unit installation", cat: "On site" },
  { image: "projOpenPlan", caption: "Open-plan office with exposed spiral ducting", cat: "Offices" },
  { image: "clDisplayWall", caption: "CaratLane showroom display wall", cat: "Retail" },
  { image: "jewelleryStore", caption: "Jewellery showroom with cassette units", cat: "Retail" },
  { image: "ductingCeiling", caption: "Insulated ducting above the false ceiling", cat: "On site" },
  { image: "clShowroomWide", caption: "CaratLane showroom, wide view", cat: "Retail" },
  { image: "teamLifting", caption: "Our team lifting an outdoor unit", cat: "On site" },
  { image: "projCorridor", caption: "Office corridor ducting", cat: "Offices" },
  { image: "clInterior", caption: "CaratLane store interior", cat: "Retail" },
  { image: "fitoutCassettes", caption: "Cassettes installed during a store fit-out", cat: "On site" },
  { image: "jewelleryFloor", caption: "Jewellery showroom floor", cat: "Retail" },
  { image: "projCassette", caption: "Cassette units across an office floor", cat: "Offices" },
  { image: "clReception", caption: "CaratLane reception, ceiling cassette", cat: "Retail" },
  { image: "fitoutCeiling", caption: "Ceiling cassette during fit-out", cat: "On site" },
  { image: "projSpiral", caption: "Spiral ductwork over workstations", cat: "Offices" },
  { image: "clCorner", caption: "CaratLane store corner", cat: "Retail" },
  { image: "projServices", caption: "Exposed ducting and cassette units", cat: "Offices" },
  { image: "clCounters", caption: "CaratLane display counters", cat: "Retail" },
  { image: "projCaratlane", caption: "CaratLane store reception", cat: "Retail" },
];

/* ───────────── Figures (all from the brochure) ───────────── */
export type Stat = { label: string; value: number; suffix?: string; prefix?: string };

export const stats = (years: number | null): Stat[] => [
  ...(years ? [{ label: "Years as a Daikin dealer (since 2009)", value: years, suffix: "+" }] : []),
  { label: "Air conditioning units installed", value: 2500, suffix: "+" },
];

/* ───────────── Milestones ───────────── */
export const milestones = [
  { year: "2009", title: "COOLEX founded", body: "Founded as a Daikin air conditioning dealer, delivering quality cooling and excellence in every project." },
  { year: "2009–26", title: "2,500+ units installed", body: "Reliable, efficient cooling across residential, commercial and industrial sectors." },
  { year: "2024", title: "Unity Small Finance Bank", body: "Chilled water AHU and cassette system for a 25,000 sq ft area at Rupa Renaissance, Turbhe." },
  { year: "2026", title: "BNM Jewellers", body: "Design-and-build with 17 TR ductable units, a 360 HP air conditioning installation." },
];

/* ───────────── Industries served ───────────── */
export const industries: { title: string; body: string; icon: IconKey; proof?: string }[] = [
  { title: "Residential", body: "Apartments, villas and premium homes, with customised systems for luxury residences.", icon: "home" },
  { title: "Retail", body: "Stores, showrooms and jewellery outlets where comfort and interiors both matter.", icon: "store", proof: "BNM Jewellers and CaratLane stores" },
  { title: "Banking", body: "Bank branches and offices.", icon: "landmark", proof: "Unity Small Finance Bank, 25,000 sq ft" },
  { title: "Healthcare & labs", body: "Medical and laboratory spaces that need dependable climate control.", icon: "flask" },
  { title: "Industrial", body: "Factories and industrial facilities with demanding cooling loads.", icon: "factory" },
  { title: "Corporate offices", body: "Open-plan floors with ducted, cassette and VRV systems.", icon: "building" },
];

/* ───────────── Testimonials ─────────────
 * Not used on the site (COOLEX decision). The section stays hidden while this list is empty.
 */
export type Testimonial = { quote: string; name: string; role: string; rating: number };
export const testimonials: Testimonial[] = [];

/* ───────────── Why choose us (from the brochure's positioning) ───────────── */
export const reasons: { title: string; body: string; icon: IconKey }[] = [
  { title: "Authorised Daikin dealer", body: "Genuine Daikin equipment, plus other leading brands when they suit the job better.", icon: "badge" },
  { title: "Since 2009", body: "Over 2,500 air conditioning units installed across homes, businesses and industry.", icon: "clock" },
  { title: "Complex projects delivered", body: "From a 25,000 sq ft bank to a 360 HP design-and-build for a jewellery brand.", icon: "layers" },
  { title: "Energy-efficient systems", body: "Advanced, efficient cooling and heating chosen for comfort and lower running costs.", icon: "wind" },
  { title: "Customised solutions", body: "Systems designed around the space, including premium residences and specialised spaces.", icon: "sliders" },
  { title: "Long-term support", body: "Annual maintenance contracts and post-installation support after handover.", icon: "headset" },
  { title: "PAN India service", body: "Based in Mumbai, delivering projects across India.", icon: "map" },
];

/* ───────────── Process (a real sequence) ───────────── */
export const process = [
  { title: "Site survey", body: "We visit, measure the space and understand how it's used." },
  { title: "Proposal", body: "A recommendation from Daikin or other leading brands, with an itemised quote." },
  { title: "Installation", body: "Scheduled, supervised work with clean piping, ducting and wiring." },
  { title: "Commissioning", body: "Testing, then a walkthrough of the controls before handover." },
  { title: "Ongoing care", body: "AMC and post-installation support for the life of the system." },
];

/* ───────────── Mission & vision (verbatim from the brochure) ───────────── */
export const mission =
  "To provide top-quality air conditioning products and services, ensuring customer satisfaction and environmental responsibility.";
export const vision =
  "To lead in delivering innovative and sustainable air conditioning solutions that enhance comfort and efficiency.";
