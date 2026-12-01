import {
  Car,
  Bus,
  Truck,
  Wrench,
  Bike,
  PackageSearch,
  MoveRight,
  MoveUpRight,
  Loader2,
} from "lucide-react";

const ICONS = {
  Car,
  Bus,
  Truck,
  Wrench,
  Bike,
  PackageSearch,
  MoveRight,
  MoveUpRight,
  Loader2,
};

export function resolveServiceIcon(icon) {
  if (typeof icon === "function") return icon;
  if (typeof icon === "string" && ICONS[icon]) return ICONS[icon];
  return Car;
}

export function withResolvedIcons(items) {
  return (Array.isArray(items) ? items : []).map((item) => ({
    ...item,
    icon: resolveServiceIcon(item.icon),
  }));
}
