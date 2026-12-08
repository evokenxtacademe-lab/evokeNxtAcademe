import { cn } from '@/lib/utils';

const variants = {
  default: 'rounded-[20px] border border-line bg-white p-5',
  paper: 'rounded-[18px] border border-line bg-paper p-5',
  dark: 'rounded-[22px] border border-white/15 bg-white/5 p-[22px]',
  featured: 'rounded-[22px] border border-white bg-white p-[22px] text-ink',
  result: 'rounded-[20px] bg-gradient-to-br from-deep to-deeper p-[22px] text-white',
};

export default function Card({
  as: Tag = 'div',
  variant = 'default',
  hover = false,
  className,
  children,
  ...rest
}) {
  return (
    <Tag
      className={cn(
        variants[variant],
        hover &&
          'transition-[transform,box-shadow] duration-200 hover:-translate-y-1 hover:shadow-panel',
        className,
      )}
      {...rest}
    >
      {children}
    </Tag>
  );
}
