import { Link, useRouteError } from 'react-router-dom';

/** Last-resort error boundary for the router (e.g. a lazy chunk failed to load). */
export default function RouteError() {
  const error = useRouteError();
  if (import.meta.env.DEV) console.error(error);
  return (
    <main className="grid min-h-screen place-items-center bg-paper p-6 text-center">
      <div>
        <h1 className="text-[2rem]">Something went wrong.</h1>
        <p className="mx-auto mt-3 text-muted">
          Please refresh the page. If it keeps happening, message us on WhatsApp.
        </p>
        <Link to="/" className="mt-6 inline-block font-bold text-deep underline">
          Back to home
        </Link>
      </div>
    </main>
  );
}
