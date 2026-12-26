import { earlier } from '@/lib/content';
import SectionLabel from './SectionLabel';

export default function Earlier() {
  return (
    <section id={earlier.cue.id} className="mt-9 scroll-mt-9 sm:mt-11 sm:scroll-mt-11">
      <SectionLabel>Earlier</SectionLabel>
      <p className="mt-3 max-w-[60ch] text-[13.5px] leading-[1.65] text-muted">{earlier.summary}</p>
      <p className="mt-2.5 font-[family-name:var(--font-jetbrains-mono)] text-[10px] uppercase leading-[2] tracking-[0.06em] text-faint">
        {earlier.roles.join(' · ')}
      </p>
    </section>
  );
}
