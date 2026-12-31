import { language, type Route } from "../language";

export default async function Home({ params }: Route) {
  const it = language((await params).lang) === "it";

  return (
    <main>
      <header>
        <h1>davus<span>.</span>io</h1>
        <nav aria-label={it ? "Lingua" : "Language"}>
          {it ? <strong aria-current="page">IT</strong> : <a href="/it/" hrefLang="it" lang="it" aria-label="Italiano">IT</a>}
          {" / "}
          {it ? <a href="/en/" hrefLang="en" lang="en" aria-label="English">EN</a> : <strong aria-current="page">EN</strong>}
        </nav>
      </header>
      <hr />
      <p>
        {it ? "Ciao, sono " : "Hi, I’m "}<strong>Davide Carpini</strong>.
        {it ? " Faccio cose." : " I make things."}
      </p>
      <nav aria-label={it ? "Contatti" : "Contact"}>
        <a href="https://github.com/davidecarpini" rel="me">GitHub</a>
        {" · "}
        <a href="https://www.linkedin.com/in/davide-carpini/" rel="me">LinkedIn</a>
        {" · "}
        <a href="mailto:carpini.davide@gmail.com">Email</a>
      </nav>
    </main>
  );
}
