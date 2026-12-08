import { getLocations } from '@/lib/data';
import Seo from '@/components/ui/Seo';
import Section from '@/components/ui/Section';
import SectionHeading from '@/components/ui/SectionHeading';
import Reveal from '@/components/ui/Reveal';
import { Legend, LocationCards } from '@/components/sections/WhereToLearn';
import RegionPicker from '@/components/sections/RegionPicker';
import BatchFinder from '@/components/sections/BatchFinder';
import FinalCta from '@/components/sections/FinalCta';
import PageHeader from './PageHeader';

export default function Locations() {
  const loc = getLocations();
  return (
    <>
      <Seo title={loc.page.title} description={loc.page.description} />
      <PageHeader
        eyebrow={loc.eyebrow}
        title={loc.title}
        lead={loc.lead}
        crumbs={[{ label: loc.page.title }]}
      />
      <Section tone="whiteBottom">
        <Legend />
        <LocationCards />
        <RegionPicker />
      </Section>
      <Section id="finder" tone="paper">
        <SectionHeading
          eyebrow={loc.finder.eyebrow}
          title={loc.finder.title}
          lead={loc.finder.lead}
        />
        <Reveal className="mt-6">
          <BatchFinder />
        </Reveal>
      </Section>
      <FinalCta />
    </>
  );
}
