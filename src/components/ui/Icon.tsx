import {
  Home, Building2, Wrench, Network, Wind, Layers, CalendarCheck, Gauge, Fan,
  Users, BadgeCheck, ShieldCheck, ReceiptText, Clock3, Smile, Headset,
  RefreshCcw, SlidersHorizontal, Factory, Store, Landmark, FlaskConical, Gem, MapPinned,
  type LucideProps,
} from "lucide-react";

const map = {
  home: Home,
  building: Building2,
  wrench: Wrench,
  network: Network,
  wind: Wind,
  layers: Layers,
  calendar: CalendarCheck,
  gauge: Gauge,
  fan: Fan,
  users: Users,
  badge: BadgeCheck,
  shield: ShieldCheck,
  receipt: ReceiptText,
  clock: Clock3,
  smile: Smile,
  headset: Headset,
  refresh: RefreshCcw,
  sliders: SlidersHorizontal,
  factory: Factory,
  store: Store,
  landmark: Landmark,
  flask: FlaskConical,
  gem: Gem,
  map: MapPinned,
} as const;

export type IconKey = keyof typeof map;

export function Icon({ name, ...props }: { name: IconKey } & LucideProps) {
  const C = map[name];
  return <C aria-hidden strokeWidth={1.6} {...props} />;
}
