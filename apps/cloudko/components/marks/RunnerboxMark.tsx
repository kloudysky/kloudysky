type MarkProps = { className?: string };

/** The dot grid from runnerbox.dev/public/favicon.svg, without its background tile. */
export default function RunnerboxMark({ className }: MarkProps) {
  return (
    <svg viewBox="3 5 26 22" className={className} role="img" aria-label="runnerbox">
      <g fill="#ff4438">
        <circle cx="7" cy="9" r="2" />
        <circle cx="13" cy="9" r="2" />
        <circle cx="19" cy="9" r="2" />
        <circle cx="25" cy="9" r="2" />
      </g>
      <g fill="#8c8c8c">
        <circle cx="7" cy="16" r="2" />
        <circle cx="13" cy="16" r="2" />
        <circle cx="19" cy="16" r="2" />
        <circle cx="7" cy="23" r="2" />
      </g>
    </svg>
  );
}
