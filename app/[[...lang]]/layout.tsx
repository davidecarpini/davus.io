import type { ReactNode } from "react";
import { language, type Route } from "../language";
import "../globals.css";

export const dynamicParams = false;

export function generateStaticParams() {
  return [
    { lang: [] },
    { lang: ["it"] }, { lang: ["en"] },
    { lang: ["it", "achievements"] }, { lang: ["en", "achievements"] },
  ];
}

export async function generateMetadata({ params }: Route) {
  const { lang } = await params;
  const locale = language(lang);
  const achievements = lang?.[1] === "achievements";
  const path = achievements ? "achievements/" : "";
  const url = (locale: string) => `https://davus.io/${locale}/${path}`;
  return {
    title: achievements ? "Achievements — davus.io" : "davus.io — Davide Carpini",
    description: achievements
      ? (locale === "it" ? "Le cose che sono riuscito a fare." : "Things I’ve managed to do.")
      : (locale === "it" ? "Il sito personale di Davide Carpini." : "Davide Carpini’s personal website."),
    alternates: {
      canonical: url(locale),
      languages: { it: url("it"), en: url("en") },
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
            } else if (['it', 'en'].includes(path.split('/')[1])) {
              localStorage.setItem('davus.lang', document.documentElement.lang);
            }
          } catch {}
        ` }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
