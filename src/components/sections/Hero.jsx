import { useRef } from 'react';
import { motion } from 'framer-motion';
import { getGallery, getHero } from '@/lib/data';
import { cn } from '@/lib/utils';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import MediaSlot from '@/components/ui/MediaSlot';
import useCountUp from '@/hooks/useCountUp';

const ease = [0.16, 1, 0.3, 1];
const fadeUp = (delay) => ({
  initial: { opacity: 0, y: 22 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, ease, delay },
});

function Stat({ value, suffix, label }) {
  const ref = useRef(null);
  const n = useCountUp(ref, value);
  return (
    <div ref={ref} className="border-t-2 border-mint pt-2.5">
      <b className="block font-display text-[1.75rem] tabular-nums leading-none">
        {n}
        {suffix}
      </b>
      <span className="mt-1.5 block text-[.78rem] leading-[1.3] text-sage">{label}</span>
    </div>
  );
}

function PhoneMockup({ phone }) {
  return (
    <motion.div
      className="relative mt-[38px] flex justify-center before:absolute before:inset-x-[6%] before:bottom-0 before:top-[8%] before:bg-[radial-gradient(circle,rgba(92,197,147,.35),transparent_65%)] before:blur-md md:mt-0"
      aria-hidden="true"
      initial={{ opacity: 0, y: 40, rotate: 2 }}
      animate={{ opacity: 1, y: 0, rotate: 0 }}
      transition={{ duration: 0.9, ease, delay: 0.25 }}
    >
      <div className="absolute left-0 top-[22%] z-[2] hidden animate-floaty items-center gap-2 rounded-[14px] bg-white px-3 py-[9px] text-[.74rem] font-bold text-ink shadow-float md:-left-[14%] md:top-[12%] md:flex">
        <i className="grid h-[26px] w-[26px] place-items-center rounded-lg bg-mint-soft text-[.8rem] not-italic text-deep">
          {phone.floats[0].icon}
        </i>
        {phone.floats[0].text}
      </div>
      <div className="relative w-[min(300px,82vw)] -rotate-2 rounded-[38px] bg-[#0b0f0e] p-2.5 shadow-phone md:w-[310px]">
        <div className="overflow-hidden rounded-[30px] bg-white text-ink">
          <div className="flex items-center justify-between px-3.5 pb-2 pt-3 text-[.72rem] font-bold">
            <span className="inline-flex items-center gap-1.5 text-[#C62D2D]">
              <i className="h-2 w-2 animate-pulse2 rounded-full bg-[#E23B3B]" />
              {phone.live}
            </span>
            <span>{phone.studied}</span>
          </div>
          <div className="mx-2.5 rounded-2xl bg-[linear-gradient(160deg,theme(colors.deep),#12594A)] p-3.5 text-[.72rem] text-white">
            <div className="font-display text-[.9rem] font-bold">
              {phone.lecture}
              <small className="mt-0.5 block font-body text-[.68rem] font-medium text-sage">
                {phone.lectureSub}
              </small>
            </div>
            <div className="mt-2.5 rounded-[10px] bg-white/10 px-2.5 py-2 tabular-nums">
              {phone.ledger.map((row) => (
                <div
                  key={row.label}
                  className={cn(
                    'flex justify-between py-0.5',
                    row.type === 'cr' && 'pl-3.5 text-sage',
                    row.type === 'tot' &&
                      'mt-1 border-t border-dashed border-white/35 pt-1 font-bold text-mint',
                  )}
                >
                  <span className="whitespace-pre">{row.label}</span>
                  <span>{row.value}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="grid gap-[7px] p-2.5 text-[.72rem]">
            {phone.chat.map((b, i) => (
              <motion.div
                key={b.text}
                initial={{ opacity: 0, y: 8, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.4, delay: 1 + i * 0.7 }}
                className={cn(
                  'max-w-[86%] rounded-[14px] px-[11px] py-2 leading-[1.35]',
                  b.side === 's'
                    ? 'rounded-bl bg-[#EEF3F1]'
                    : 'justify-self-end rounded-br border border-line bg-mint-soft',
                )}
              >
                <b className="mb-0.5 block text-[.62rem] uppercase tracking-[.06em] text-muted">
                  {b.from}
                </b>
                {b.text}
              </motion.div>
            ))}
          </div>
          <div className="flex justify-around border-t border-line px-1.5 pb-[11px] pt-[9px] text-[.62rem] font-bold text-muted">
            {phone.tabs.map((t, i) => (
              <span key={t} className={i === 0 ? 'text-deep' : undefined}>
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>
      <div className="absolute bottom-[16%] right-0 z-[2] hidden animate-floaty-slow items-center gap-2 rounded-[14px] bg-white px-3 py-[9px] text-[.74rem] font-bold text-ink shadow-float md:-right-[10%] md:bottom-[1%] md:flex">
        <i className="grid h-[26px] w-[26px] place-items-center rounded-lg bg-mint-soft text-[.8rem] not-italic text-deep">
          {phone.floats[1].icon}
        </i>
        {phone.floats[1].text}
      </div>
    </motion.div>
  );
}

export default function Hero() {
  const hero = getHero();
  const bg = getGallery().media.hero?.src;
  return (
    <section
      className="relative overflow-hidden bg-[radial-gradient(120%_80%_at_85%_0%,theme(colors.forest)_0%,theme(colors.deep)_45%,theme(colors.deeper)_100%)] pb-12 pt-[34px] text-white md:pb-[88px] md:pt-[76px]"
      style={
        bg
          ? {
              backgroundImage: `linear-gradient(rgba(8,43,36,.78),rgba(8,43,36,.78)),url(${bg})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }
          : undefined
      }
    >
      <div className="wrap relative">
        <div className="md:grid md:grid-cols-[1.1fr_.9fr] md:items-center md:gap-10">
          <div>
            <motion.div {...fadeUp(0)}>
              <Badge variant="eyebrowDark">{hero.eyebrow}</Badge>
            </motion.div>
            <motion.h1 {...fadeUp(0.08)}>
              {hero.headline.before}
              <em className="not-italic text-mint">{hero.headline.highlight}</em>
              {hero.headline.after}
            </motion.h1>
            <motion.p {...fadeUp(0.16)} className="mt-4 text-[1.1rem] text-sage-light">
              {hero.subtext}
            </motion.p>
            <motion.ul
              {...fadeUp(0.24)}
              className="mb-1 mt-[22px] flex flex-wrap gap-2"
              aria-label={hero.modesLabel}
            >
              {hero.modes.map((m) => (
                <li
                  key={m}
                  className="rounded-full border border-white/25 bg-white/[.07] px-3.5 py-[7px] text-[.88rem] font-semibold"
                >
                  {m}
                </li>
              ))}
            </motion.ul>
            <motion.div {...fadeUp(0.32)} className="mt-6 flex flex-col gap-3 md:flex-row">
              {hero.ctas.map((c) => (
                <Button key={c.label} to={c.to} variant={c.variant}>
                  {c.label}
                </Button>
              ))}
            </motion.div>
            <motion.div
              {...fadeUp(0.4)}
              className="mt-[22px] grid grid-cols-3 gap-2.5 md:max-w-[520px]"
              role="group"
              aria-label={hero.photosLabel}
            >
              {hero.photos.map((k) => (
                <MediaSlot
                  key={k}
                  mediaKey={k}
                  ratio="square"
                  variant="dark"
                  compact
                  className="rounded-[14px]"
                />
              ))}
            </motion.div>
            <motion.div {...fadeUp(0.48)} className="mt-[30px] grid grid-cols-3 gap-2.5">
              {hero.stats.map((s) => (
                <Stat key={s.label} {...s} />
              ))}
            </motion.div>
          </div>
          <PhoneMockup phone={hero.phone} />
        </div>
      </div>
    </section>
  );
}
