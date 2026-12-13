export type WatchCategory = "All" | "Skeleton" | "Chronograph" | "Moonphase" | "GMT";

export interface Watch {
  id: string;
  reference: string;
  name: string;
  subtitle: string;
  category: Exclude<WatchCategory, "All">;
  priceInr: number;
  image: string;
  edition: string;
  badge?: string;
  description: string;
  specs: {
    caliber: string;
    caseMaterial: string;
    diameter: string;
    thickness: string;
    powerReserve: string;
    waterResistance: string;
    crystal: string;
    strap: string;
  };
}

export interface AssemblyStage {
  step: number;
  id: string;
  title: string;
  subtitle: string;
  tolerance: string;
  material: string;
  description: string;
  craftDetail: string;
  assemblyTarget: number;
}

export const WATCHES: Watch[] = [
  {
    id: "suryavanshi-skeleton",
    reference: "VJ-01-SK",
    name: "Suryavanshi Openworked",
    subtitle: "Hand-Beveled Skeleton Caliber",
    category: "Skeleton",
    priceInr: 245000,
    image: "/images/hero-watch.jpg",
    edition: "Numbered Edition · 150 Pieces",
    badge: "FLAGSHIP",
    description:
      "An architectural openworked timepiece revealing the rhythmic pulse of our twin-barrel Caliber VJ-01 inside a satin-brushed obsidian titanium chassis crowned with a champagne-gold bezel.",
    specs: {
      caliber: "In-House Caliber VJ-01 Manual/Auto",
      caseMaterial: "Grade 5 Obsidian Titanium & 18k Champagne Gold Bezel",
      diameter: "41.0 mm",
      thickness: "10.6 mm",
      powerReserve: "72 Hours (Twin Barrel)",
      waterResistance: "5 ATM / 50 Meters",
      crystal: "Box-Domed Sapphire, Dual AR Coating",
      strap: "Hand-Stitched Full-Grain Obsidian Calfskin",
    },
  },
  {
    id: "deccan-chronograph",
    reference: "VJ-04-CH",
    name: "Deccan Tri-Compax",
    subtitle: "Column-Wheel Mechanical Chronograph",
    category: "Chronograph",
    priceInr: 168000,
    image: "/images/chronograph-watch.jpg",
    edition: "Annual Allocation · 300 Pieces",
    badge: "COLLECTOR FAVOURITE",
    description:
      "Engineered around a crisp column-wheel clutch mechanism, pairing a midnight-indigo sunray guilloché dial and champagne sub-registers with an engraved steel tachymeter bezel.",
    specs: {
      caliber: "Caliber VJ-04 Column-Wheel Chronograph",
      caseMaterial: "316L Surgical Stainless Steel",
      diameter: "40.0 mm",
      thickness: "11.8 mm",
      powerReserve: "60 Hours",
      waterResistance: "10 ATM / 100 Meters",
      crystal: "Sapphire Box Crystal, Inner AR",
      strap: "Espresso Vegetable-Tanned Leather",
    },
  },
  {
    id: "chandra-moonphase",
    reference: "VJ-02-MP",
    name: "Chandra Astronomical",
    subtitle: "122-Year Precision Moonphase",
    category: "Moonphase",
    priceInr: 195000,
    image: "/images/moonphase-watch.jpg",
    edition: "Atelier Series · 200 Pieces",
    badge: "HERITAGE DRESS",
    description:
      "Honouring India's lunar astronomical heritage. A solid champagne-gold case frames a silver-cream engine-turned guilloché dial with an aventurine-blue lunar disc accurate to one day in 122 years.",
    specs: {
      caliber: "Ultra-Thin Caliber VJ-02M Automatic",
      caseMaterial: "Brushed & Polished 18k Champagne Gold",
      diameter: "39.0 mm",
      thickness: "8.4 mm",
      powerReserve: "48 Hours",
      waterResistance: "3 ATM / 30 Meters",
      crystal: "Domed Sapphire Front & Exhibition Back",
      strap: "Matte Onyx Alligator-Grain Leather",
    },
  },
  {
    id: "horizon-gmt",
    reference: "VJ-07-GM",
    name: "Meridian Traveller GMT",
    subtitle: "True-Jumping Dual-Time Automatic",
    category: "GMT",
    priceInr: 138000,
    image: "/images/gmt-watch.jpg",
    edition: "Core Collection",
    description:
      "Built for transcontinental journeys from Mumbai to Geneva. Features an independent jumping local hour hand, bi-color ceramic 24-hour bezel, and ultra-lightweight brushed titanium bracelet.",
    specs: {
      caliber: "Caliber VJ-07 True GMT Automatic",
      caseMaterial: "Grade 2 Satin Titanium & Ceramic Bezel",
      diameter: "40.5 mm",
      thickness: "11.2 mm",
      powerReserve: "70 Hours",
      waterResistance: "15 ATM / 150 Meters",
      crystal: "Flat Sapphire with Cyclops-Free AR",
      strap: "Integrated Brushed Titanium Bracelet",
    },
  },
];

export const ASSEMBLY_STAGES: AssemblyStage[] = [
  {
    step: 1,
    id: "caseback",
    title: "Exhibition Sapphire Caseback",
    subtitle: "Base Sealing & Inspection Architecture",
    tolerance: "±0.005 mm",
    material: "Grade 5 Titanium + Viton O-Ring",
    description:
      "Every Vajra begins from the rear seal—six micro-torqued case screws compress a chemical-resistant Viton gasket against a scratch-proof sapphire window.",
    craftDetail: "Pressure-tested across wet and dry chambers up to 10 bar.",
    assemblyTarget: 16,
  },
  {
    step: 2,
    id: "case",
    title: "CNC-Milled Monobloc Case",
    subtitle: "42 Machining Operations From Solid Billet",
    tolerance: "±0.008 mm",
    material: "Grade 5 Titanium / 316L Steel",
    description:
      "Milled from a single aerospace-grade ingot, the mid-case carries hollowed lug recesses and hand-lapped chamfer lines that catch low studio light.",
    craftDetail: "14 hours of hand satin-brushing and Zaratsu-inspired bevel polishing.",
    assemblyTarget: 33,
  },
  {
    step: 3,
    id: "movement",
    title: "In-House Caliber VJ-01 Heart",
    subtitle: "284 Hand-Finished Mechanical Parts",
    tolerance: "-2 / +4 sec/day",
    material: "German Silver Bridges & 29 Ruby Jewels",
    description:
      "The mechanical soul: twin mainspring barrels feed a 4 Hz free-sprung balance wheel, reducing friction across 29 synthetic corundum ruby bearings.",
    craftDetail: "Regulated in 5 positions over 14 days at our Mumbai horological lab.",
    assemblyTarget: 52,
  },
  {
    step: 4,
    id: "dial",
    title: "Guilloché Dial & Dauphine Hands",
    subtitle: "Engine-Turned Texture & Diamond-Cut Indices",
    tolerance: "0.02 mm hand clearance",
    material: "Solid Brass Plate & Swiss Super-LumiNova",
    description:
      "Concentric micro-grooves diffuse harsh glare while faceted gold-plated indices and razor-edged dauphine hands glide fractions of a millimeter apart.",
    craftDetail: "Each applied baton index is individually pinned by hand under 20x magnification.",
    assemblyTarget: 70,
  },
  {
    step: 5,
    id: "bezel",
    title: "Champagne-Gold Bezel & Crown",
    subtitle: "Tactile Torque & Acoustic Precision",
    tolerance: "0.01 mm press fit",
    material: "Satin 18k Champagne Gold",
    description:
      "The bezel locks onto the mid-case with a twin-lip thermal press fit while the triple-gasket fluted crown delivers crisp tactile feedback on every wind.",
    craftDetail: "Micro-knurled crown teeth milled for effortless zero-slip grip.",
    assemblyTarget: 85,
  },
  {
    step: 6,
    id: "crystal",
    title: "Domed Sapphire Crystal",
    subtitle: "9 Mohs Optical Shield",
    tolerance: "2.4 mm Box Dome",
    material: "Corundum Sapphire + 3x Inner AR",
    description:
      "Second only to diamond in hardness, the box-domed sapphire seals the assembly from above—disappearing optically so the dial feels touchable.",
    craftDetail: "Laser-etched micro-hallmark at 6 o'clock verifies authenticity.",
    assemblyTarget: 100,
  },
];

export function formatInr(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}
