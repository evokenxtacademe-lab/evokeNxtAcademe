import { getSite } from '@/lib/data';

/** Dark ticker strip under the hero. Scrolls gently; static when reduced motion is on. */
export default function Strip() {
  const { strip } = getSite();
  const Item = ({ text }) => (
    <span className="before:mr-[9px] before:inline-block before:h-[7px] before:w-[7px] before:rounded-full before:bg-mint before:align-middle">
      {text}
    </span>
  );
  return (
    <div className="overflow-hidden bg-deeper text-[.9rem] font-semibold text-sage-light">
      <ul className="sr-only">
        {strip.map((s) => (
          <li key={s}>{s}</li>
        ))}
      </ul>
      <div
        aria-hidden="true"
        className="ml-[18px] flex w-max animate-marquee gap-[26px] whitespace-nowrap py-3.5 pr-[26px] hover:[animation-play-state:paused]"
      >
        {[...strip, ...strip].map((s, i) => (
          <Item key={i} text={s} />
        ))}
      </div>
    </div>
  );
}
