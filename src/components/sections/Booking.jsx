import { getBooking } from '@/lib/data';
import Section from '@/components/ui/Section';
import SectionHeading from '@/components/ui/SectionHeading';
import BookingForm from './BookingForm';

export default function Booking({ headingAs }) {
  const b = getBooking();
  return (
    <Section
      id="book"
      tone="mint"
      wrapClassName="md:grid md:grid-cols-[.8fr_1.2fr] md:items-start md:gap-11"
    >
      <div className="md:sticky md:top-24">
        <SectionHeading eyebrow={b.eyebrow} title={b.title} lead={b.lead} as={headingAs} />
        <ul className="mt-[22px] flex flex-wrap gap-[9px]" aria-label={b.regionsLabel}>
          {b.regions.map((r) => (
            <li
              key={r}
              className="rounded-full border border-line bg-white px-4 py-[9px] text-[.94rem] font-semibold"
            >
              {r}
            </li>
          ))}
        </ul>
      </div>
      <BookingForm />
    </Section>
  );
}
