import {
  Activity,
  Bot,
  Boxes,
  Cable,
  ChartLine,
  Compass,
  Cpu,
  Database,
  Gauge,
  Layers,
  Lock,
  Mic,
  Network,
  Radar,
  ShieldCheck,
  Sparkles,
  Workflow,
} from "lucide-react";
import type { IconKey, IconMap } from "@/content/ds/kit-types";

/** Content files name an icon; this is the only place the mapping lives. */
export const icons: IconMap = {
  activity: Activity,
  bot: Bot,
  boxes: Boxes,
  cable: Cable,
  chart: ChartLine,
  compass: Compass,
  cpu: Cpu,
  database: Database,
  gauge: Gauge,
  layers: Layers,
  lock: Lock,
  mic: Mic,
  network: Network,
  radar: Radar,
  shield: ShieldCheck,
  sparkles: Sparkles,
  workflow: Workflow,
};

export const icon = (key: IconKey) => icons[key];
