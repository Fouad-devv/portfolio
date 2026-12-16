export type { Lang } from "@/app/providers/LangProvider"
export { useLangContext } from "@/app/providers/LangProvider"

import { useLangContext } from "@/app/providers/LangProvider"
import type { Lang } from "@/app/providers/LangProvider"

export function useLang(): Lang {
  return useLangContext().lang
}
