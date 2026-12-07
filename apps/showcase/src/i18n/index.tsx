import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';

export type ShowcaseLocale = 'zh' | 'en';

export interface I18nContextValue {
  locale: ShowcaseLocale;
  setLocale: (locale: ShowcaseLocale) => void;
  toggleLocale: () => void;
  /** Concise bilingual selector helper */
  bi: (zh: string, en: string) => string;
}

const I18nContext = createContext<I18nContextValue | null>(null);

export function I18nProvider({
  defaultLocale = 'zh',
  children,
}: {
  defaultLocale?: ShowcaseLocale;
  children: React.ReactNode;
}) {
  const [locale, setLocale] = useState<ShowcaseLocale>(defaultLocale);

  const toggleLocale = useCallback(() => {
    setLocale((prev) => (prev === 'zh' ? 'en' : 'zh'));
  }, []);

  const bi = useCallback(
    (zh: string, en: string) => (locale === 'zh' ? zh : en),
    [locale]
  );

  const value = useMemo(
    () => ({ locale, setLocale, toggleLocale, bi }),
    [locale, toggleLocale, bi]
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n(): I18nContextValue {
  const ctx = useContext(I18nContext);
  if (!ctx) {
    return {
      locale: 'zh',
      setLocale: () => {},
      toggleLocale: () => {},
      bi: (zh) => zh,
    };
  }
  return ctx;
}
