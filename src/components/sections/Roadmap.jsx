import { Link } from 'react-router-dom';
import { getJourney } from '@/lib/data';
import { cn } from '@/lib/utils';
import Section from '@/components/ui/Section';
import SectionHeading from '@/components/ui/SectionHeading';
import { RevealGroup, RevealItem } from '@/components/ui/Reveal';

export default function Roadmap() {
  const j = getJourney();
  return (
    <Section id="journey">
      <SectionHeading eyebrow={j.eyebrow} title={j.title} />
      <RevealGroup as="ol" stagger={0.12} className="mt-7 grid md:grid-cols-4 md:gap-[18px]">
        {j.stages.map((s, i) => {
          const last = i === j.stages.length - 1;
          return (
            <RevealItem
              as="li"
              key={s.title}
              className={cn(
                'relative flex gap-4 pb-6 md:flex-col md:pb-0',
                !last &&
                  'before:absolute before:bottom-0.5 before:left-[21px] before:top-[46px] before:w-0.5 before:bg-gradient-to-b before:from-mint before:to-line md:before:-right-[18px] md:before:bottom-auto md:before:left-[58px] md:before:top-[21px] md:before:h-0.5 md:before:w-auto md:before:bg-gradient-to-r',
              )}
            >
              <div
                className={cn(
                  'grid h-11 w-11 flex-none place-items-center rounded-[14px] font-display text-[1.05rem] font-extrabold',
                  s.final ? 'bg-gold text-ink' : 'bg-deep text-mint',
                )}
                aria-hidden="true"
              >
                {s.n}
              </div>
              <div>
                <h3>{s.title}</h3>
                <p className="mt-[3px] text-muted">{s.text}</p>
                {(s.papers.length > 0 || s.extra) && (
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {s.papers.map((code) => (
                      <Link
                        key={code}
                        to={`/courses/${code}`}
                        className="rounded-lg bg-mint-soft px-[9px] py-[3px] font-display text-[.78rem] font-bold text-deep no-underline transition-colors hover:bg-deep hover:text-mint"
                        aria-label={`${code} paper details`}
                      >
                        {code}
                      </Link>
                    ))}
                    {s.extra && (
                      <span className="rounded-lg bg-mint-soft px-[9px] py-[3px] font-display text-[.78rem] font-bold text-deep">
                        {s.extra}
                      </span>
                    )}
                  </div>
                )}
              </div>
            </RevealItem>
          );
        })}
      </RevealGroup>
      <p className="mt-4 text-[.92rem] text-muted">{j.note}</p>
    </Section>
  );
}
