import { getLocations } from '@/lib/data';
import { cn } from '@/lib/utils';
import Section from '@/components/ui/Section';
import SectionHeading from '@/components/ui/SectionHeading';
import Badge from '@/components/ui/Badge';
import MediaSlot from '@/components/ui/MediaSlot';
import { RevealGroup, RevealItem } from '@/components/ui/Reveal';
import BookLink from './BookLink';
import RegionPicker from './RegionPicker';
import { statusStyles } from './statusStyles';

export function LocationCards() {
  const { cards } = getLocations();
  return (
    <RevealGroup className="mt-[22px] grid gap-4 md:grid-cols-3">
      {cards.map((c) => {
        const s = statusStyles[c.status];
        return (
          <RevealItem
            as="article"
            key={c.id}
            className={cn(
              'relative flex flex-col rounded-3xl border-2 p-6 transition-[transform,box-shadow] duration-200 hover:-translate-y-1 hover:shadow-panel',
              s.card,
            )}
          >
            <Badge variant={s.badge} className="self-start">
              {c.badge}
            </Badge>
            <h3 className="mb-1 mt-3.5 text-[1.5rem]">{c.title}</h3>
            <MediaSlot mediaKey={c.media} className="mb-1 mt-3.5" />
            <p className="mb-3.5 text-muted">{c.text}</p>
            <ul className="grid gap-2.5">
              {c.places.map((p) => (
                <li
                  key={p.name}
                  className="flex items-center gap-3 rounded-2xl border border-line bg-white px-3.5 py-3 font-bold"
                >
                  <span
                    aria-hidden="true"
                    className={cn(
                      'grid h-[34px] w-[34px] flex-none place-items-center rounded-full text-white',
                      s.pin,
                    )}
                  >
                    ●
                  </span>
                  <span>
                    {p.name}
                    <small className="block text-[.85rem] font-medium text-muted">{p.note}</small>
                  </span>
                </li>
              ))}
            </ul>
            <div className="mt-auto pt-4">
              <BookLink mode={c.cta.mode} variant={c.cta.variant} block>
                {c.cta.label}
              </BookLink>
            </div>
          </RevealItem>
        );
      })}
    </RevealGroup>
  );
}

export function Legend() {
  const { legend } = getLocations();
  return (
    <ul
      className="mb-1.5 mt-[18px] flex flex-wrap gap-2.5 text-[.9rem] font-bold"
      aria-label="Map key"
    >
      {legend.map((l) => (
        <li
          key={l.status}
          className="inline-flex items-center gap-2 rounded-full border border-line bg-paper px-3 py-1.5"
        >
          <i
            aria-hidden="true"
            className={cn('inline-block h-3 w-3 rounded-full', statusStyles[l.status].dot)}
          />
          {l.label}
        </li>
      ))}
    </ul>
  );
}

export default function WhereToLearn() {
  const loc = getLocations();
  return (
    <Section id="where" tone="whiteBottom">
      <SectionHeading eyebrow={loc.eyebrow} title={loc.title} lead={loc.lead} />
      <Legend />
      <LocationCards />
      <RegionPicker />
    </Section>
  );
}
