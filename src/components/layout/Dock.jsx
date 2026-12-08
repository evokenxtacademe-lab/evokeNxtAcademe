import { MessageCircle } from 'lucide-react';
import { getSite } from '@/lib/data';
import { whatsappLink } from '@/lib/utils';
import Button from '@/components/ui/Button';

/** Sticky bottom action bar on phones (hidden from 860px). */
export default function Dock() {
  const { dock, contact, headerCta } = getSite();
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 flex gap-2.5 border-t border-line bg-white px-3.5 pb-[calc(10px+env(safe-area-inset-bottom))] pt-2.5 md:hidden">
      <Button to={headerCta.to} className="min-h-[50px] flex-1 px-2.5 text-[.96rem]">
        {dock.book}
      </Button>
      <Button
        variant="wa"
        href={whatsappLink(contact.whatsappNumber, contact.whatsappGreeting)}
        className="min-h-[50px] flex-1 px-2.5 text-[.96rem]"
      >
        <MessageCircle size={18} aria-hidden="true" />
        {dock.whatsapp}
      </Button>
    </div>
  );
}
