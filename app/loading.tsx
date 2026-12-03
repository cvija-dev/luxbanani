export default function Loading() {
  return (
    <div className="flex-1 flex items-center justify-center py-section" role="status" aria-live="polite">
      <span className="font-label text-label-sm uppercase text-light-secondary tracking-widest">Učitavanje…</span>
    </div>
  );
}
