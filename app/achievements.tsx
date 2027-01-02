export default function Achievements({ it }: { it: boolean }) {
  const description = it
    ? "La luce gialla lampeggia e la basculante scende fino a chiudersi con un clac."
    : "A yellow light flashes as the garage door comes down and clicks shut.";

  return (
    <>
      <h1 lang="en">Achievements</h1>
      <article id="garage">
        <h2>{it ? "La basculante del garage" : "My garage door"}</h2>
        <p>{it
          ? "Sono riuscito ad automatizzare la basculante del garage. Ora basta un clic e si chiude da sola."
          : "I finally got my garage door to close on its own. All it takes now is one click."}</p>
        <p>{it
          ? "La parte che mi dà più soddisfazione è quel «clac» alla fine."
          : "My favourite part is that little clunk at the end."}</p>
        <video
          controls playsInline preload="none"
          width="540" height="960"
          aria-label={description}
          poster="/achievements/garage.webp"
          src="/achievements/garage.mp4"
        >
          <a href="/achievements/garage.mp4">{description}</a>
        </video>
      </article>
    </>
  );
}
