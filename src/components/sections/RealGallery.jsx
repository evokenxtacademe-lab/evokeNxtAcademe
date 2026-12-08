import { getGallery, getTestimonials } from '@/lib/data';
import { cn } from '@/lib/utils';
import Section from '@/components/ui/Section';
import SectionHeading from '@/components/ui/SectionHeading';
import MediaSlot from '@/components/ui/MediaSlot';
import Card from '@/components/ui/Card';
import { RevealGroup, RevealItem } from '@/components/ui/Reveal';

export default function RealGallery() {
  const g = getGallery();
  const t = getTestimonials();
  return (
    <Section id="real" tone="paper">
      <SectionHeading eyebrow={g.eyebrow} title={g.title} lead={g.lead} />
      <RevealGroup className="mt-6 grid gap-3.5 md:grid-cols-[2fr_1fr_1fr]">
        {g.grid.map((key, i) => (
          <RevealItem key={key} className={cn(i === 0 && 'md:row-span-2')}>
            <MediaSlot
              mediaKey={key}
              ratio={i === 0 ? 'wide' : 'default'}
              className={cn(
                'md:aspect-auto',
                i === 0 ? 'md:h-full md:min-h-[420px]' : 'md:min-h-[200px]',
              )}
            />
          </RevealItem>
        ))}
      </RevealGroup>
      <ul className="mt-5 flex flex-wrap gap-2.5">
        {t.trustRow.map((item) => (
          <li
            key={item}
            className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-[15px] py-[9px] text-[.9rem] font-bold before:font-black before:text-now before:content-['✓']"
          >
            {item}
          </li>
        ))}
      </ul>
      {t.items.length > 0 && (
        <div className="mt-10">
          <h3 className="text-[1.4rem]">{t.title}</h3>
          <RevealGroup className="mt-4 grid gap-3.5 md:grid-cols-3">
            {t.items.map((item) => (
              <RevealItem key={item.name}>
                <Card as="figure" className="h-full">
                  <blockquote className="text-[1.03rem]">“{item.quote}”</blockquote>
                  <figcaption className="mt-3 text-[.9rem] text-muted">
                    <b className="text-ink">{item.name}</b>
                    {item.role && ` · ${item.role}`}
                  </figcaption>
                </Card>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      )}
    </Section>
  );
}
