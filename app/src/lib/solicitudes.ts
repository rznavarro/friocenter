import { useSyncExternalStore } from "react"

export const ESTADOS = ["nueva", "contactada", "cotizada", "descartada"] as const
export const TIPOS_CLIENTE = ["Hogar", "Empresa", "Contenedor"] as const
export const TIPOS_TRABAJO = ["Instalación", "Mantención", "Reparación"] as const
export const COMUNAS = [
  "Concepción",
  "Talcahuano",
  "Hualpén",
  "San Pedro de la Paz",
  "Chiguayante",
  "Penco",
  "Tomé",
  "Coronel",
  "Lota",
  "Otra",
] as const

export type Estado = (typeof ESTADOS)[number]
export type TipoCliente = (typeof TIPOS_CLIENTE)[number]
export type TipoTrabajo = (typeof TIPOS_TRABAJO)[number]

export interface Solicitud {
  id: string
  fecha: string // ISO
  nombre: string
  telefono: string
  email: string
  comuna: string
  tipoCliente: TipoCliente
  tipoTrabajo: TipoTrabajo
  descripcion: string
  estado: Estado
}

export type NuevaSolicitud = Omit<Solicitud, "id" | "fecha" | "estado">

export const ESTADO_LABEL: Record<Estado, string> = {
  nueva: "Nueva",
  contactada: "Contactada",
  cotizada: "Cotizada",
  descartada: "Descartada",
}

const KEY = "friocenter.solicitudes.v1"

function diasAtras(d: number, h = 10) {
  const f = new Date()
  f.setDate(f.getDate() - d)
  f.setHours(h, 15, 0, 0)
  return f.toISOString()
}

/** Datos de ejemplo para la primera visita (ficticios). */
const EJEMPLOS: Solicitud[] = [
  { id: "s-1006", fecha: diasAtras(0, 9), nombre: "Camila Rojas", telefono: "+56 9 5123 4567", email: "camila@example.com", comuna: "San Pedro de la Paz", tipoCliente: "Hogar", tipoTrabajo: "Instalación", descripcion: "Quiero instalar un split de 12.000 BTU en el dormitorio principal, segundo piso.", estado: "nueva" },
  { id: "s-1005", fecha: diasAtras(1, 16), nombre: "Transportes Biobío Ltda.", telefono: "+56 9 6234 5678", email: "flota@example.com", comuna: "Talcahuano", tipoCliente: "Contenedor", tipoTrabajo: "Reparación", descripcion: "Contenedor reefer de 40 pies no baja de 4 °C. Necesitamos diagnóstico urgente.", estado: "nueva" },
  { id: "s-1004", fecha: diasAtras(2, 11), nombre: "Clínica Dental Sonrisa", telefono: "+56 9 7345 6789", email: "admin@example.com", comuna: "Concepción", tipoCliente: "Empresa", tipoTrabajo: "Mantención", descripcion: "Mantención preventiva de 4 equipos de aire acondicionado tipo cassette.", estado: "contactada" },
  { id: "s-1003", fecha: diasAtras(4, 15), nombre: "Diego Fuentes", telefono: "+56 9 8456 7890", email: "", comuna: "Chiguayante", tipoCliente: "Hogar", tipoTrabajo: "Mantención", descripcion: "Limpieza y carga de gas de equipo que enfría poco.", estado: "cotizada" },
  { id: "s-1002", fecha: diasAtras(6, 12), nombre: "Minimarket Don Pepe", telefono: "+56 9 9567 8901", email: "", comuna: "Hualpén", tipoCliente: "Empresa", tipoTrabajo: "Reparación", descripcion: "Vitrina refrigerada hace ruido y no mantiene temperatura.", estado: "cotizada" },
  { id: "s-1001", fecha: diasAtras(9, 10), nombre: "Andrea Muñoz", telefono: "+56 9 4678 9012", email: "andrea@example.com", comuna: "Coronel", tipoCliente: "Hogar", tipoTrabajo: "Instalación", descripcion: "Consulta por precio de instalación, aún no compro el equipo.", estado: "descartada" },
]

function leer(): Solicitud[] {
  try {
    const raw = localStorage.getItem(KEY)
    if (raw) return JSON.parse(raw) as Solicitud[]
  } catch {
    /* datos corruptos: se reinicia con ejemplos */
  }
  localStorage.setItem(KEY, JSON.stringify(EJEMPLOS))
  return EJEMPLOS
}

let cache: Solicitud[] | null = null
const listeners = new Set<() => void>()

function getSnapshot() {
  if (!cache) cache = leer()
  return cache
}

function guardar(next: Solicitud[]) {
  cache = next
  localStorage.setItem(KEY, JSON.stringify(next))
  listeners.forEach((l) => l())
}

function subscribe(l: () => void) {
  listeners.add(l)
  const onStorage = (e: StorageEvent) => {
    if (e.key === KEY) {
      cache = null
      l()
    }
  }
  window.addEventListener("storage", onStorage)
  return () => {
    listeners.delete(l)
    window.removeEventListener("storage", onStorage)
  }
}

export function useSolicitudes() {
  const solicitudes = useSyncExternalStore(subscribe, getSnapshot)

  return {
    solicitudes,
    agregar(datos: NuevaSolicitud) {
      const nueva: Solicitud = {
        ...datos,
        id: `s-${Date.now().toString(36)}`,
        fecha: new Date().toISOString(),
        estado: "nueva",
      }
      guardar([nueva, ...getSnapshot()])
      return nueva
    },
    cambiarEstado(id: string, estado: Estado) {
      guardar(getSnapshot().map((s) => (s.id === id ? { ...s, estado } : s)))
    },
  }
}

/** Enlace de WhatsApp a partir de un teléfono chileno. */
export function enlaceWhatsApp(telefono: string, nombre: string) {
  let d = telefono.replace(/\D/g, "")
  if (d.length === 9 && d.startsWith("9")) d = "56" + d
  const msg = encodeURIComponent(`Hola ${nombre}, te escribimos de FrioCenter por tu solicitud de cotización.`)
  return `https://wa.me/${d}?text=${msg}`
}

export function formatearFecha(iso: string) {
  return new Intl.DateTimeFormat("es-CL", { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit" }).format(new Date(iso))
}
