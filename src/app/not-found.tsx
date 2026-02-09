import Link from "next/link";

export default function NotFound() {
  return (
    <section className="error-page">
      <h1 className="h1 error-page__title">Ups, ta strona zniknęła.</h1>
      <p className="body-lg error-page__subtitle">Wygląda na to, że ta strona nie istnieje :(</p>
      <Link href="/" className="btn btn--medium btn--secondary">Przejdź na stronę główną</Link>
    </section>
  );
}
