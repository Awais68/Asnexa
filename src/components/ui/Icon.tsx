import {
  Brain,
  Briefcase,
  BedDouble,
  ShoppingCart,
  Cloud,
  Compass,
  Factory,
  Flag,
  Globe,
  GraduationCap,
  HardHat,
  House,
  Landmark,
  LayoutTemplate,
  LibraryBig,
  MessagesSquare,
  Mic,
  PhoneCall,
  Plane,
  Plug,
  Scale,
  Server,
  Shirt,
  Smartphone,
  Sparkles,
  Stethoscope,
  Trophy,
  Truck,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import type { IconName } from "@/content/types";

const map: Record<IconName, LucideIcon> = {
  globe: Globe,
  smartphone: Smartphone,
  workflow: Workflow,
  phone: PhoneCall,
  message: MessagesSquare,
  library: LibraryBig,
  plug: Plug,
  compass: Compass,
  sparkle: Sparkles,
  stethoscope: Stethoscope,
  scale: Scale,
  home: House,
  trophy: Trophy,
  truck: Truck,
  plane: Plane,
  cart: ShoppingCart,
  landmark: Landmark,
  graduation: GraduationCap,
  factory: Factory,
  bed: BedDouble,
  hardhat: HardHat,
  briefcase: Briefcase,
  layout: LayoutTemplate,
  server: Server,
  brain: Brain,
  mic: Mic,
  cloud: Cloud,
  flag: Flag,
  shirt: Shirt,
};

export function Icon({
  name,
  className,
  strokeWidth = 1.75,
}: {
  name: IconName;
  className?: string;
  strokeWidth?: number;
}) {
  const C = map[name];
  return <C aria-hidden="true" focusable="false" className={className} strokeWidth={strokeWidth} />;
}
