import { MessageCircle } from 'lucide-react';
import { getSite } from '@/lib/data';
import { whatsappLink } from '@/lib/utils';
import Section from '@/components/ui/Section';
import Button from '@/components/ui/Button';
import Reveal from '@/components/ui/Reveal';

export default function FinalCta() {
  const { finalCta, contact } = getSite();
  return (
    <Section tone="final">
      <Reveal>
        <h2>{finalCta.title}</h2>
        <p className="mt-3 text-sage-light">{finalCta.text}</p>
        <div className="mt-6 flex flex-col gap-3 md:flex-row">
          <Button to={finalCta.primary.to}>{finalCta.primary.label}</Button>
          <Button variant="ghost" href={whatsappLink(contact.whatsappNumber)}>
            <MessageCircle size={18} aria-hidden="true" />
            {finalCta.whatsappLabel}
          </Button>
        </div>
      </Reveal>
    </Section>
  );
}
