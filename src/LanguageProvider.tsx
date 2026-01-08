import React, { createContext, useCallback, useMemo, useState } from 'react'
import { detectLanguage, type I18nKey, type Language, t as translate } from './i18n'

type LanguageContextValue = {
  lang: Language
  setLang: (lang: Language) => void
  t: (key: I18nKey) => string
}

export const LanguageContext = createContext<LanguageContextValue | null>(null)

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Language>(() => detectLanguage())

  const setLang = useCallback((next: Language) => {
    setLangState(next)
    localStorage.setItem('ttk.lang', next)
  }, [])

  const t = useCallback(
    (key: I18nKey) => {
      return translate(lang, key)
    },
    [lang],
  )

  const value = useMemo(() => ({ lang, setLang, t }), [lang, setLang, t])

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

export function useI18n() {
  const ctx = React.useContext(LanguageContext)
  if (!ctx) throw new Error('useI18n must be used within LanguageProvider')
  return ctx
}
