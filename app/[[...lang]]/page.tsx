import { language, type Route } from "../language";
import Achievements from "../achievements";

export default async function Home({ params }: Route) {
  const { lang } = await params;
  const locale = language(lang);
  const it = locale === "it";
  const achievements = lang?.[1] === "achievements";
  const path = achievements ? "achievements/" : "";
  const name = <>davus<span>.</span>io</>;

  return (
    <main>
      <header>
        {achievements
          ? <a className="home" href={`/${locale}/`}>{name}</a>
          : <h1>{name}</h1>}
        <nav aria-label={it ? "Lingua" : "Language"}>
          {it ? <strong aria-current="page">IT</strong> : <a href={`/it/${path}`} hrefLang="it" lang="it" aria-label="Italiano">IT</a>}
          {" / "}
          {it ? <a href={`/en/${path}`} hrefLang="en" lang="en" aria-label="English">EN</a> : <strong aria-current="page">EN</strong>}
        </nav>
      </header>
      <hr />
      {achievements ? <Achievements it={it} /> : <Intro it={it} />}
    </main>
  );
}

function Intro({ it }: { it: boolean }) {
  return (
    <>
      <p>
        {it ? "Ciao, sono " : "Hi, I’m "}<strong>Davide Carpini</strong>.
        {it ? " Faccio cose." : " I make things."}
      </p>
      <p><a href={it ? "/it/achievements/" : "/en/achievements/"}>Achievements</a></p>
      <nav aria-label={it ? "Contatti" : "Contact"}>
        <a href="https://github.com/davidecarpini" rel="me">GitHub</a>
        {" · "}
        <a href="https://www.linkedin.com/in/davide-carpini/" rel="me">LinkedIn</a>
      </nav>
    </>
  );
}
