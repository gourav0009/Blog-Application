export default function LoadingSpinner({ label = "Loading" }) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 py-20 text-ink-soft">
      <div
        className="h-8 w-8 rounded-full border-2 border-line border-t-moss animate-spin"
        role="status"
        aria-label={label}
      />
      <p className="text-xs uppercase tracking-wider">{label}</p>
    </div>
  );
}
