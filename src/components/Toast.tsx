interface ToastProps {
  message: string | null;
}

export function Toast({ message }: ToastProps) {
  if (!message) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-6 right-6 z-50 px-4 py-3 rounded-md bg-surface-container-high border border-primary/40 text-on-surface font-label text-label-md shadow-xl"
    >
      {message}
    </div>
  );
}
