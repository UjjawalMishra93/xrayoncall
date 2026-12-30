import { locationDatabase, type SublocationInfo } from "./serviceLocations";

export interface ChildArea {
  name: string;
  slug: string;
  eta: string;
  description: string;
}

export interface ParentLocation {
  slug: string;
  name: string;
  dispatchHub: string;
  eta: string;
  description: string;
  landmarks: string[];
  nearbyHospitals: string[];
  commonRequests: string[];
  /** Regions in the location database that belong under this parent. */
  regions: string[];
  children: ChildArea[];
}

const SLUG_OVERRIDE: Record<string, string> = {
  "Sector 62, Noida": "noida-sector-62",
  "Sector 137, Noida": "noida-sector-137",
  "Golf Course Road, Gurugram": "dlf-phase-5",
  "Kaushambi, Ghaziabad": "vaishali",
  "Nehru Place, Delhi": "kalkaji",
  "Green Park, Delhi": "hauz-khas",
  "Pitampura, Delhi": "rohini",
  "Greater Noida": "greater-noida",
  "GK 1": "greater-kailash-1",
  "GK 2": "greater-kailash-2",
  "Greater Kailash": "greater-kailash",
};

function slugify(label: string) {
  return label
    .split(",")[0]
    .toLowerCase()
    .replace(/[()]/g, "")
    .replace(/&/g, "and")
    .trim()
    .replace(/\s+/g, "-");
}

function fromDatabase(loc: SublocationInfo): ChildArea {
  return {
    name: loc.name,
    slug: loc.slug,
    eta: loc.eta,
    description: loc.description,
  };
}

function fromLabel(label: string, fallbackEta: string): ChildArea {
  const shortName = label.split(",")[0].trim();
  const slug = SLUG_OVERRIDE[label] ?? SLUG_OVERRIDE[shortName] ?? slugify(shortName);
  const known = locationDatabase[slug];
  if (known) return fromDatabase(known);
  return {
    name: shortName,
    slug,
    eta: fallbackEta,
    description: `Portable digital X-ray and 12-lead ECG at home in ${shortName}, with MD-signed reports on WhatsApp.`,
  };
}

function uniqueChildren(items: ChildArea[]): ChildArea[] {
  const seen = new Set<string>();
  const out: ChildArea[] = [];
  for (const item of items) {
    if (seen.has(item.slug)) continue;
    seen.add(item.slug);
    out.push(item);
  }
  return out;
}

function buildChildren(regions: string[], labels: string[], fallbackEta: string): ChildArea[] {
  const fromDb = Object.values(locationDatabase)
    .filter((loc) => regions.includes(loc.region))
    .map(fromDatabase);
  const extras = labels.map((label) => fromLabel(label, fallbackEta));
  return uniqueChildren([...fromDb, ...extras]);
}

export const parentLocations: ParentLocation[] = [
  {
    slug: "delhi",
    name: "Delhi",
    dispatchHub: "Roxy Chowk, Lajpat Nagar Headquarters",
    eta: "15 - 45 Mins",
    description:
      "Doorstep digital X-ray and 12-lead ECG across South, West, and North Delhi. Mobile radiographers dispatch from Lajpat Nagar and reach bedside patients with AERB-approved equipment and doctor-signed reports in about 15 minutes.",
    landmarks: ["Lajpat Nagar", "Greater Kailash", "Saket", "Dwarka", "Rohini", "Hauz Khas"],
    nearbyHospitals: ["AIIMS New Delhi", "Max Hospital Saket", "Fortis", "Moolchand Medcity", "Manipal Hospital Dwarka"],
    commonRequests: ["Bedside Chest X-Ray", "12-Lead ECG", "Hip & Knee Fracture Scan", "Spine X-Ray"],
    regions: ["South Delhi", "West Delhi", "North Delhi"],
    children: buildChildren(
      ["South Delhi", "West Delhi", "North Delhi"],
      [
        "Lajpat Nagar, Delhi",
        "Defence Colony, Delhi",
        "Saket, Delhi",
        "Vasant Kunj, Delhi",
        "Vasant Vihar, Delhi",
        "Kalkaji, Delhi",
        "Govindpuri, Delhi",
        "CR Park, Delhi",
        "Greater Kailash 1, Delhi",
        "Greater Kailash 2, Delhi",
        "Nehru Place, Delhi",
        "East of Kailash, Delhi",
        "Kailash Colony, Delhi",
        "Jangpura, Delhi",
        "Malviya Nagar, Delhi",
        "Hauz Khas, Delhi",
        "South Extension, Delhi",
        "Green Park, Delhi",
        "Safdarjung, Delhi",
        "RK Puram, Delhi",
        "Dwarka, Delhi",
        "Janakpuri, Delhi",
        "Rohini, Delhi",
        "Pitampura, Delhi",
        "Patel Nagar, Delhi",
        "Karol Bagh, Delhi",
        "Connaught Place, Delhi",
        "Laxmi Nagar, Delhi",
        "Preet Vihar, Delhi",
        "Mayur Vihar, Delhi",
        "Shahdara, Delhi",
        "Dilshad Garden, Delhi",
        "Vivek Vihar, Delhi",
        "Ashram, Delhi",
        "Sonia Vihar, Delhi",
      ],
      "30 - 45 Mins"
    ),
  },
  {
    slug: "noida",
    name: "Noida",
    dispatchHub: "Noida & Expressway Diagnostic Network",
    eta: "25 - 50 Mins",
    description:
      "At-home portable X-ray and 12-lead ECG across Noida sectors, the Expressway high-rises, Greater Noida, and Noida Extension. Reports are reviewed by MD radiologists and sent on WhatsApp.",
    landmarks: ["Sector 18", "Sector 62", "Sector 137", "Noida Expressway", "Greater Noida", "Pari Chowk"],
    nearbyHospitals: ["Fortis Hospital Noida", "Jaypee Hospital", "Max Hospital Noida", "Kailash Hospital", "Yatharth Hospital"],
    commonRequests: ["Chest Infection X-Ray", "Emergency 12-Lead ECG", "Expressway Apartment Bedside Scan", "Spine & Hip Fracture Scan"],
    regions: ["Noida", "Greater Noida"],
    children: buildChildren(
      ["Noida", "Greater Noida"],
      [
        "Sector 15, Noida",
        "Sector 18, Noida",
        "Sector 50, Noida",
        "Sector 62, Noida",
        "Sector 63, Noida",
        "Sector 76, Noida",
        "Sector 77, Noida",
        "Sector 78, Noida",
        "Sector 93, Noida",
        "Sector 100, Noida",
        "Sector 104, Noida",
        "Sector 110, Noida",
        "Sector 120, Noida",
        "Sector 128, Noida",
        "Sector 137, Noida",
        "Sector 150, Noida",
        "Sector 168, Noida",
        "Noida Expressway",
        "Greater Noida",
        "Noida Extension",
        "Pari Chowk",
        "Alpha 1",
        "Knowledge Park",
      ],
      "30 - 45 Mins"
    ),
  },
  {
    slug: "gurugram",
    name: "Gurugram",
    dispatchHub: "Gurgaon City Diagnostic Hub",
    eta: "25 - 45 Mins",
    description:
      "Doorstep digital radiography and cardiac testing across DLF phases, Golf Course Road, Sohna Road, Cyber City, and New Gurugram sectors. Hospital-grade films accepted at Medanta, Fortis, Artemis, and Max.",
    landmarks: ["DLF Phase 1", "DLF Phase 5", "Golf Course Road", "Sohna Road", "Cyber City", "MG Road"],
    nearbyHospitals: ["Medanta - The Medicity", "Fortis Memorial Research Institute", "Artemis Hospital", "Max Hospital Gurugram"],
    commonRequests: ["Bedside Chest X-Ray", "12-Lead ECG", "Pre-Surgery Clearance", "Pelvis & Hip Scan"],
    regions: ["Gurgaon"],
    children: buildChildren(
      ["Gurgaon"],
      [
        "DLF Phase 1, Gurugram",
        "DLF Phase 2, Gurugram",
        "DLF Phase 3, Gurugram",
        "DLF Phase 4, Gurugram",
        "DLF Phase 5, Gurugram",
        "Golf Course Road, Gurugram",
        "Golf Course Extension Road, Gurugram",
        "Sohna Road, Gurugram",
        "MG Road, Gurugram",
        "Cyber City, Gurugram",
        "Udyog Vihar, Gurugram",
        "Sushant Lok, Gurugram",
        "South City 1, Gurugram",
        "South City 2, Gurugram",
        "Palam Vihar, Gurugram",
        "New Gurugram",
        "Sector 14, Gurugram",
        "Sector 15, Gurugram",
        "Sector 23, Gurugram",
        "Sector 31, Gurugram",
        "Sector 45, Gurugram",
        "Sector 46, Gurugram",
        "Sector 47, Gurugram",
        "Sector 49, Gurugram",
        "Sector 56, Gurugram",
        "Sector 57, Gurugram",
        "Sector 67, Gurugram",
        "Sector 70, Gurugram",
        "Sector 82, Gurugram",
        "Sector 83, Gurugram",
        "Sector 90, Gurugram",
        "Sector 92, Gurugram",
        "Manesar, Gurugram",
      ],
      "30 - 45 Mins"
    ),
  },
  {
    slug: "ghaziabad",
    name: "Ghaziabad",
    dispatchHub: "Ghaziabad & Vaishali Hub",
    eta: "25 - 50 Mins",
    description:
      "At-home X-ray and 12-lead ECG for Indirapuram, Vaishali, Vasundhara, Kaushambi, Raj Nagar Extension, and Crossings Republik. Certified technicians arrive with portable DR and cardiac equipment.",
    landmarks: ["Indirapuram", "Vaishali", "Kaushambi", "Raj Nagar Extension", "Crossings Republik", "Vasundhara"],
    nearbyHospitals: ["Max Super Speciality Hospital Vaishali", "Yashoda Hospital Kaushambi", "Shanti Gopal Hospital"],
    commonRequests: ["Chest PA View X-Ray", "Pre-Surgery ECG", "Elderly Fall Assessment", "Spine X-Ray"],
    regions: ["Ghaziabad"],
    children: buildChildren(
      ["Ghaziabad"],
      [
        "Indirapuram, Ghaziabad",
        "Vaishali, Ghaziabad",
        "Vasundhara, Ghaziabad",
        "Kaushambi, Ghaziabad",
        "Raj Nagar Extension, Ghaziabad",
        "Crossings Republik, Ghaziabad",
        "Mohan Nagar, Ghaziabad",
        "Sahibabad, Ghaziabad",
        "Dasna, Ghaziabad",
        "Govindpuram, Ghaziabad",
        "Shastri Nagar, Ghaziabad",
      ],
      "30 - 45 Mins"
    ),
  },
  {
    slug: "faridabad",
    name: "Faridabad",
    dispatchHub: "Faridabad Central Hub",
    eta: "20 - 50 Mins",
    description:
      "Bedside digital X-ray and ECG across NIT, Green Field Colony, Surajkund, and Greater Faridabad. Digital reports are formatted for consultants at Amrita, Asian, Fortis Escorts, and Sarvodaya.",
    landmarks: ["Sector 15", "NIT", "Green Field Colony", "Surajkund", "Greater Faridabad"],
    nearbyHospitals: ["Amrita Hospital", "Asian Institute of Medical Sciences", "Fortis Escorts Faridabad", "Sarvodaya Hospital"],
    commonRequests: ["Bedside Chest X-Ray", "Emergency 12-Lead ECG", "Hip Injury Scan", "Senior Citizen Diagnostics"],
    regions: ["Faridabad"],
    children: buildChildren(
      ["Faridabad"],
      [
        "Sector 14, Faridabad",
        "Sector 15, Faridabad",
        "Sector 16, Faridabad",
        "Sector 21C, Faridabad",
        "NIT Faridabad",
        "Green Field Colony, Faridabad",
        "Surajkund, Faridabad",
        "Charmwood Village, Faridabad",
        "Greater Faridabad",
      ],
      "30 - 45 Mins"
    ),
  },
  {
    slug: "extended-ncr",
    name: "Extended NCR",
    dispatchHub: "Nearest NCR Mobile Dispatch Hub",
    eta: "45 - 60 Mins",
    description:
      "Scheduled doorstep X-ray and ECG for satellite NCR towns including Sonipat, Panipat, Bahadurgarh, Jhajjar, Rewari, Bhiwadi, and Kundli. Call dispatch to confirm the same-day slot before booking.",
    landmarks: ["Sonipat", "Panipat", "Bahadurgarh", "Rewari", "Bhiwadi", "Kundli"],
    nearbyHospitals: ["Local multi-speciality hospitals", "Max Healthcare", "Fortis Hospital"],
    commonRequests: ["Scheduled Chest X-Ray", "12-Lead ECG", "Fall Injury X-Ray", "Pre-Op Cardiac Clearance"],
    regions: [],
    children: buildChildren(
      [],
      ["Sonipat", "Panipat", "Bahadurgarh", "Jhajjar", "Rewari", "Bhiwadi", "Kundli"],
      "45 - 60 Mins"
    ),
  },
];

const parentsBySlug = Object.fromEntries(parentLocations.map((parent) => [parent.slug, parent]));

const parentByRegion = new Map<string, ParentLocation>();
for (const parent of parentLocations) {
  for (const region of parent.regions) parentByRegion.set(region, parent);
}

const parentByChildSlug = new Map<string, ParentLocation>();
for (const parent of parentLocations) {
  for (const child of parent.children) {
    if (!parentByChildSlug.has(child.slug)) parentByChildSlug.set(child.slug, parent);
  }
}

export function getAllParentSlugs(): string[] {
  return parentLocations.map((parent) => parent.slug);
}

export function getParentBySlug(slug: string): ParentLocation | undefined {
  return parentsBySlug[slug];
}

export function getParentForChild(slug: string, region?: string): ParentLocation | undefined {
  return parentByChildSlug.get(slug) ?? (region ? parentByRegion.get(region) : undefined);
}
