import { cn } from '@/lib/utils';

const tones = {
  paper: 'bg-paper',
  white: 'border-y border-line bg-white',
  whiteBottom: 'border-b border-line bg-white',
  whiteTop: 'border-t border-line bg-white',
  dark: 'bg-deep text-white',
  mint: 'bg-mint-soft',
  final:
    'bg-[radial-gradient(100%_120%_at_0%_0%,theme(colors.forest),theme(colors.deeper))] text-white',
  none: '',
};

export default function Section({
  id,
  tone = 'none',
  className,
  wrapClassName,
  children,
  ...rest
}) {
  return (
    <section id={id} className={cn('py-[58px] md:py-[88px]', tones[tone], className)} {...rest}>
      <div className={cn('wrap', wrapClassName)}>{children}</div>
    </section>
  );
}
