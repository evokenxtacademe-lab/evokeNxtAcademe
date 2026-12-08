import { getSchedule } from '@/lib/data';
import { cn } from '@/lib/utils';
import Section from '@/components/ui/Section';
import SectionHeading from '@/components/ui/SectionHeading';
import { RevealGroup, RevealItem } from '@/components/ui/Reveal';

const dayTone = {
  live: 'border-mint bg-mint-soft',
  test: 'border-gold bg-[#FDF6E3]',
  self: 'border-line bg-white',
};

export default function Week() {
  const s = getSchedule();
  return (
    <Section id="week">
      <SectionHeading eyebrow={s.eyebrow} title={s.title} lead={s.lead} />
      <RevealGroup as="ol" stagger={0.05} className="mt-[26px] grid gap-2 md:grid-cols-7">
        {s.week.map((d) => (
          <RevealItem
            as="li"
            key={d.day}
            className={cn(
              'grid grid-cols-[54px_1fr] items-center gap-3.5 rounded-2xl border px-3.5 py-3 md:grid-cols-1 md:content-start md:gap-1.5 md:px-3 md:py-4',
              dayTone[d.type],
            )}
          >
            <b className="font-display text-base text-deep">{d.day}</b>
            <div>
              <span className="block font-bold">{d.title}</span>
              <small className="text-muted">{d.detail}</small>
            </div>
          </RevealItem>
        ))}
      </RevealGroup>
    </Section>
  );
}
