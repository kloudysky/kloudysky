import type { Entry } from '@/lib/content';
import ProductMark from './ProductMark';

type EntryRowProps = {
  entry: Entry;
  /** Drives the entrance stagger via the --i custom property. */
  index: number;
};

const mono = 'font-[family-name:var(--font-jetbrains-mono)]';
const badgeCell = 'row-span-4 sm:row-span-3';
const row =
  'group grid cursor-pointer grid-cols-[28px_1fr] items-baseline gap-x-3 gap-y-1 border-b border-hair py-4 outline-none transition-[padding-left,background-color] duration-300 ease-[var(--ease)] hover:bg-white/[0.02] hover:pl-2.5 focus-visible:bg-white/[0.02] sm:grid-cols-[26px_1fr_auto] sm:gap-x-4';

/** Links out when the entry has somewhere to go. Either way, DetailPanel picks it up through data-detail. */
export default function EntryRow({ entry, index }: EntryRowProps) {
  const { badge, metric } = entry;

  const body = (
    <>
      {badge && 'mark' in badge && (
        <ProductMark
          mark={badge.mark}
          accent={badge.accent}
          className={`${badgeCell} mt-1 block h-[19px] w-[19px] transition-transform duration-300 ease-[var(--ease)] group-hover:scale-110`}
        />
      )}
      {badge && 'year' in badge && (
        <span className={`${badgeCell} ${mono} text-[10px] text-faint`}>{badge.year}</span>
      )}

      <span className="flex flex-wrap items-baseline gap-x-2.5 text-[15.5px] font-semibold tracking-[-0.014em]">
        {entry.name}
        <span
          className={`${mono} text-[11px] font-normal text-faint transition-colors duration-300 group-hover:text-muted`}
        >
          {entry.label}
        </span>
        {entry.href && (
          <span
            aria-hidden
            className="-translate-x-1.5 text-xs text-faint opacity-0 transition-[opacity,transform] duration-300 ease-[var(--ease)] group-hover:translate-x-0 group-hover:opacity-100"
          >
            →
          </span>
        )}
      </span>

      {metric && (
        <span className="col-start-2 mt-2 whitespace-nowrap sm:col-start-3 sm:row-span-3 sm:mt-0 sm:self-center sm:pl-4 sm:text-right">
          <span
            className={
              metric.size === 'lg'
                ? 'text-lg font-semibold tabular-nums tracking-[-0.02em] sm:block'
                : 'text-[12.5px] font-medium text-muted sm:block'
            }
          >
            {metric.value}
          </span>
          <span className={`ml-2 ${mono} text-[9.5px] uppercase tracking-[0.1em] text-faint sm:ml-0 sm:mt-1 sm:block`}>
            {metric.label}
          </span>
        </span>
      )}

      <span className="col-start-2 max-w-[56ch] text-[13.5px] leading-[1.58] text-muted">{entry.description}</span>
      <span className={`col-start-2 mt-1.5 ${mono} text-[10px] uppercase tracking-[0.06em] text-faint`}>
        {entry.stack.join(' · ')}
      </span>
    </>
  );

  return (
    <li className="reveal" style={{ '--i': index } as React.CSSProperties}>
      {entry.href ? (
        <a href={entry.href} data-detail={entry.id} className={row}>
          {body}
        </a>
      ) : (
        <div tabIndex={0} data-detail={entry.id} className={row}>
          {body}
        </div>
      )}
    </li>
  );
}
