import { getAbout } from '@/lib/data';
import Section from '@/components/ui/Section';
import SectionHeading from '@/components/ui/SectionHeading';
import Card from '@/components/ui/Card';
import { RevealGroup, RevealItem } from '@/components/ui/Reveal';

export default function AboutIntro({ headingAs }) {
  const a = getAbout();
  return (
    <Section id="about">
      <SectionHeading eyebrow={a.eyebrow} title={a.title} lead={a.lead} as={headingAs} />
      <RevealGroup className="mt-6 grid gap-3.5 md:grid-cols-3">
        {a.cards.map((c) => (
          <RevealItem key={c.q}>
            <Card hover className="h-full">
              <h3 className="font-body text-[.78rem] font-bold uppercase tracking-[.1em] text-deep">
                {c.q}
              </h3>
              <p className="mt-2 text-[1.03rem]">{c.a}</p>
            </Card>
          </RevealItem>
        ))}
      </RevealGroup>
    </Section>
  );
}
