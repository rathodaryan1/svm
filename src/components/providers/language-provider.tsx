"use client";

import React, { createContext, useContext, useSyncExternalStore } from "react";
import { dictionaries, type Locale } from "@/lib/i18n/dictionaries";

interface LanguageContextValue {
  locale: Locale;
  t: (typeof dictionaries)["en"] | (typeof dictionaries)["gu"];
  setLocale: (nextLocale: Locale) => void;
  toggleLocale: () => void;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);
const LANG_EVENT = "svcca-lang-change";

function readClientLocale(): Locale {
  if (typeof window === "undefined") return "en";
  const urlParams = new URLSearchParams(window.location.search);
  const queryLang = urlParams.get("lang");
  if (queryLang === "gu" || queryLang === "en") {
    return queryLang;
  }
  const match = document.cookie.match(/(?:^|;\s*)svcca_lang=(en|gu)/);
  if (match) return match[1] as Locale;

  try {
    const stored = localStorage.getItem("svcca_lang");
    if (stored === "gu" || stored === "en") return stored;
  } catch {
    // Ignore storage errors
  }
  return "en";
}

function subscribeLocale(callback: () => void) {
  window.addEventListener(LANG_EVENT, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(LANG_EVENT, callback);
    window.removeEventListener("storage", callback);
  };
}

export function LanguageProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const locale = useSyncExternalStore<Locale>(
    subscribeLocale,
    readClientLocale,
    () => "en"
  );

  const setLocale = (nextLocale: Locale) => {
    document.documentElement.lang = nextLocale;
    document.cookie = `svcca_lang=${nextLocale}; path=/; max-age=31536000; SameSite=Lax`;
    try {
      localStorage.setItem("svcca_lang", nextLocale);
    } catch {
      // Ignore storage errors
    }
    window.dispatchEvent(new Event(LANG_EVENT));
  };

  const toggleLocale = () => {
    setLocale(locale === "en" ? "gu" : "en");
  };

  const t = dictionaries[locale];

  return (
    <LanguageContext.Provider value={{ locale, t, setLocale, toggleLocale }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error("useLanguage must be used within LanguageProvider");
  }
  return ctx;
}
