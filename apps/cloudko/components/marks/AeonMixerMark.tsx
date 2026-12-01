type MarkProps = { className?: string };

/** Drawn for this site: three channel faders. Aeon Mixer has no mark of its own yet. */
export default function AeonMixerMark({ className }: MarkProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} role="img" aria-label="Aeon Mixer">
      <path
        d="M6 3v18M12 3v18M18 3v18M3.5 15h5M9.5 8h5M15.5 13h5"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}
