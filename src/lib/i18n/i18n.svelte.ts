import { en, type MessageKey } from "./messages/en"
import { ja } from "./messages/ja"

export type Locale = "en" | "ja"

type MessageParams = Record<string, string | number>

const STORAGE_KEY = "hmkconf-locale"

const dictionaries = { en, ja } as const

function interpolate(template: string, params?: MessageParams) {
  if (!params) return template
  return template.replace(/\{(\w+)\}/g, (match, key: string) =>
    key in params ? String(params[key]) : match,
  )
}

class I18n {
  locale = $state<Locale>("en")
  #initialized = false

  init() {
    if (this.#initialized || typeof window === "undefined") return
    this.#initialized = true

    try {
      const stored = window.localStorage.getItem(STORAGE_KEY)
      if (stored === "en" || stored === "ja") {
        this.locale = stored
        return
      }
    } catch {
      // localStorage may be unavailable in private browsing.
    }

    if (navigator.language.toLowerCase().startsWith("ja")) {
      this.locale = "ja"
    }
  }

  set(locale: Locale) {
    this.locale = locale
    try {
      window.localStorage.setItem(STORAGE_KEY, locale)
    } catch {
      // Ignore storage failures; the in-memory locale still applies.
    }
  }

  t(key: MessageKey, params?: MessageParams) {
    return interpolate(dictionaries[this.locale][key] ?? en[key], params)
  }
}

export const i18n = new I18n()

export function t(key: MessageKey, params?: MessageParams) {
  return i18n.t(key, params)
}

export type { MessageKey }
