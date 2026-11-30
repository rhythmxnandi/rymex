export default function Tag({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-black/15 bg-white/50 px-3 py-1 text-[11px] text-neutral-700">
      <span className="h-1.5 w-1.5 rounded-full bg-neutral-400" aria-hidden />
      {children}
    </span>
  );
}
