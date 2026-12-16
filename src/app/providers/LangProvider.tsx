import { createContext, useCallback, useContext, useEffect, useState } from "react"

export type Lang = "fr" | "en"

interface LangContextValue {
  lang: Lang
  toggleLang: () => void
}

const LangContext = createContext<LangContextValue | null>(null)

function readStored(): Lang {
  try {
    const v = localStorage.getItem("lang")
    if (v === "fr" || v === "en") return v
  } catch {
    // ignore storage errors
  }
  return "fr"
}

function saveStored(lang: Lang) {
  try {
    localStorage.setItem("lang", lang)
  } catch {
    // ignore storage errors
  }
}

export function LangProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>(readStored)

  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])

  const toggleLang = useCallback(() => {
    setLangState((prev) => {
      const next: Lang = prev === "fr" ? "en" : "fr"
      saveStored(next)
      return next
    })
  }, [])

  return <LangContext.Provider value={{ lang, toggleLang }}>{children}</LangContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export function useLangContext(): LangContextValue {
  const ctx = useContext(LangContext)
  if (!ctx) throw new Error("useLang must be used inside LangProvider")
  return ctx
}
