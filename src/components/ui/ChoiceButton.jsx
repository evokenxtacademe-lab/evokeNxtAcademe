import { cn } from '@/lib/utils';

/** Toggle button with aria-pressed, used for quiz options, chips and pills. */
const styles = {
  opt: 'flex min-h-[56px] w-full items-center justify-between gap-3 rounded-[14px] border-[1.5px] border-line bg-white px-4 py-3 text-left text-[.98rem] font-semibold text-ink hover:border-deep/60 aria-pressed:border-deep aria-pressed:bg-deep aria-pressed:text-white',
  chip: 'min-h-[46px] rounded-xl border-[1.5px] border-line bg-white px-[15px] text-[.93rem] font-semibold text-ink hover:border-deep/60 aria-pressed:border-deep aria-pressed:bg-deep aria-pressed:text-white',
  pill: 'min-h-[44px] rounded-full border-[1.5px] border-white/30 bg-white/[.08] px-4 py-2.5 font-bold text-white hover:bg-white/15 aria-pressed:border-mint aria-pressed:bg-mint aria-pressed:text-deep',
};

export default function ChoiceButton({ pressed, variant = 'opt', className, children, ...rest }) {
  return (
    <button
      type="button"
      aria-pressed={pressed}
      className={cn('cursor-pointer transition-colors duration-150', styles[variant], className)}
      {...rest}
    >
      {children}
    </button>
  );
}
