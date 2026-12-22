import { BrowserRouter, Route, Routes } from "react-router-dom"
import { ThemeProvider } from "@/lib/theme"
import { Toaster } from "@/components/ui/sonner"
import { AppShell } from "@/components/AppShell"
import { SolicitarCotizacion } from "@/pages/SolicitarCotizacion"
import { PanelSolicitudes } from "@/pages/PanelSolicitudes"

export default function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<AppShell />}>
            <Route index element={<SolicitarCotizacion />} />
            <Route path="admin" element={<PanelSolicitudes />} />
          </Route>
        </Routes>
      </BrowserRouter>
      <Toaster />
    </ThemeProvider>
  )
}
