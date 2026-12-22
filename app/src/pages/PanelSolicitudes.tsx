import { useMemo, useState } from "react"
import { toast } from "sonner"
import { InboxIcon, MailIcon, MapPinIcon, MessageCircleIcon, PhoneIcon, SearchIcon } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import {
  ESTADO_LABEL,
  ESTADOS,
  enlaceWhatsApp,
  formatearFecha,
  useSolicitudes,
  type Estado,
} from "@/lib/solicitudes"

const ACENTO_ESTADO = { nueva: "accent", contactada: "primary", cotizada: "success", descartada: "muted" } as const

export function PanelSolicitudes() {
  const { solicitudes, cambiarEstado } = useSolicitudes()
  const [busqueda, setBusqueda] = useState("")
  const [filtro, setFiltro] = useState<Estado | "todas">("todas")
  const [abiertaId, setAbiertaId] = useState<string | null>(null)

  const abierta = solicitudes.find((s) => s.id === abiertaId) ?? null

  const conteo = useMemo(() => {
    const c = { nueva: 0, contactada: 0, cotizada: 0, descartada: 0 } as Record<Estado, number>
    solicitudes.forEach((s) => c[s.estado]++)
    return c
  }, [solicitudes])

  const filas = useMemo(() => {
    const q = busqueda.trim().toLowerCase()
    return solicitudes.filter(
      (s) =>
        (filtro === "todas" || s.estado === filtro) &&
        (!q || [s.nombre, s.comuna, s.telefono, s.email, s.tipoCliente, s.tipoTrabajo].some((v) => v.toLowerCase().includes(q)))
    )
  }, [solicitudes, busqueda, filtro])

  return (
    <div className="grid gap-8">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold sm:text-4xl">Solicitudes de cotización</h1>
          <p className="mt-2 text-muted-foreground">Revisa, contacta y da seguimiento a cada solicitud.</p>
        </div>
        <p className="text-sm text-muted-foreground">
          <span className="font-heading text-lg font-semibold text-foreground">{solicitudes.length}</span> en total
        </p>
      </header>

      <section aria-label="Resumen por estado" className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {ESTADOS.map((e) => (
          <button
            key={e}
            type="button"
            onClick={() => setFiltro(filtro === e ? "todas" : e)}
            aria-pressed={filtro === e}
            className="rounded-xl text-left outline-none focus-visible:ring-4 focus-visible:ring-ring/30"
          >
            <Card
              size="sm"
              accent={ACENTO_ESTADO[e]}
              className={filtro === e ? "border-primary/50 shadow-frost-lg" : "transition-shadow hover:shadow-frost-lg"}
            >
              <CardHeader>
                <CardTitle>{ESTADO_LABEL[e]}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="font-heading text-3xl font-bold tracking-tight">{conteo[e]}</p>
              </CardContent>
            </Card>
          </button>
        ))}
      </section>

      <section className="grid gap-4">
        <div className="flex flex-col gap-3 sm:flex-row">
          <div className="relative flex-1">
            <Label htmlFor="buscar" className="sr-only">Buscar solicitudes</Label>
            <SearchIcon className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden />
            <Input id="buscar" type="search" placeholder="Buscar por nombre, comuna, teléfono…" value={busqueda} onChange={(e) => setBusqueda(e.target.value)} className="pl-10" />
          </div>
          <Select value={filtro} onValueChange={(v) => setFiltro(v as Estado | "todas")}>
            <SelectTrigger className="sm:w-52" aria-label="Filtrar por estado">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="todas">Todos los estados</SelectItem>
              {ESTADOS.map((e) => (
                <SelectItem key={e} value={e}>{ESTADO_LABEL[e]}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <Table>
          <TableCaption>Haz clic en una fila para ver el detalle y cambiar su estado.</TableCaption>
          <TableHeader>
            <TableRow>
              <TableHead>Fecha</TableHead>
              <TableHead>Cliente</TableHead>
              <TableHead className="hidden md:table-cell">Comuna</TableHead>
              <TableHead className="hidden sm:table-cell">Trabajo</TableHead>
              <TableHead>Estado</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filas.length === 0 ? (
              <TableRow>
                <TableCell colSpan={5} className="py-14 text-center">
                  <InboxIcon className="mx-auto mb-3 size-8 text-muted-foreground/60" aria-hidden />
                  <p className="font-heading font-semibold">Sin resultados</p>
                  <p className="text-sm text-muted-foreground">Prueba con otra búsqueda o cambia el filtro.</p>
                </TableCell>
              </TableRow>
            ) : (
              filas.map((s) => (
                <TableRow
                  key={s.id}
                  tabIndex={0}
                  onClick={() => setAbiertaId(s.id)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault()
                      setAbiertaId(s.id)
                    }
                  }}
                  aria-label={`Ver solicitud de ${s.nombre}`}
                  className="cursor-pointer outline-none focus-visible:bg-accent/10 focus-visible:shadow-[inset_3px_0_0_var(--primary)]"
                >
                  <TableCell className="text-muted-foreground tabular-nums">{formatearFecha(s.fecha)}</TableCell>
                  <TableCell className="whitespace-normal">
                    <p className="font-semibold">{s.nombre}</p>
                    <p className="text-xs text-muted-foreground">{s.tipoCliente}</p>
                  </TableCell>
                  <TableCell className="hidden md:table-cell">{s.comuna}</TableCell>
                  <TableCell className="hidden sm:table-cell">{s.tipoTrabajo}</TableCell>
                  <TableCell>
                    <Badge variant={s.estado}>{ESTADO_LABEL[s.estado]}</Badge>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </section>

      <Dialog open={!!abierta} onOpenChange={(o) => !o && setAbiertaId(null)}>
        {abierta && (
          <DialogContent>
            <DialogHeader>
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant={abierta.estado}>{ESTADO_LABEL[abierta.estado]}</Badge>
                <span className="text-xs text-muted-foreground">{formatearFecha(abierta.fecha)}</span>
              </div>
              <DialogTitle>{abierta.nombre}</DialogTitle>
              <DialogDescription>
                {abierta.tipoTrabajo} · {abierta.tipoCliente}
              </DialogDescription>
            </DialogHeader>

            <div className="rounded-xl border bg-muted/50 p-4 leading-relaxed">{abierta.descripcion}</div>

            <dl className="grid gap-3 text-sm sm:grid-cols-2">
              <div className="flex items-center gap-2.5">
                <PhoneIcon className="size-4 text-primary" aria-hidden />
                <dt className="sr-only">Teléfono</dt>
                <dd><a className="font-medium hover:text-primary hover:underline" href={`tel:${abierta.telefono.replace(/\s/g, "")}`}>{abierta.telefono}</a></dd>
              </div>
              <div className="flex items-center gap-2.5">
                <MapPinIcon className="size-4 text-primary" aria-hidden />
                <dt className="sr-only">Comuna</dt>
                <dd className="font-medium">{abierta.comuna}</dd>
              </div>
              {abierta.email && (
                <div className="flex items-center gap-2.5 sm:col-span-2">
                  <MailIcon className="size-4 text-primary" aria-hidden />
                  <dt className="sr-only">Correo</dt>
                  <dd><a className="font-medium hover:text-primary hover:underline" href={`mailto:${abierta.email}`}>{abierta.email}</a></dd>
                </div>
              )}
            </dl>

            <div className="grid gap-2">
              <Label htmlFor="estado">Estado de la solicitud</Label>
              <Select
                value={abierta.estado}
                onValueChange={(v) => {
                  cambiarEstado(abierta.id, v as Estado)
                  toast.success(`Marcada como ${ESTADO_LABEL[v as Estado].toLowerCase()}`)
                }}
              >
                <SelectTrigger id="estado" className="w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {ESTADOS.map((e) => (
                    <SelectItem key={e} value={e}>{ESTADO_LABEL[e]}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <DialogFooter>
              <DialogClose asChild>
                <Button variant="outline">Cerrar</Button>
              </DialogClose>
              <Button variant="success" asChild>
                <a href={enlaceWhatsApp(abierta.telefono, abierta.nombre)} target="_blank" rel="noreferrer">
                  <MessageCircleIcon data-icon="inline-start" />
                  Escribir por WhatsApp
                </a>
              </Button>
            </DialogFooter>
          </DialogContent>
        )}
      </Dialog>
    </div>
  )
}
