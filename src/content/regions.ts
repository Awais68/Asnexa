import type { Region } from "./types";

/**
 * Where clients work from. Collaboration is remote. This deliberately makes
 * no claim of local offices, partners or support-hour guarantees.
 */
export const regions: Region[] = [
  {
    code: "north-america",
    name: "North America",
    countries: ["United States", "Canada", "Mexico"],
    collaboration: "Live sessions scheduled across Eastern to Pacific time.",
  },
  {
    code: "uk-europe",
    name: "UK & Europe",
    countries: ["United Kingdom", "Ireland", "Germany", "Netherlands", "Nordics"],
    collaboration: "Morning and afternoon overlap with GMT and CET.",
  },
  {
    code: "middle-east",
    name: "Middle East",
    countries: ["UAE", "Saudi Arabia", "Qatar", "Bahrain", "Oman"],
    collaboration: "Meeting windows set around the Sunday–Thursday or Monday–Friday week.",
  },
  {
    code: "asia-pacific",
    name: "Asia-Pacific",
    countries: ["Australia", "New Zealand", "Singapore", "Malaysia", "Japan"],
    collaboration: "Meeting windows agreed for AEST and SGT, with async handovers.",
  },
  {
    code: "south-asia",
    name: "South Asia",
    countries: ["Pakistan", "India", "Bangladesh", "Sri Lanka"],
    collaboration: "Meeting times agreed for PKT, IST and nearby zones.",
  },
  {
    code: "africa-latam",
    name: "Africa & Latin America",
    countries: ["South Africa", "Kenya", "Nigeria", "Brazil", "Chile"],
    collaboration: "Overlap windows agreed at kickoff, async in between.",
  },
];
