export default function PageLoader() {
  return (
    <div className="grid min-h-[60vh] place-items-center" role="status" aria-live="polite">
      <span className="sr-only">Loading…</span>
      <span
        aria-hidden="true"
        className="h-10 w-10 animate-spin rounded-full border-4 border-mint-soft border-t-mint"
      />
    </div>
  );
}
