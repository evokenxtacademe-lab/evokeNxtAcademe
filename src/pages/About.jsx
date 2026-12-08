import { getAbout } from '@/lib/data';
import Seo from '@/components/ui/Seo';
import Section from '@/components/ui/Section';
import Card from '@/components/ui/Card';
import { RevealGroup, RevealItem } from '@/components/ui/Reveal';
import AboutIntro from '@/components/sections/AboutIntro';
import Roadmap from '@/components/sections/Roadmap';
import Careers from '@/components/sections/Careers';
import Steps from '@/components/sections/Steps';
import FinalCta from '@/components/sections/FinalCta';
import PageHeader from './PageHeader';

export default function About() {
  const a = getAbout();
  return (
    <>
      <Seo title={a.page.title} description={a.page.description} />
      <PageHeader
        eyebrow={a.eyebrow}
        title={a.page.title}
        lead={a.lead}
        crumbs={[{ label: a.page.title }]}
      />
      <AboutIntro headingAs="h2" />
      <Section tone="dark">
        <h2>{a.page.mottoTitle}</h2>
        <p className="mt-3 text-[1.08rem] text-sage">{a.page.mottoText}</p>
        <RevealGroup className="mt-6 grid gap-3.5 md:grid-cols-3">
          {a.page.values.map((v) => (
            <RevealItem key={v.title}>
              <Card variant="dark" className="h-full">
                <h3 className="text-mint">{v.title}</h3>
                <p className="mt-2 text-sage">{v.text}</p>
              </Card>
            </RevealItem>
          ))}
        </RevealGroup>
      </Section>
      <Roadmap />
      <Careers />
      <Steps />
      <FinalCta />
    </>
  );
}
