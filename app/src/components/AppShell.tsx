import { NavLink, Outlet } from "react-router-dom"
import { useTheme } from "@/lib/theme"
import { MoonIcon, SnowflakeIcon, SunIcon } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

const links = [
  { to: "/", label: "Solicitar cotización", end: true },
  { to: "/admin", label: "Panel de solicitudes", end: false },
]

export function AppShell() {
  const { resolvedTheme, setTheme } = useTheme()
  const oscuro = resolvedTheme === "dark"

  return (
    <div className="flex min-h-svh flex-col">
      <header className="sticky top-0 z-40 border-b bg-background/75 backdrop-blur-lg">
        <div className="mx-auto flex h-16 max-w-6xl items-center gap-2 px-3 sm:gap-4 sm:px-6">
          <NavLink to="/" className="flex shrink-0 items-center gap-2 rounded-lg sm:gap-2.5 outline-none focus-visible:ring-4 focus-visible:ring-ring/30">
            <span className="grid size-9 place-items-center rounded-xl bg-linear-to-br from-primary to-accent text-white shadow-frost">
              <SnowflakeIcon className="size-5" aria-hidden />
            </span>
            <span className="font-heading text-lg font-bold tracking-tight">
              Frio<span className="text-primary">Center</span>
            </span>
          </NavLink>

          <nav aria-label="Principal" className="ml-auto flex items-center gap-1 rounded-xl border bg-card/70 p-1">
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.end}
                className={({ isActive }) =>
                  cn(
                    "rounded-lg px-2.5 py-1.5 text-sm font-semibold sm:px-3 whitespace-nowrap text-muted-foreground transition-colors outline-none hover:text-foreground focus-visible:ring-4 focus-visible:ring-ring/30",
                    isActive && "bg-secondary text-secondary-foreground"
                  )
                }
              >
                <span className="sm:hidden">{l.to === "/" ? "Cotizar" : "Panel"}</span>
                <span className="hidden sm:inline">{l.label}</span>
              </NavLink>
            ))}
          </nav>

          <Button
            variant="ghost"
            size="icon"
            className="shrink-0"
            onClick={() => setTheme(oscuro ? "light" : "dark")}
            aria-label={oscuro ? "Cambiar a modo claro" : "Cambiar a modo oscuro"}
          >
            {oscuro ? <SunIcon /> : <MoonIcon />}
          </Button>
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6 sm:py-12">
        <Outlet />
      </main>

      <footer className="border-t py-6 text-center text-xs text-muted-foreground">
        FrioCenter SpA · Climatización y refrigeración · Concepción
      </footer>
    </div>
  )
}
