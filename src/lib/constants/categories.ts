import {
  Wrench, Zap, Flame, Car, Building, Paintbrush, Hammer, KeyRound, Leaf, Waves, Home, Bug, Sparkles, Droplets, Shield, Scissors, Soup,
  Store, Shirt, Gem, HardHat, Baby, Smartphone, Armchair, Dog, HeartPulse, Package,
  Brain, AlertCircle, FlaskConical, Stethoscope, Ambulance, Hand, Scan, Pill,
  GraduationCap, BookOpen, Languages, Users, Music, Trophy, Palette,
  Hotel, Map, Tent, Activity, Compass, Bike, Plane,
  Utensils, Coffee, Beer, Wine, ShoppingBag, Clock, Wheat, Pizza, Beef,
  Truck, Mountain, Printer, CreditCard, Briefcase, Gift,
  Dumbbell, PersonStanding, Timer, Wind, Tag, Video, ShieldCheck, Cog, Snowflake, Bone, Sofa, Target, FileText, Fence, Cake, Sun, PenTool, Brush, Frame, PartyPopper, Flower2, Footprints, PawPrint, Sprout,
  Balloon, HousePlug, Trees, Laptop, LayoutGrid, FireExtinguisher, PackageOpen
} from "lucide-react"
import type { LucideIcon } from "lucide-react"

export const MASTER_CATEGORIES = {
  gastronomy: {
    label: "Gastronomía",
    subcategories: [
      { label: "Abierto ahora", icon: Clock, bg: "bg-yellow-50", color: "text-yellow-700" },
      { label: "Bar/Café", icon: Coffee, bg: "bg-accent-50", color: "text-accent-500" },
      { label: "Delivery", icon: Bike, bg: "bg-green-50", color: "text-green-600" },
      { label: "Restaurantes", icon: Utensils, bg: "bg-primary-50", color: "text-primary-500" },
      { label: "Viandas", icon: ShoppingBag, bg: "bg-blue-50", color: "text-blue-600" },
      { label: "Panadería", icon: Wheat, bg: "bg-amber-50", color: "text-amber-700" },
      { label: "Pastelería", icon: Cake, bg: "bg-pink-50", color: "text-pink-600" },
      { label: "Sushi", icon: Soup, bg: "bg-stone-50", color: "text-stone-600" },
      { label: "Comida para llevar", icon: Package, bg: "bg-blue-50", color: "text-blue-600" },
      { label: "Pizzería", icon: Pizza, bg: "bg-amber-50", color: "text-amber-700" },
      { label: "Hamburguesería", icon: Beef, bg: "bg-orange-50", color: "text-orange-600" },
      { label: "Otro", icon: Store, bg: "bg-stone-50", color: "text-stone-400" },
    ]
  },
 services: {
    label: "Servicios",
    subcategories: [
      { label: "Alambrados", icon: Fence, bg: "bg-stone-50", color: "text-stone-600" },
      { label: "Alarmas-Seguridad", icon: Shield, bg: "bg-blue-50", color: "text-blue-600" },
      { label: "Alquiler de autos", icon: Car, bg: "bg-blue-50", color: "text-blue-600" },
      { label: "Animación Cumpleaños", icon: Cake, bg: "bg-gray-50", color: "text-gray-600" },
      { label: "Ambientación de eventos", icon: PartyPopper, bg: "bg-zinc-50", color: "text-zinc-600" },
      { label: "Artista plástica", icon: Brush, bg: "bg-slate-50", color: "text-slate-600" },
      { label: "Auxilio y Remolque", icon: AlertCircle, bg: "bg-orange-50", color: "text-orange-600" },
      { label: "Bombas y Motores eléctricos", icon: Cog, bg: "bg-cyan-50", color: "text-cyan-700" },
      { label: "Carteles tallados", icon: Tag, bg: "bg-amber-50", color: "text-amber-700" },
      { label: "Cerrajero", icon: KeyRound, bg: "bg-gray-50", color: "text-gray-600" },
      { label: "Climatización", icon: Wind, bg: "bg-cyan-50", color: "text-cyan-600" }, // <-- NUEVA
      { label: "Coaching", icon: Target, bg: "bg-zinc-50", color: "text-zinc-600" },
      { label: "Comisiones", icon: CreditCard, bg: "bg-emerald-50", color: "text-emerald-700" },
      { label: "Compostura de calzado", icon: Scissors, bg: "bg-amber-50", color: "text-amber-700" },
      { label: "Construcción", icon: Building, bg: "bg-amber-50", color: "text-amber-600" },
      { label: "Costurera/Modista", icon: Scissors, bg: "bg-pink-50", color: "text-pink-600" },
      { label: "Decoración y Terminaciones de Interiores", icon: Sofa, bg: "bg-rose-50", color: "text-rose-600" },
      { label: "Depilación", icon: Sparkles, bg: "bg-pink-50", color: "text-pink-600" }, // <-- NUEVA
      { label: "Desinfecciones", icon: Bug, bg: "bg-lime-50", color: "text-lime-600" },
      { label: "Electricidad", icon: Zap, bg: "bg-yellow-50", color: "text-yellow-600" },
      { label: "Energía Renovable", icon: Sun, bg: "bg-slate-50", color: "text-slate-600" },
      { label: "Fletes", icon: Truck, bg: "bg-orange-50", color: "text-orange-700" },
      { label: "Globología", icon: Balloon, bg: "bg-zinc-50", color: "text-zinc-600" },
      { label: "Gasista", icon: Flame, bg: "bg-orange-50", color: "text-orange-600" },
      { label: "Gestoría", icon: FileText, bg: "bg-slate-50", color: "text-slate-600" },
      { label: "Herrero", icon: Hammer, bg: "bg-zinc-50", color: "text-zinc-600" },
      { label: "Higiene y seguridad laboral", icon: ShieldCheck, bg: "bg-emerald-50", color: "text-emerald-600" },
      { label: "Impermeabilizaciones", icon: Waves, bg: "bg-teal-50", color: "text-teal-700" },
      { label: "Lavadero de autos", icon: Droplets, bg: "bg-blue-50", color: "text-blue-600" }, // <-- NUEVA
      { label: "Limpieza", icon: Sparkles, bg: "bg-teal-50", color: "text-teal-600" },
      { label: "Máquinas de coser", icon: Cog, bg: "bg-slate-50", color: "text-slate-600" },
      { label: "Manicura", icon: Sparkles, bg: "bg-purple-50", color: "text-purple-600" },
      { label: "Mecánica", icon: Car, bg: "bg-stone-50", color: "text-stone-600" },
      { label: "Movimiento de suelos", icon: HardHat, bg: "bg-yellow-50", color: "text-yellow-700" },
      { label: "Otro", icon: Sparkles, bg: "bg-stone-50", color: "text-stone-400" },
      { label: "Paisajismo y Jardines", icon: Leaf, bg: "bg-green-50", color: "text-green-600" },
      { label: "Papelería creativa", icon: Palette, bg: "bg-stone-50", color: "text-stone-500" },
      { label: "Perforaciones", icon: Droplets, bg: "bg-cyan-50", color: "text-cyan-600" },
      { label: "Piletero", icon: Waves, bg: "bg-sky-50", color: "text-sky-600" },
      { label: "Pintor", icon: Paintbrush, bg: "bg-purple-50", color: "text-purple-600" },
      { label: "Plomería", icon: Wrench, bg: "bg-blue-50", color: "text-blue-600" },
      { label: "Profesionales", icon: Briefcase, bg: "bg-violet-50", color: "text-violet-600" },
      { label: "Refrigeración", icon: Snowflake, bg: "bg-slate-50", color: "text-slate-400" },
      { label: "Reparación de Celulares", icon: Smartphone, bg: "bg-stone-50", color: "text-stone-600" },
      { label: "Servicios audiovisuales", icon: Video, bg: "bg-indigo-50", color: "text-indigo-600" },
      { label: "Soluciones Digitales & AI", icon: Laptop, bg: "bg-slate-50", color: "text-slate-600" },
      { label: "Tapicería", icon: Armchair, bg: "bg-amber-50", color: "text-amber-700" },
      { label: "Tatuajes", icon: PenTool, bg: "bg-zinc-50", color: "text-zinc-600" },
      { label: "Traslados", icon: Car, bg: "bg-blue-50", color: "text-blue-600" },
      { label: "Venta de áridos", icon: Mountain, bg: "bg-stone-50", color: "text-stone-600" },
      { label: "Zinguero", icon: Home, bg: "bg-slate-50", color: "text-slate-600" },
    ]
  },
  commerce: {
    label: "Comercios",
    subcategories: [
      { label: "Aberturas de aluminio", icon: Frame, bg: "bg-slate-50", color: "text-slate-600" },
      { label: "Accesorios", icon: Gem, bg: "bg-pink-50", color: "text-pink-600" },
      { label: "Cuero Argentino", icon: Briefcase, bg: "bg-stone-50", color: "text-stone-600" }, // <-- Ubicado según la C
      { label: "Elementos de seguridad", icon: HardHat, bg: "bg-stone-50", color: "text-stone-600" },
      { label: "Envases e Insumos", icon: PackageOpen, bg: "bg-stone-50", color: "text-stone-600" },
      { label: "Fábrica de Espumantes", icon: Wine, bg: "bg-rose-50", color: "text-rose-700" },
      { label: "Forrajería", icon: Package, bg: "bg-amber-50", color: "text-amber-700" },
      { label: "Hogar", icon: Armchair, bg: "bg-orange-50", color: "text-orange-700" },
      { label: "Imprenta", icon: Printer, bg: "bg-slate-50", color: "text-slate-600" },
      { label: "Indumentaria", icon: Shirt, bg: "bg-pink-50", color: "text-pink-600" },
      { label: "Inmobiliarias", icon: Building, bg: "bg-blue-50", color: "text-blue-600" },
      { label: "Matafuegos", icon: FireExtinguisher, bg: "bg-stone-50", color: "text-stone-600" },
      { label: "Mascotas", icon: Dog, bg: "bg-amber-50", color: "text-amber-600" },
      { label: "Niños", icon: Baby, bg: "bg-indigo-50", color: "text-indigo-600" },
      { label: "Pagos y Agencias", icon: CreditCard, bg: "bg-stone-50", color: "text-stone-600" },
      { label: "Peluquería canina", icon: Scissors, bg: "bg-pink-50", color: "text-pink-600" },
      { label: "Petshop", icon: PawPrint, bg: "bg-amber-50", color: "text-amber-600" },
      { label: "Regalería", icon: Gift, bg: "bg-stone-50", color: "text-stone-600" },
      { label: "Salud", icon: HeartPulse, bg: "bg-green-50", color: "text-green-600" },
      { label: "Seguros", icon: ShieldCheck, bg: "bg-emerald-50", color: "text-emerald-700" }, // <-- NUEVA SUBCATEGORÍA
      { label: "Tecnología", icon: Smartphone, bg: "bg-blue-50", color: "text-blue-600" },
      { label: "Vehículos", icon: Car, bg: "bg-red-50", color: "text-red-600" },
      { label: "Verdulería", icon: Leaf, bg: "bg-green-50", color: "text-green-600" },
      { label: "Veterinarias", icon: Dog, bg: "bg-teal-50", color: "text-teal-600" },
      { label: "Vivero", icon: Sprout, bg: "bg-green-50", color: "text-green-700" },
      { label: "Otro", icon: Store, bg: "bg-stone-50", color: "text-stone-400" },
    ]
  },
  health: {
    label: "Salud",
    subcategories: [
      { label: "Clínicas y Consultorios", icon: Building, bg: "bg-blue-50", color: "text-blue-600" },
      { label: "Especialidades", icon: Stethoscope, bg: "bg-purple-50", color: "text-purple-600" },
      { label: "Estética", icon: Sparkles, bg: "bg-stone-50", color: "text-stone-600" },
      { label: "Farmacias", icon: Pill, bg: "bg-zinc-50", color: "text-zinc-600" },
      { label: "Hospitales y Dispensarios", icon: AlertCircle, bg: "bg-red-50", color: "text-red-600" },
      { label: "Laboratorios", icon: FlaskConical, bg: "bg-cyan-50", color: "text-cyan-600" },
      { label: "Masajes", icon: Hand, bg: "bg-rose-50", color: "text-rose-600" },
      { label: "Osteopatía", icon: Bone, bg: "bg-amber-50", color: "text-amber-600" },
      { label: "Psicología", icon: Brain, bg: "bg-indigo-50", color: "text-indigo-600" },
      { label: "Psicomotricista", icon: Footprints, bg: "bg-slate-50", color: "text-slate-600" },
      { label: "Radiología", icon: Scan, bg: "bg-stone-50", color: "text-stone-600" },
      { label: "Terapias alternativas", icon: Leaf, bg: "bg-green-50", color: "text-green-600" },
      { label: "Terapias complementarias", icon: Flower2, bg: "bg-gray-50", color: "text-gray-600" },
      { label: "Traslado de pacientes", icon: Ambulance, bg: "bg-sky-50", color: "text-sky-600" },
    ]
  },
  education: {
    label: "Educación",
    subcategories: [
      { label: "Arte y Música", icon: Music, bg: "bg-pink-50", color: "text-pink-600" },
      { label: "Colegios", icon: GraduationCap, bg: "bg-indigo-50", color: "text-indigo-600" },
      { label: "Idiomas", icon: Languages, bg: "bg-violet-50", color: "text-violet-600" },
      { label: "Maestras/os Particulares", icon: Users, bg: "bg-orange-50", color: "text-orange-600" },
      { label: "Universidad/Terciario", icon: BookOpen, bg: "bg-blue-50", color: "text-blue-600" },
    ]
  },
  sports: {
    label: "Deportes",
    subcategories: [
      { label: "Fútbol", icon: Trophy, bg: "bg-green-50", color: "text-green-600" },
      { label: "Rugby", icon: Shield, bg: "bg-emerald-50", color: "text-emerald-700" },
      { label: "Hockey", icon: Zap, bg: "bg-lime-50", color: "text-lime-700" },
      { label: "Básquet", icon: Activity, bg: "bg-orange-50", color: "text-orange-600" },
      { label: "Vóley", icon: Users, bg: "bg-indigo-50", color: "text-indigo-600" },
      { label: "Handball", icon: Users, bg: "bg-pink-50", color: "text-pink-600" },
      { label: "Fausball", icon: Trophy, bg: "bg-yellow-50", color: "text-yellow-700" },
      { label: "Pádel", icon: Activity, bg: "bg-blue-50", color: "text-blue-600" },
      { label: "Tenis", icon: Activity, bg: "bg-yellow-50", color: "text-yellow-600" },
      { label: "Natación", icon: Waves, bg: "bg-sky-50", color: "text-sky-600" },
      { label: "Ciclismo", icon: Bike, bg: "bg-orange-50", color: "text-orange-600" },
      { label: "Trekking / Montaña", icon: Mountain, bg: "bg-stone-50", color: "text-stone-600" },
      { label: "Yoga", icon: PersonStanding, bg: "bg-purple-50", color: "text-purple-600" },
      { label: "Pilates", icon: PersonStanding, bg: "bg-stone-50", color: "text-stone-600" },
      { label: "Pilates Clásico", icon: PersonStanding, bg: "bg-slate-50", color: "text-slate-600" },
      { label: "Gimnasio", icon: Dumbbell, bg: "bg-red-50", color: "text-red-600" },
      { label: "Artes marciales", icon: Wind, bg: "bg-zinc-50", color: "text-zinc-600" },
      { label: "Running", icon: Timer, bg: "bg-amber-50", color: "text-amber-600" },
      { label: "Escuela de Equitación", icon: PersonStanding, bg: "bg-gray-50", color: "text-gray-600" },
      { label: "Otro", icon: Sparkles, bg: "bg-stone-50", color: "text-stone-400" },
    ]
  },
  tourism: {
    label: "Turismo",
    subcategories: [
      { label: "Actividades y Paseos", icon: Activity, bg: "bg-orange-50", color: "text-orange-600" },
      { label: "Agencia de Viajes", icon: Plane, bg: "bg-blue-50", color: "text-blue-600" },
      { label: "Alojamiento", icon: Hotel, bg: "bg-sky-50", color: "text-sky-600" },
      { label: "Alquiler", icon: Bike, bg: "bg-stone-50", color: "text-stone-600" },
      { label: "Excursiones", icon: Map, bg: "bg-green-50", color: "text-green-600" },
    ]
  }
}
// ── Grupos de Servicios ──────────────────────────────────────────────────────
// Segundo nivel sobre los rubros de Servicios: el vecino ve pocos grupos con
// ícono y, al entrar, filtra por rubro. Los rubros se referencian por su label
// EXACTO (el mismo que se guarda en businesses.categories). "Otro" queda
// intencionalmente fuera de todo grupo.
export interface ServiceGroup {
  slug: string
  label: string
  icon: LucideIcon
  rubros: string[]
}

export const SERVICE_GROUPS: ServiceGroup[] = [
  { slug: "fiestas", label: "Cumpleaños y Fiestas", icon: PartyPopper, rubros: [
    "Ambientación de eventos", "Animación Cumpleaños", "Globología", "Servicios audiovisuales", "Papelería creativa",
  ] },
  { slug: "construccion", label: "Construcción y obra", icon: HardHat, rubros: [
    "Construcción", "Movimiento de suelos", "Venta de áridos", "Perforaciones", "Alambrados",
    "Impermeabilizaciones", "Herrero", "Zinguero", "Pintor", "Decoración y Terminaciones de Interiores",
  ] },
  { slug: "instalaciones", label: "Instalaciones del hogar", icon: HousePlug, rubros: [
    "Electricidad", "Gasista", "Plomería", "Climatización", "Refrigeración",
    "Bombas y Motores eléctricos", "Energía Renovable",
  ] },
  { slug: "seguridad", label: "Seguridad", icon: ShieldCheck, rubros: [
    "Alarmas-Seguridad", "Cerrajero", "Higiene y seguridad laboral",
  ] },
  { slug: "jardin-pileta-limpieza", label: "Jardín, pileta y limpieza", icon: Trees, rubros: [
    "Paisajismo y Jardines", "Piletero", "Limpieza", "Desinfecciones",
  ] },
  { slug: "vehiculos", label: "Vehículos y traslados", icon: Car, rubros: [
    "Mecánica", "Auxilio y Remolque", "Alquiler de autos", "Lavadero de autos", "Fletes", "Traslados",
  ] },
  { slug: "belleza", label: "Belleza y estética", icon: Sparkles, rubros: [
    "Depilación", "Manicura", "Tatuajes",
  ] },
  { slug: "arreglos", label: "Arreglos y oficios", icon: Scissors, rubros: [
    "Costurera/Modista", "Compostura de calzado", "Tapicería", "Máquinas de coser", "Reparación de Celulares",
  ] },
  { slug: "tramites", label: "Trámites y asesoramiento", icon: FileText, rubros: [
    "Gestoría", "Comisiones", "Coaching",
  ] },
  { slug: "arte", label: "Arte y artesanía", icon: Palette, rubros: [
    "Artista plástica", "Carteles tallados",
  ] },
  { slug: "profesionales", label: "Profesionales", icon: Briefcase, rubros: [
    "Profesionales", "Soluciones Digitales & AI",
  ] },
]

/** Pseudo-grupo para negocios de Servicios cuyos rubros no caen en ningún grupo ("Otro", etc.). */
export const OTROS_SERVICIOS_SLUG = "otros"

/** Rubros efectivos de un negocio: categories, o subcategory como respaldo si categories está vacío. */
export function businessRubros(b: { categories?: string[] | null; subcategory?: string | null }): string[] {
  if (b.categories && b.categories.length > 0) return b.categories
  return b.subcategory ? [b.subcategory] : []
}

/** Slugs de los grupos a los que pertenece un conjunto de rubros (un negocio puede estar en varios). */
export function groupSlugsForRubros(rubros: string[]): string[] {
  return SERVICE_GROUPS.filter(g => g.rubros.some(r => rubros.includes(r))).map(g => g.slug)
}

export function findServiceGroup(slug: string | undefined | null): ServiceGroup | undefined {
  return slug ? SERVICE_GROUPS.find(g => g.slug === slug) : undefined
}

export function serviceGroupForRubro(rubro: string): ServiceGroup | undefined {
  return SERVICE_GROUPS.find(g => g.rubros.includes(rubro))
}

/** Entradas de navegación de Servicios por grupo (modal de sección, barra sticky). */
export function serviceGroupNavItems(activeSlugs: Set<string> | null) {
  const visible = (slug: string) => !activeSlugs || activeSlugs.has(slug)
  return [
    ...SERVICE_GROUPS.filter(g => visible(g.slug)).map((g, i) => ({
      label: g.label,
      href: `/directorio/services?grupo=${g.slug}`,
      icon: g.icon,
      bg: i % 2 === 0 ? "bg-brand-slate/10" : "bg-brand-charcoal/10",
      color: i % 2 === 0 ? "text-brand-slate" : "text-brand-charcoal",
    })),
    ...(activeSlugs?.has(OTROS_SERVICIOS_SLUG)
      ? [{ label: "Otros servicios", href: `/directorio/services?grupo=${OTROS_SERVICIOS_SLUG}`, icon: Store, bg: "bg-brand-sand/50", color: "text-brand-charcoal" }]
      : []),
    { label: "Todos", href: "/directorio/services", icon: LayoutGrid, bg: "bg-brand-sand/50", color: "text-brand-charcoal" },
  ]
}
