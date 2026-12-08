import { cn } from '@/lib/utils';
import Badge from './Badge';
import Reveal from './Reveal';

export default function SectionHeading({
  eyebrow,
  title,
  lead,
  dark = false,
  as: H = 'h2',
  className,
  children,
}) {
  return (
    <Reveal className={className}>
      {eyebrow && <Badge variant={dark ? 'eyebrowDark' : 'eyebrow'}>{eyebrow}</Badge>}
      <H>{title}</H>
      {lead && (
        <p className={cn('mt-3 text-[1.08rem]', dark ? 'text-sage' : 'text-muted')}>{lead}</p>
      )}
      {children}
    </Reveal>
  );
}
