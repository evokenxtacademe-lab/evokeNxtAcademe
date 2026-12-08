import { MessageCircle } from 'lucide-react';
import { getFaq, getSite } from '@/lib/data';
import { whatsappLink } from '@/lib/utils';
import Seo from '@/components/ui/Seo';
import Section from '@/components/ui/Section';
import Button from '@/components/ui/Button';
import Reveal from '@/components/ui/Reveal';
import { FaqList } from '@/components/sections/FaqSection';
import PageHeader from './PageHeader';

export default function Faq() {
  const f = getFaq();
  const { contact } = getSite();
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: f.items.map((i) => ({
      '@type': 'Question',
      name: i.q,
      acceptedAnswer: { '@type': 'Answer', text: i.a },
    })),
  };
  return (
    <>
      <Seo title={f.page.title} description={f.page.description} />
      <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      <PageHeader eyebrow={f.eyebrow} title={f.title} crumbs={[{ label: f.page.title }]} />
      <Section tone="paper">
        <Reveal>
          <FaqList items={f.items} columns={false} />
        </Reveal>
        <div className="mt-8 flex flex-col items-start gap-3">
          <p className="text-muted">{f.page.more}</p>
          <Button
            variant="wa"
            href={whatsappLink(contact.whatsappNumber, contact.whatsappGreeting)}
          >
            <MessageCircle size={18} aria-hidden="true" />
            {contact.phone}
          </Button>
        </div>
      </Section>
    </>
  );
}
