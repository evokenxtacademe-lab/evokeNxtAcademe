import Button from '@/components/ui/Button';
import { useBookingPrefill } from '@/hooks/BookingPrefill';

/** A Button that jumps to the booking form and pre-selects mode and/or level. */
export default function BookLink({ mode, level, to = '/#book', onClick, ...rest }) {
  const { setPrefill } = useBookingPrefill();
  return (
    <Button
      to={to}
      onClick={(e) => {
        const next = {};
        if (mode) next.mode = mode;
        if (level) next.level = level;
        if (mode || level) setPrefill(next);
        onClick?.(e);
      }}
      {...rest}
    />
  );
}
