import Seo from '@/components/ui/Seo';
import Hero from '@/components/sections/Hero';
import Strip from '@/components/sections/Strip';
import WhereToLearn from '@/components/sections/WhereToLearn';
import RealGallery from '@/components/sections/RealGallery';
import AboutIntro from '@/components/sections/AboutIntro';
import PathFinder from '@/components/sections/PathFinder';
import Roadmap from '@/components/sections/Roadmap';
import Ways from '@/components/sections/Ways';
import Week from '@/components/sections/Week';
import PapersByLevel from '@/components/sections/PapersByLevel';
import Careers from '@/components/sections/Careers';
import Steps from '@/components/sections/Steps';
import Booking from '@/components/sections/Booking';
import FaqSection from '@/components/sections/FaqSection';
import FinalCta from '@/components/sections/FinalCta';

/** Home: every prototype section, in the prototype's order. */
export default function Home() {
  return (
    <>
      <Seo />
      <Hero />
      <Strip />
      <WhereToLearn />
      <RealGallery />
      <AboutIntro />
      <PathFinder />
      <Roadmap />
      <Ways />
      <Week />
      <PapersByLevel />
      <Careers />
      <Steps />
      <Booking />
      <FaqSection />
      <FinalCta />
    </>
  );
}
