import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react"

type Theme = "light" | "dark" | "system"
const KEY = "friocenter.theme"

const ThemeContext = createContext<{
  theme: Theme
  resolvedTheme: "light" | "dark"
  setTheme: (t: Theme) => void
}>({ theme: "light", resolvedTheme: "light", setTheme: () => {} })

const prefiereOscuro = () => window.matchMedia("(prefers-color-scheme: dark)").matches

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>(() => (localStorage.getItem(KEY) as Theme) || "light")
  const [sistemaOscuro, setSistemaOscuro] = useState(prefiereOscuro)

  useEffect(() => {
    const mq = window.matchMedia("(prefers-color-scheme: dark)")
    const on = () => setSistemaOscuro(mq.matches)
    mq.addEventListener("change", on)
    return () => mq.removeEventListener("change", on)
  }, [])

  const resolvedTheme = theme === "system" ? (sistemaOscuro ? "dark" : "light") : theme

  useEffect(() => {
    document.documentElement.classList.toggle("dark", resolvedTheme === "dark")
  }, [resolvedTheme])

  const value = useMemo(
    () => ({
      theme,
      resolvedTheme,
      setTheme: (t: Theme) => {
        localStorage.setItem(KEY, t)
        setTheme(t)
      },
    }),
    [theme, resolvedTheme]
  )

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}

export const useTheme = () => useContext(ThemeContext)
