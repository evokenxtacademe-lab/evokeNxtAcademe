import { Link } from 'react-router-dom';
import { getSite } from '@/lib/data';

export function LogoMark({ className = 'h-9 w-9' }) {
  return (
    <span
      aria-hidden="true"
      className={`grid place-items-center rounded-[11px] bg-gradient-to-br from-deep to-deeper shadow-[inset_0_0_0_1px_rgba(92,197,147,.4)] ${className}`}
    >
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="#5CC593"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M4 7h10M4 12h14M4 17h10" />
        <path d="M18 5l3 3-3 3" />
      </svg>
    </span>
  );
}

export default function Logo({ onClick }) {
  const { brand } = getSite();
  return (
    <Link
      to="/"
      onClick={onClick}
      className="group flex items-center gap-2.5 font-display text-[1.15rem] font-extrabold leading-[1.05] no-underline"
    >
      <LogoMark className="h-9 w-9 transition-transform duration-300 group-hover:rotate-[-6deg]" />
      <span>
        {brand.name}
        <span className="sr-only"> </span>
        <small className="mt-0.5 block font-body text-[.6rem] font-semibold uppercase tracking-[.24em] text-muted">
          {brand.suffix}
        </small>
        <span className="sr-only"> home</span>
      </span>
    </Link>
  );
}
