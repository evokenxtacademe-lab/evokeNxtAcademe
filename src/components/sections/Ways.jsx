import { getModes } from '@/lib/data';
import { cn } from '@/lib/utils';
import Section from '@/components/ui/Section';
import SectionHeading from '@/components/ui/SectionHeading';
import Badge from '@/components/ui/Badge';
import { RevealGroup, RevealItem } from '@/components/ui/Reveal';
import BookLink from './BookLink';
import { icons } from './icons';

export default function Ways({ showCta = false, headingAs }) {
  const m = getModes();
  return (
    <Section id="learn" tone="dark">
      <SectionHeading eyebrow={m.eyebrow} title={m.title} dark as={headingAs} />
      <RevealGroup className="mt-[26px] grid gap-3.5 md:grid-cols-3">
        {m.modes.map((mode) => {
          const Icon = icons[mode.icon];
          const hot = mode.featured;
          return (
            <RevealItem
              as="article"
              key={mode.id}
              className={cn(
                'flex flex-col rounded-[22px] border p-[22px] transition-transform duration-200 hover:-translate-y-1',
                hot ? 'border-white bg-white text-ink' : 'border-white/15 bg-white/5',
              )}
            >
              {mode.tag && (
                <Badge variant="gold" className="mb-2.5 self-start">
                  {mode.tag}
                </Badge>
              )}
              <div
                className={cn(
                  'mb-3.5 grid h-[46px] w-[46px] place-items-center rounded-[14px]',
                  hot ? 'bg-mint-soft text-deep' : 'bg-mint/15 text-mint',
                )}
                aria-hidden="true"
              >
                {Icon && <Icon size={24} strokeWidth={2} />}
              </div>
              <h3>{mode.title}</h3>
              <p className={cn('mt-2', hot ? 'text-muted' : 'text-sage')}>{mode.text}</p>
              <ul className="mt-3 grid gap-[7px] text-[.96rem]">
                {mode.features.map((f) => (
                  <li
                    key={f}
                    className="flex gap-[9px] before:mt-2 before:h-2 before:w-2 before:flex-none before:rounded-full before:bg-mint"
                  >
                    {f}
                  </li>
                ))}
              </ul>
              {showCta && (
                <div className="mt-auto pt-5">
                  <BookLink mode={mode.bookMode} variant={hot ? 'primary' : 'ghost'} block>
                    Book a free demo
                  </BookLink>
                </div>
              )}
            </RevealItem>
          );
        })}
      </RevealGroup>
    </Section>
  );
}
