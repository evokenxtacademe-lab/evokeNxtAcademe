import { useId, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Clock, MapPin } from 'lucide-react';
import { getBatches, getCentreById, getLocations } from '@/lib/data';
import { cn } from '@/lib/utils';
import Badge from '@/components/ui/Badge';
import BookLink from './BookLink';
import { statusStyles } from './statusStyles';

/**
 * Location finder: region + days + time of day selects -> best matching centre and batch.
 * Centres are tried in the order the region lists them (nearest classroom first, then online).
 */
export default function BatchFinder() {
  const loc = getLocations();
  const f = loc.finder;
  const uid = useId();
  const [region, setRegion] = useState(loc.picker.regions[0].id);
  const [days, setDays] = useState(f.dayOptions[0].id);
  const [time, setTime] = useState(f.timeOptions[2].id);

  const r = loc.picker.regions.find((x) => x.id === region);
  const matches = r.centres.flatMap((centreId) =>
    getBatches({ centre: centreId, days, time }).map((b) => ({
      ...b,
      centreObj: getCentreById(centreId),
    })),
  );
  const [best, ...also] = matches;

  const selects = [
    {
      id: 'region',
      label: f.fields.region,
      value: region,
      set: setRegion,
      options: loc.picker.regions.map((x) => ({ id: x.id, label: x.name })),
    },
    { id: 'days', label: f.fields.days, value: days, set: setDays, options: f.dayOptions },
    { id: 'time', label: f.fields.time, value: time, set: setTime, options: f.timeOptions },
  ];

  return (
    <div className="grid gap-[22px] rounded-4xl border border-line bg-paper p-5 md:grid-cols-2 md:gap-[30px] md:p-[30px]">
      <div className="grid content-start gap-4">
        {selects.map((s) => (
          <div key={s.id}>
            <label htmlFor={`${uid}-${s.id}`} className="mb-2 block font-bold">
              {s.label}
            </label>
            <select
              id={`${uid}-${s.id}`}
              className="field"
              value={s.value}
              onChange={(e) => s.set(e.target.value)}
            >
              {s.options.map((o) => (
                <option key={o.id} value={o.id}>
                  {o.label}
                </option>
              ))}
            </select>
          </div>
        ))}
      </div>
      <div
        className="rounded-[20px] bg-gradient-to-br from-deep to-deeper p-[22px] text-white"
        aria-live="polite"
      >
        <Badge variant="eyebrowDark" className="!mb-2.5">
          {f.resultEyebrow}
        </Badge>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={`${region}-${days}-${time}`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
          >
            {best ? (
              <>
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-[1.4rem]">{best.centreObj.name}</h3>
                  <Badge
                    variant={statusStyles[best.centreObj.status].badge}
                    className="!py-1 !text-[.7rem]"
                  >
                    {best.centreObj.type}
                  </Badge>
                </div>
                <p className="mt-2 flex items-center gap-2 text-sage-pale">
                  <MapPin size={16} aria-hidden="true" className="text-mint" />
                  {best.centreObj.area}
                </p>
                <p className="mt-1 flex items-center gap-2 text-sage-pale">
                  <Clock size={16} aria-hidden="true" className="text-mint" />
                  {best.label} · {best.hours}
                </p>
                {also.length > 0 && (
                  <div className="mt-4 border-l-[3px] border-mint pl-3">
                    <span className="block text-[.74rem] font-bold uppercase tracking-[.1em] text-mint">
                      {f.alsoLabel}
                    </span>
                    <ul className="mt-1 text-sage-pale">
                      {also.map((b) => (
                        <li key={b.id}>
                          {b.centreObj.name}: {b.label} · {b.hours}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </>
            ) : (
              <p className="text-sage-pale">{f.noMatch}</p>
            )}
          </motion.div>
        </AnimatePresence>
        <BookLink
          mode={best?.centreObj.type === 'Classroom' ? r.mode : 'Online (live and recorded)'}
          block
          className={cn('mt-5')}
        >
          {f.cta}
        </BookLink>
        <p className="mt-3.5 text-[.82rem] text-[#A9C9BB]">{f.fine}</p>
      </div>
    </div>
  );
}
