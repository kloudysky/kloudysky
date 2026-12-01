import { sections, timeline } from '@/lib/content';
import ClosingVerse from './ClosingVerse';
import Earlier from './Earlier';
import EntryRow from './EntryRow';
import SectionLabel from './SectionLabel';
import Timeline from './Timeline';
import WritingSection from './WritingSection';

export default function Feed() {
  let revealIndex = 0;

  return (
    <div className="min-w-0 px-5 pb-8 pt-7 sm:px-10 sm:pb-11 sm:pt-11">
      {/* Not a .reveal: the strip draws itself in CSS, so it must not wait on the observer. */}
      <section>
        <SectionLabel meta={timeline.startLabel}>Five years</SectionLabel>
        <Timeline />
      </section>
      {sections.map((section) => (
        <section key={section.name} className="mt-9 sm:mt-11">
          <div className="reveal" style={{ '--i': revealIndex++ } as React.CSSProperties}>
            <SectionLabel mark={section.mark} role={section.role} meta={section.meta}>
              {section.name}
            </SectionLabel>
          </div>
          <ul>
            {section.entries.map((entry) => (
              <EntryRow key={entry.id} entry={entry} index={revealIndex++} />
            ))}
          </ul>
        </section>
      ))}
      <WritingSection />
      <div className="reveal" style={{ '--i': revealIndex++ } as React.CSSProperties}>
        <Earlier />
      </div>
      <div className="reveal" style={{ '--i': revealIndex++ } as React.CSSProperties}>
        <ClosingVerse />
      </div>
    </div>
  );
}
