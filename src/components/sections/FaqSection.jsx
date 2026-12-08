import { getFaq } from '@/lib/data';
import { cn } from '@/lib/utils';
import Section from '@/components/ui/Section';
import SectionHeading from '@/components/ui/SectionHeading';
import Accordion from '@/components/ui/Accordion';
import Reveal from '@/components/ui/Reveal';

export function FaqList({ items, columns = true }) {
  return (
    <Accordion
      className={cn('mt-6 grid items-start gap-2.5', columns && 'md:grid-cols-2')}
      itemClassName="rounded-2xl border border-line bg-white"
      buttonClassName="min-h-[56px] justify-between gap-3 px-[18px] py-[17px]"
      panelClassName="px-[18px] pb-[18px] text-muted"
      renderIcon={(open) => (
        <span aria-hidden="true" className="flex-none text-[1.4rem] leading-none text-deep">
          {open ? '−' : '+'}
        </span>
      )}
      items={items.map((f, i) => ({
        id: `faq-${i}`,
        header: <span>{f.q}</span>,
        content: <p>{f.a}</p>,
      }))}
    />
  );
}

export default function FaqSection({ headingAs }) {
  const f = getFaq();
  return (
    <Section id="faq">
      <SectionHeading eyebrow={f.eyebrow} title={f.title} as={headingAs} />
      <Reveal>
        <FaqList items={f.items} />
      </Reveal>
    </Section>
  );
}
