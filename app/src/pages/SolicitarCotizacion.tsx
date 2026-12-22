import { useState, type FormEvent, type ReactNode } from "react"
import { toast } from "sonner"
import { Building2Icon, ClockIcon, ContainerIcon, HomeIcon, SendIcon, ShieldCheckIcon, WrenchIcon } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import {
  COMUNAS,
  TIPOS_CLIENTE,
  TIPOS_TRABAJO,
  useSolicitudes,
  type TipoCliente,
  type TipoTrabajo,
} from "@/lib/solicitudes"

type Campos = {
  nombre: string
  telefono: string
  email: string
  comuna: string
  tipoCliente: TipoCliente | ""
  tipoTrabajo: TipoTrabajo | ""
  descripcion: string
}
type Errores = Partial<Record<keyof Campos, string>>

const VACIO: Campos = { nombre: "", telefono: "", email: "", comuna: "", tipoCliente: "", tipoTrabajo: "", descripcion: "" }

const ICONO_CLIENTE: Record<TipoCliente, ReactNode> = {
  Hogar: <HomeIcon />,
  Empresa: <Building2Icon />,
  Contenedor: <ContainerIcon />,
}

function validar(c: Campos): Errores {
  const e: Errores = {}
  if (c.nombre.trim().length < 2) e.nombre = "Escribe tu nombre o el de tu empresa."
  const digitos = c.telefono.replace(/\D/g, "")
  if (digitos.length < 8 || digitos.length > 12) e.telefono = "Ingresa un teléfono válido, por ejemplo +56 9 1234 5678."
  if (c.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(c.email)) e.email = "Revisa el formato del correo."
  if (!c.comuna) e.comuna = "Elige tu comuna."
  if (!c.tipoCliente) e.tipoCliente = "Elige un tipo de cliente."
  if (!c.tipoTrabajo) e.tipoTrabajo = "Elige el tipo de trabajo."
  if (c.descripcion.trim().length < 10) e.descripcion = "Cuéntanos un poco más (mínimo 10 caracteres)."
  return e
}

function Campo({ id, label, error, opcional, children }: { id: string; label: string; error?: string; opcional?: boolean; children: ReactNode }) {
  return (
    <div className="grid gap-2">
      <Label htmlFor={id}>
        {label}
        {opcional && <span className="font-normal text-muted-foreground">(opcional)</span>}
      </Label>
      {children}
      {error && (
        <p id={`${id}-error`} className="text-[0.8rem] font-medium text-destructive">
          {error}
        </p>
      )}
    </div>
  )
}

export function SolicitarCotizacion() {
  const { agregar } = useSolicitudes()
  const [campos, setCampos] = useState<Campos>(VACIO)
  const [errores, setErrores] = useState<Errores>({})
  const [enviando, setEnviando] = useState(false)

  const set = <K extends keyof Campos>(k: K, v: Campos[K]) => {
    setCampos((c) => ({ ...c, [k]: v }))
    if (errores[k]) setErrores((e) => ({ ...e, [k]: undefined }))
  }
  const a11y = (k: keyof Campos) => ({
    "aria-invalid": errores[k] ? true : undefined,
    "aria-describedby": errores[k] ? `${k}-error` : undefined,
  })

  function onSubmit(ev: FormEvent) {
    ev.preventDefault()
    const e = validar(campos)
    setErrores(e)
    const primero = Object.keys(e)[0]
    if (primero) {
      document.getElementById(primero)?.focus()
      toast.error("Revisa los campos marcados")
      return
    }
    setEnviando(true)
    setTimeout(() => {
      agregar({ ...campos, tipoCliente: campos.tipoCliente as TipoCliente, tipoTrabajo: campos.tipoTrabajo as TipoTrabajo })
      setEnviando(false)
      setCampos(VACIO)
      toast.success("¡Solicitud enviada!", { description: "Te contactaremos dentro de las próximas 24 horas hábiles." })
    }, 600)
  }

  return (
    <div className="grid items-start gap-10 lg:grid-cols-[1fr_1.25fr] lg:gap-14">
      <section className="lg:sticky lg:top-28">
        <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-accent/40 bg-accent/10 px-3 py-1 text-xs font-semibold text-[color-mix(in_oklab,var(--accent),var(--foreground)_55%)]">
          <span className="size-1.5 rounded-full bg-accent" /> Respuesta en menos de 24 h
        </p>
        <h1 className="text-4xl leading-[1.08] font-bold sm:text-5xl">
          Pide tu cotización de <span className="bg-linear-to-r from-primary to-accent bg-clip-text text-transparent">climatización</span> y refrigeración
        </h1>
        <p className="mt-5 max-w-md text-base leading-relaxed text-muted-foreground">
          Hogares, empresas y contenedores refrigerados en Concepción y alrededores. Cuéntanos qué necesitas y te enviamos una propuesta a medida.
        </p>
        <ul className="mt-8 grid gap-4">
          {[
            { icon: <WrenchIcon />, t: "Técnicos certificados", d: "Instalación, mantención y reparación." },
            { icon: <ClockIcon />, t: "Atención rápida", d: "Visitas técnicas coordinadas por WhatsApp." },
            { icon: <ShieldCheckIcon />, t: "Trabajo garantizado", d: "Garantía escrita en cada servicio." },
          ].map((b) => (
            <li key={b.t} className="flex gap-3.5">
              <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-secondary text-primary [&_svg]:size-5">{b.icon}</span>
              <div>
                <p className="font-heading font-semibold">{b.t}</p>
                <p className="text-sm text-muted-foreground">{b.d}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <Card accent="primary" className="shadow-frost-lg">
        <CardHeader>
          <CardTitle className="text-xl">Datos de la solicitud</CardTitle>
          <CardDescription>Todos los campos son obligatorios, salvo el correo.</CardDescription>
        </CardHeader>

        <form onSubmit={onSubmit} noValidate>
          <CardContent className="grid gap-5">
            <fieldset className="grid gap-2">
              <legend className="mb-2 text-[0.82rem] font-semibold text-foreground/90">Tipo de cliente</legend>
              <div role="radiogroup" id="tipoCliente" tabIndex={-1} {...a11y("tipoCliente")} className="grid grid-cols-3 gap-2 outline-none">
                {TIPOS_CLIENTE.map((t) => {
                  const activo = campos.tipoCliente === t
                  return (
                    <button
                      key={t}
                      type="button"
                      role="radio"
                      aria-checked={activo}
                      onClick={() => set("tipoCliente", t)}
                      className={cn(
                        "flex flex-col items-center gap-1.5 rounded-xl border bg-muted/50 px-2 py-3 text-sm font-semibold text-muted-foreground transition-all outline-none hover:border-primary/40 hover:text-foreground focus-visible:ring-4 focus-visible:ring-ring/25 [&_svg]:size-5",
                        activo && "border-primary bg-primary/8 text-primary shadow-[0_0_0_1px_var(--primary)]",
                        errores.tipoCliente && !activo && "border-destructive/50"
                      )}
                    >
                      {ICONO_CLIENTE[t]}
                      {t}
                    </button>
                  )
                })}
              </div>
              {errores.tipoCliente && <p id="tipoCliente-error" className="text-[0.8rem] font-medium text-destructive">{errores.tipoCliente}</p>}
            </fieldset>

            <div className="grid items-start gap-5 sm:grid-cols-2">
              <Campo id="nombre" label="Nombre o empresa" error={errores.nombre}>
                <Input id="nombre" autoComplete="name" placeholder="Ej: Camila Rojas" value={campos.nombre} onChange={(e) => set("nombre", e.target.value)} {...a11y("nombre")} />
              </Campo>
              <Campo id="telefono" label="Teléfono / WhatsApp" error={errores.telefono}>
                <Input id="telefono" type="tel" inputMode="tel" autoComplete="tel" placeholder="+56 9 1234 5678" value={campos.telefono} onChange={(e) => set("telefono", e.target.value)} {...a11y("telefono")} />
              </Campo>
              <Campo id="email" label="Correo" opcional error={errores.email}>
                <Input id="email" type="email" autoComplete="email" placeholder="tu@correo.cl" value={campos.email} onChange={(e) => set("email", e.target.value)} {...a11y("email")} />
              </Campo>
              <Campo id="comuna" label="Comuna" error={errores.comuna}>
                <Select value={campos.comuna} onValueChange={(v) => set("comuna", v)}>
                  <SelectTrigger id="comuna" className="w-full" {...a11y("comuna")}>
                    <SelectValue placeholder="Selecciona tu comuna" />
                  </SelectTrigger>
                  <SelectContent>
                    {COMUNAS.map((c) => (
                      <SelectItem key={c} value={c}>{c}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </Campo>
            </div>

            <Campo id="tipoTrabajo" label="Tipo de trabajo" error={errores.tipoTrabajo}>
              <Select value={campos.tipoTrabajo} onValueChange={(v) => set("tipoTrabajo", v as TipoTrabajo)}>
                <SelectTrigger id="tipoTrabajo" className="w-full" {...a11y("tipoTrabajo")}>
                  <SelectValue placeholder="¿Qué necesitas?" />
                </SelectTrigger>
                <SelectContent>
                  {TIPOS_TRABAJO.map((t) => (
                    <SelectItem key={t} value={t}>{t}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </Campo>

            <Campo id="descripcion" label="Cuéntanos qué necesitas" error={errores.descripcion}>
              <Textarea
                id="descripcion"
                placeholder="Ej: instalar un split de 12.000 BTU en un segundo piso, el equipo ya está comprado."
                value={campos.descripcion}
                onChange={(e) => set("descripcion", e.target.value)}
                {...a11y("descripcion")}
              />
            </Campo>
          </CardContent>

          <CardFooter className="mt-6 flex-col-reverse items-stretch justify-between gap-3 sm:flex-row sm:items-center">
            <p className="text-xs text-muted-foreground">Solo usamos tus datos para responder esta solicitud.</p>
            <Button type="submit" size="lg" disabled={enviando}>
              {enviando ? "Enviando…" : "Enviar solicitud"}
              <SendIcon data-icon="inline-end" />
            </Button>
          </CardFooter>
        </form>
      </Card>
    </div>
  )
}
