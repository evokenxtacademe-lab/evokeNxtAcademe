import { getCareers } from '@/lib/data';
import Section from '@/components/ui/Section';
import SectionHeading from '@/components/ui/SectionHeading';
import { RevealGroup, RevealItem } from '@/components/ui/Reveal';

export default function Careers() {
  const c = getCareers();
  return (
    <Section id="careers">
      <SectionHeading eyebrow={c.eyebrow} title={c.title} lead={c.lead} />
      <RevealGroup as="ul" stagger={0.06} className="mt-[22px] flex flex-wrap gap-[9px]">
        {c.roles.map((r) => (
          <RevealItem
            as="li"
            key={r.title}
            className="rounded-[14px] border border-line bg-white px-4 py-[11px] text-[.95rem] font-bold transition-[transform,border-color] duration-200 hover:-translate-y-0.5 hover:border-mint"
          >
            {r.title}
            <small className="block text-[.78rem] font-medium text-muted">{r.sub}</small>
          </RevealItem>
        ))}
      </RevealGroup>
    </Section>
  );
}
