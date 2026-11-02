import {
  Bath,
  BellRing,
  Car,
  Clock,
  Coffee,
  Droplet,
  Lock,
  type LucideIcon,
  Snowflake,
  Sparkles,
  Tv,
  UtensilsCrossed,
  Wifi,
} from "lucide-react";
import type { FacilityIcon as IconName } from "@/data/facilities";

const icons: Record<IconName, LucideIcon> = {
  snowflake: Snowflake,
  tv: Tv,
  bath: Bath,
  lock: Lock,
  coffee: Coffee,
  droplet: Droplet,
  wifi: Wifi,
  car: Car,
  utensils: UtensilsCrossed,
  bell: BellRing,
  clock: Clock,
  sparkles: Sparkles,
};

export function FacilityIcon({ name, className }: { name: IconName; className?: string }) {
  const Icon = icons[name];
  return <Icon className={className} strokeWidth={1.25} aria-hidden="true" />;
}
