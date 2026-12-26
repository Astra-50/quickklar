import { Link } from "react-router-dom";

const NotFound = () => (
  <main className="qk-wrap flex min-h-screen flex-col items-start justify-center">
    <h1 className="qk-h2">Diese Seite gibt es nicht</h1>
    <p className="mt-4 text-lg text-brand-steel">Der Link ist veraltet oder falsch geschrieben.</p>
    <Link to="/" className="qk-btn-action mt-6">Zur Startseite</Link>
  </main>
);

export default NotFound;
