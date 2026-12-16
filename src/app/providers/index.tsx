import { ThemeProvider } from "./ThemeProvider"
import { LangProvider } from "./LangProvider"

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <LangProvider>
      <ThemeProvider>{children}</ThemeProvider>
    </LangProvider>
  )
}
