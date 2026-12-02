/**
 * Image library. Representative photography from Unsplash (free licence).
 * Replace with your own installation photos for maximum trust — keep the keys,
 * swap the `src` (a local file in /public works too, e.g. "/projects/site-01.jpg").
 */
const u = (id: string) => `https://images.unsplash.com/${id}?auto=format&fit=crop&q=80`;

export const images = {
  /* ── COOLEX project photos (from the company profile) ── */
  projOpenPlan: { src: "/images/projects/office-open-plan-ducting.jpg", alt: "Open-plan office with exposed spiral ducting installed by COOLEX" },
  projCorridor: { src: "/images/projects/office-corridor-ducting.jpg", alt: "Office corridor with insulated supply ducting overhead" },
  projSpiral: { src: "/images/projects/office-spiral-ductwork.jpg", alt: "Large spiral ductwork across an open office ceiling" },
  projCaratlane: { src: "/images/projects/caratlane-store-cassette.jpg", alt: "CaratLane store reception with a ceiling cassette air conditioner" },
  projCassette: { src: "/images/projects/office-cassette-units.jpg", alt: "Ceiling cassette units in a commercial office" },
  projServices: { src: "/images/projects/office-exposed-services.jpg", alt: "Office with exposed ducting and cassette units" },

  vrvInstall: { src: "/images/projects/daikin-vrv-installation.jpg", alt: "COOLEX technicians installing a Daikin VRV S outdoor unit" },
  teamLifting: { src: "/images/projects/team-lifting-outdoor-unit.jpg", alt: "COOLEX team lifting an outdoor unit into position" },
  ductingCeiling: { src: "/images/projects/ducting-above-ceiling.jpg", alt: "Insulated ducting installed above a false ceiling" },
  fitoutCassettes: { src: "/images/projects/retail-fitout-cassettes.jpg", alt: "Cassette units installed during a retail store fit-out" },
  fitoutCeiling: { src: "/images/projects/retail-fitout-ceiling.jpg", alt: "Cassette unit fitted in a store ceiling during the fit-out" },
  clTwinCassettes: { src: "/images/projects/caratlane-twin-cassettes.jpg", alt: "CaratLane showroom with two ceiling cassette units" },
  clDisplayWall: { src: "/images/projects/caratlane-display-wall.jpg", alt: "CaratLane showroom display wall with ceiling cassette" },
  clShowroomWide: { src: "/images/projects/caratlane-showroom-wide.jpg", alt: "Wide view of a CaratLane showroom with cassette units" },
  clInterior: { src: "/images/projects/caratlane-store-interior.jpg", alt: "CaratLane store interior with a ceiling cassette" },
  clReception: { src: "/images/projects/caratlane-reception-cassette.jpg", alt: "CaratLane reception area with a ceiling cassette" },
  clCorner: { src: "/images/projects/caratlane-cassette-corner.jpg", alt: "CaratLane store corner with a ceiling cassette" },
  clCounters: { src: "/images/projects/caratlane-display-counters.jpg", alt: "CaratLane display counters under a cassette unit" },
  jewelleryStore: { src: "/images/projects/jewellery-store-cassettes.jpg", alt: "Jewellery showroom with ceiling cassette air conditioning" },
  jewelleryFloor: { src: "/images/projects/jewellery-store-floor.jpg", alt: "Jewellery showroom floor with cassette units overhead" },

  /* ── Representative photography (Unsplash) ── */
  heroBuilding: { src: u("photo-1470075801209-17f9ec0cada6"), alt: "Glass office tower at dusk" },
  heroInterior: { src: u("photo-1761330440311-16e160cad236"), alt: "Modern living room with a wall-mounted air conditioner" },

  technician: { src: u("photo-1758101755915-462eddc23f57"), alt: "Technician testing an electrical panel with a multimeter" },
  planning: { src: u("photo-1778074762022-c33cc42f79ae"), alt: "Engineers reviewing installation plans on a tablet" },
  rooftop: { src: u("photo-1642749776312-aa42ce20c9f5"), alt: "Engineers working on a commercial rooftop" },
  rooftop2: { src: u("photo-1705579605238-24a90c8799c5"), alt: "Engineer inspecting rooftop equipment" },
  thermostat: { src: u("photo-1770625467384-304e461ef1be"), alt: "Hand adjusting a digital thermostat" },
  ceilingWork: { src: u("photo-1785682118449-21da8825754d"), alt: "Installer on a lift fitting ceiling components" },

  wallSplit: { src: u("photo-1759772238012-9d5ad59ae637"), alt: "White split air conditioner mounted on a wall" },
  splitDisplay: { src: u("photo-1762341123870-d706f257a12e"), alt: "Indoor unit displaying 22 degrees" },
  outdoorRow: { src: u("photo-1776860154052-d91c90b25c59"), alt: "Row of industrial outdoor condensing units" },
  outdoorWall: { src: u("photo-1776860150250-757406c52438"), alt: "Three outdoor units mounted on a white wall" },
  outdoorGroup: { src: u("photo-1698479603408-1a66a6d9e80f"), alt: "Group of outdoor air conditioning units" },
  outdoorPanel: { src: u("photo-1667983453881-4992fe86ab1b"), alt: "Outdoor units on a grey panelled facade" },
  pipes: { src: u("photo-1615309662243-70f6df917b59"), alt: "Insulated metal pipework" },
  pipesBuilding: { src: u("photo-1635604866833-70844856de75"), alt: "Building facade with service pipework" },
  heatPump: { src: u("photo-1776860155275-eee24bfb1dee"), alt: "Modern house exterior with an outdoor unit" },

  livingWindow: { src: u("photo-1724582586529-62622e50c0b3"), alt: "Modern living room with a large window" },
  livingView: { src: u("photo-1758565811176-ccd94357a844"), alt: "Living room with large windows and a view" },
  livingSofas: { src: u("photo-1628744876497-eb30460be9f6"), alt: "Bright living room with grey sofas" },
  officeWarm: { src: u("photo-1768836180167-6d4a25c421b2"), alt: "Modern office space with warm lighting" },
  officeGlass: { src: u("photo-1497366754035-f200968a6e72"), alt: "Office corridor between glass partitions" },
  officeBright: { src: u("photo-1497366811353-6870744d04b2"), alt: "Open office meeting area" },
  hotelLobby: { src: u("photo-1758193783649-13371d7fb8dd"), alt: "Hotel lobby with reception desk" },
  lobbyStair: { src: u("photo-1759462692380-08be88ad26f1"), alt: "Commercial lobby with a feature staircase" },
  towerBlue: { src: u("photo-1576731753569-3e93a228048c"), alt: "Corner of a glass office building against a blue sky" },
  towers: { src: u("photo-1486406146926-c627a92ad1ab"), alt: "High-rise commercial buildings" },
  glassAtrium: { src: u("photo-1531972111231-7482a960e109"), alt: "Glass building interior in daylight" },
} as const;

export type ImageKey = keyof typeof images;
