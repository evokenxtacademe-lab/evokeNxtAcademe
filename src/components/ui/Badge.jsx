import { cn } from '@/lib/utils';

const variants = {
  eyebrow: 'bg-mint-soft text-deep',
  eyebrowDark: 'bg-mint/15 text-mint',
  gold: 'bg-gold text-ink text-[.7rem] tracking-[.08em] px-[9px] py-[3px]',
  code: 'bg-mint-soft text-deep font-display normal-case tracking-normal text-[.78rem] rounded-lg px-[9px] py-[3px]',
  now: 'bg-now text-white',
  soon: 'bg-gold-deep text-white',
  online: 'bg-online-deep text-white',
};

export default function Badge({ variant = 'eyebrow', className, children, as: Tag = 'span' }) {
  const isEyebrow = variant.startsWith('eyebrow');
  return (
    <Tag
      className={cn(
        'inline-flex items-center gap-2 rounded-full font-bold uppercase',
        isEyebrow && 'mb-3.5 px-3 py-1.5 text-[.76rem] tracking-[.14em]',
        ['now', 'soon', 'online'].includes(variant) &&
          'px-3 py-1.5 text-[.8rem] font-extrabold tracking-[.06em]',
        variants[variant],
        className,
      )}
    >
      {children}
    </Tag>
  );
}
