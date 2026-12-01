import type { Entry } from '@/lib/content';
import ProductMark from './ProductMark';

type DetailBodyProps = {
  entry: Entry;
  /** Sits opposite the dates. The tap sheet puts its close button here. */
  action?: React.ReactNode;
  /** The hover panel cannot be clicked, so only the tap sheet shows the link. */
  linked?: boolean;
};

const mono = 'font-[family-name:var(--font-jetbrains-mono)]';

export default function DetailBody({ entry, action, linked = false }: DetailBodyProps) {
  const { badge, metric } = entry;

  return (
    <div className="px-6 pb-5 pt-5">
      <div className="flex items-center justify-between gap-4">
        <p className={`${mono} text-[10px] uppercase tracking-[0.14em] text-faint`}>{entry.when}</p>
        {action}
      </div>

      <div className="mt-3 flex items-center gap-3">
        {badge && 'mark' in badge && (
          <ProductMark mark={badge.mark} accent={badge.accent} className="block h-6 w-6 shrink-0" />
        )}
        <div>
          <p className="text-[19px] font-semibold leading-tight tracking-[-0.028em]">{entry.name}</p>
          {entry.label && <p className={`mt-1.5 ${mono} text-[11px] text-faint`}>{entry.label}</p>}
        </div>
      </div>

      {metric && (
        <p className="mt-3.5 flex items-baseline gap-2.5">
          <b className="text-[21px] font-semibold tracking-[-0.03em]">{metric.value}</b>
          <span className={`${mono} text-[10px] uppercase tracking-[0.1em] text-faint`}>{metric.label}</span>
        </p>
      )}

      <p className="mt-2.5 text-[13.5px] leading-[1.62] text-[#d6d6d6]">{entry.description}</p>

      {entry.details.length > 0 && (
        <ul className="mt-3">
          {entry.details.map((line) => (
            <li key={line} className="border-t border-hair py-[7px] text-[12.5px] leading-[1.58] text-muted">
              {line}
            </li>
          ))}
        </ul>
      )}

      {entry.stack.length > 0 && (
        <p className={`mt-3 ${mono} text-[10px] uppercase tracking-[0.06em] text-faint`}>{entry.stack.join(' · ')}</p>
      )}

      {linked && entry.href && (
        <a href={entry.href} className={`mt-4 inline-block ${mono} text-[11px] text-fg`}>
          {entry.label} →
        </a>
      )}
    </div>
  );
}
