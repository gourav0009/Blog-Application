// A single reusable banner for both error and success messages, so every
// page reports failures and confirmations the same way.
export default function Alert({ type = "error", children, onDismiss }) {
  if (!children) return null;

  const styles =
    type === "success"
      ? "bg-moss/10 border-moss/30 text-moss-dark"
      : "bg-brick/10 border-brick/30 text-brick";

  return (
    <div
      className={`flex items-start justify-between gap-3 rounded-sm border px-4 py-3 text-sm ${styles}`}
      role={type === "error" ? "alert" : "status"}
    >
      <span>{children}</span>
      {onDismiss && (
        <button
          onClick={onDismiss}
          aria-label="Dismiss message"
          className="shrink-0 opacity-60 hover:opacity-100"
        >
          ✕
        </button>
      )}
    </div>
  );
}
