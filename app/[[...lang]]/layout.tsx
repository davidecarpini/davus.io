import type { ReactNode } from "react";
import { language, type Route } from "../language";
import "../globals.css";

export const dynamicParams = false;

export function generateStaticParams() {
  return [{ lang: [] }, { lang: ["it"] }, { lang: ["en"] }];
}

export async function generateMetadata({ params }: Route) {
  const locale = language((await params).lang);
  return {
    title: "davus.io — Davide Carpini",
    description: locale === "it" ? "Il sito personale di Davide Carpini." : "Davide Carpini’s personal website.",
    alternates: {
      canonical: "https://davus.io/" + locale + "/",
      languages: { it: "https://davus.io/it/", en: "https://davus.io/en/" },
    },
  };
}

export default async function Layout({ children, params }: Route & { children: ReactNode }) {
  const { lang } = await params;
  return (
    <html lang={language(lang)}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: `
          try {
            const path = location.pathname;
            if (path === '/') {
              const lang = localStorage.getItem('davus.lang') || navigator.language.split('-')[0];
              if (lang === 'en') location.replace('/en/' + location.search + location.hash);
            } else if (['/it', '/en', '/it/', '/en/'].includes(path)) {
              localStorage.setItem('davus.lang', document.documentElement.lang);
            }
          } catch {}
        ` }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
