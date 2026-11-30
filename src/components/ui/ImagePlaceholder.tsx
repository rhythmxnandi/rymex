type Props = { label: string; className?: string; dark?: boolean };

/** Swap this for <Image /> from next/image once real assets are ready. */
export default function ImagePlaceholder({ label, className = "", dark = false }: Props) {
  return (
    <div
      role="img"
      aria-label={`${label} placeholder`}
      className={`flex flex-col items-center justify-center gap-2 border-2 border-dashed text-center text-xs font-medium ${
        dark ? "border-white/30 bg-white/5 text-white/60" : "border-black/25 bg-black/5 text-black/50"
      } ${className}`}
    >
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <circle cx="9" cy="9" r="1.5" />
        <path d="m21 15-5-5L5 21" />
      </svg>
      <span>{label}</span>
    </div>
  );
}
