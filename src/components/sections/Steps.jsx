import { getSteps } from '@/lib/data';
import { cn } from '@/lib/utils';
import Section from '@/components/ui/Section';
import SectionHeading from '@/components/ui/SectionHeading';
import { RevealGroup, RevealItem } from '@/components/ui/Reveal';

export default function Steps() {
  const s = getSteps();
  return (
    <Section id="how" tone="whiteTop">
      <SectionHeading eyebrow={s.eyebrow} title={s.title} />
      <RevealGroup as="ol" stagger={0.12} className="mt-[26px] grid md:grid-cols-4 md:gap-[18px]">
        {s.steps.map((step, i) => (
          <RevealItem
            as="li"
            key={step.title}
            className={cn(
              'relative flex gap-4 pb-[22px] md:flex-col md:pb-0',
              i < s.steps.length - 1 &&
                'before:absolute before:bottom-0.5 before:left-[19px] before:top-[42px] before:w-0.5 before:bg-line md:before:-right-[18px] md:before:bottom-auto md:before:left-[52px] md:before:top-[19px] md:before:h-0.5 md:before:w-auto',
            )}
          >
            <div
              aria-hidden="true"
              className="grid h-10 w-10 flex-none place-items-center rounded-full bg-mint font-display font-extrabold text-ink"
            >
              {i + 1}
            </div>
            <div>
              <h3>{step.title}</h3>
              <p className="mt-[3px] text-muted">{step.text}</p>
            </div>
          </RevealItem>
        ))}
      </RevealGroup>
    </Section>
  );
}
