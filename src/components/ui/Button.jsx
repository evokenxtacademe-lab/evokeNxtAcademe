import { forwardRef } from 'react';
import { Link } from 'react-router-dom';
import { cn } from '@/lib/utils';

const base =
  'inline-flex min-h-[52px] items-center justify-center gap-2 rounded-[14px] border-2 px-6 text-base font-bold no-underline transition-[transform,box-shadow,background-color,color] duration-150 active:scale-[.98] disabled:cursor-not-allowed disabled:opacity-60';

const variants = {
  primary:
    'border-transparent bg-gold text-ink shadow-btn hover:-translate-y-0.5 hover:shadow-[0_8px_0_#B98A1F] active:translate-y-1 active:scale-100 active:shadow-btn-press',
  wa: 'border-transparent bg-wa text-white hover:bg-wa-hover',
  ghost: 'border-white/50 bg-transparent text-white hover:border-white hover:bg-white/10',
  line: 'border-line bg-white text-ink hover:border-deep',
  outlineGold: 'border-gold-deep bg-transparent text-ink hover:bg-gold/15',
  dark: 'border-transparent bg-deep text-white hover:bg-deeper',
};

const sizes = {
  md: '',
  sm: 'min-h-[44px] rounded-xl px-4 text-[.95rem]',
};

/**
 * Renders a router <Link> when `to` is given, an <a> when `href` is given,
 * otherwise a <button>.
 */
const Button = forwardRef(function Button(
  {
    to,
    href,
    variant = 'primary',
    size = 'md',
    block = false,
    className,
    children,
    external,
    ...rest
  },
  ref,
) {
  const classes = cn(base, variants[variant], sizes[size], block && 'w-full', className);

  if (to) {
    return (
      <Link ref={ref} to={to} className={classes} {...rest}>
        {children}
      </Link>
    );
  }
  if (href) {
    const ext = external ?? /^https?:/.test(href);
    return (
      <a
        ref={ref}
        href={href}
        className={classes}
        {...(ext ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        {...rest}
      >
        {children}
      </a>
    );
  }
  return (
    <button ref={ref} type="button" className={classes} {...rest}>
      {children}
    </button>
  );
});

export default Button;
