import { Link } from 'react-router-dom';
import { ChevronDown, MessageCircle } from 'lucide-react';
import { getPapersByLevel, getPapersContent, getSite } from '@/lib/data';
import { cn, whatsappLink } from '@/lib/utils';
import Section from '@/components/ui/Section';
import SectionHeading from '@/components/ui/SectionHeading';
import Accordion from '@/components/ui/Accordion';
import Button from '@/components/ui/Button';
import Reveal from '@/components/ui/Reveal';

export function PaperRow({ paper }) {
  return (
    <Link
      to={`/courses/${paper.code}`}
      className="group flex items-center gap-3 rounded-xl border border-line bg-white px-3 py-2.5 text-[.95rem] no-underline transition-[border-color,transform] duration-150 hover:translate-x-1 hover:border-deep"
    >
      <code className="min-w-[48px] flex-none rounded-lg bg-mint-soft px-[9px] py-[3px] text-center font-display text-[.85rem] font-bold text-deep transition-colors group-hover:bg-deep group-hover:text-mint">
        {paper.code}
      </code>
      <span className="flex-1">{paper.name}</span>
    </Link>
  );
}

export default function PapersByLevel() {
  const content = getPapersContent();
  const levels = getPapersByLevel();
  const { contact } = getSite();

  return (
    <Section id="courses" tone="white">
      <SectionHeading eyebrow={content.eyebrow} title={content.title} lead={content.lead} />
      <Reveal>
        <Accordion
          className="mt-[26px] grid items-start gap-3 md:grid-cols-3"
          itemClassName="overflow-hidden rounded-[18px] border border-line bg-paper"
          buttonClassName="min-h-[64px] gap-3.5 p-[18px]"
          panelClassName="grid gap-2 px-[18px] pb-[18px]"
          defaultOpen={[levels[0].id]}
          renderIcon={(open) => (
            <ChevronDown
              size={20}
              aria-hidden="true"
              className={cn('flex-none transition-transform duration-200', open && 'rotate-180')}
            />
          )}
          items={levels.map((l) => ({
            id: l.id,
            header: (
              <>
                <span
                  aria-hidden="true"
                  className="grid h-10 w-10 flex-none place-items-center rounded-xl bg-deep font-display font-extrabold text-mint"
                >
                  {l.n}
                </span>
                <span className="flex-1">
                  <b className="block font-display text-[1.12rem]">{l.name}</b>
                  <span className="text-[.88rem] font-normal text-muted">{l.summary}</span>
                </span>
              </>
            ),
            content: l.papers.map((p) => <PaperRow key={p.code} paper={p} />),
          }))}
        />
      </Reveal>
      <p className="mt-4 text-[.92rem] text-muted">{content.note}</p>
      <div className="mt-5 flex flex-col gap-3 sm:flex-row">
        <Button
          variant="line"
          block
          className="sm:max-w-[340px]"
          href={whatsappLink(contact.whatsappNumber, contact.whatsappFees)}
        >
          <MessageCircle size={18} aria-hidden="true" className="text-wa" />
          {content.feesCta}
        </Button>
        <Button variant="dark" to="/courses" block className="sm:max-w-[240px]">
          {content.page.title}
        </Button>
      </div>
    </Section>
  );
}
