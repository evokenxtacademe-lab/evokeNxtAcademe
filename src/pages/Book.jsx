import { getBooking } from '@/lib/data';
import Seo from '@/components/ui/Seo';
import Booking from '@/components/sections/Booking';
import Steps from '@/components/sections/Steps';

export default function Book() {
  const b = getBooking();
  return (
    <>
      <Seo title={b.page.title} description={b.page.description} />
      <Booking headingAs="h1" />
      <Steps />
    </>
  );
}
