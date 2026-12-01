import { timeline, type TimelinePart } from '@/lib/content';

const toYearAndMonth = (month: string) => month.split('-').map(Number) as [number, number];
const [startYear, startMonth] = toYearAndMonth(timeline.start);

/** Whole months between the strip's first month and the given one. */
const monthsIn = (year: number, month: number) => (year - startYear) * 12 + (month - startMonth);
const offsetOf = (month: string) => monthsIn(...toYearAndMonth(month));

/**
 * Five years as three lanes on one clock. Every part carries its start (--s) and
 * length (--l) in months, and globals.css turns those into a single left-to-right
 * draw that plays once on load. The strip ends at the month the site was built.
 */
export default function Timeline() {
  const today = new Date();
  const total = monthsIn(today.getFullYear(), today.getMonth() + 1) + 1;
  const percent = (months: number) => `${(months / total) * 100}%`;

  const januaries = Array.from({ length: today.getFullYear() - startYear }, (_, i) => startYear + i + 1);

  const renderPart = (part: TimelinePart) => {
    const label = <span className={part.hideLabelOnPhone ? 'strip-wide-only' : undefined}>{part.label}</span>;

    if ('at' in part) {
      const at = offsetOf(part.at);
      return (
        <div
          key={part.entry}
          tabIndex={0}
          data-detail={part.entry}
          className="strip-tick"
          style={{ left: percent(at), '--s': at } as React.CSSProperties}
        >
          {label}
        </div>
      );
    }

    const from = offsetOf(part.from);
    const length = (part.to ? offsetOf(part.to) : total) - from;
    return (
      <div
        key={part.entry}
        tabIndex={0}
        data-detail={part.entry}
        className={`strip-span strip-span-${part.tone}`}
        style={{ left: percent(from), width: percent(length), '--s': from, '--l': length } as React.CSSProperties}
      >
        <i />
        {label}
      </div>
    );
  };

  return (
    <div className="strip mt-4" style={{ '--total': total } as React.CSSProperties}>
      {timeline.lanes.map((lane) => (
        <div key={lane.label} className="strip-lane">
          <p>{lane.label}</p>
          <div className="strip-track">{lane.parts.map(renderPart)}</div>
        </div>
      ))}
      <div className="strip-lane strip-years" aria-hidden>
        <p />
        <div className="strip-track">
          {januaries.map((year) => {
            const at = monthsIn(year, 1);
            return (
              <span key={year} style={{ left: percent(at), '--s': at } as React.CSSProperties}>
                {year}
              </span>
            );
          })}
        </div>
      </div>
    </div>
  );
}
