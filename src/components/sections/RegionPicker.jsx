import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { getLocations } from '@/lib/data';
import ChoiceButton from '@/components/ui/ChoiceButton';
import BookLink from './BookLink';

/** "Not sure? Tell us where you live." chips with an instant answer. */
export default function RegionPicker() {
  const { picker } = getLocations();
  const [selected, setSelected] = useState(null);
  const region = picker.regions.find((r) => r.id === selected);

  return (
    <div id="pick" className="mt-7 rounded-3xl bg-deep p-6 text-white">
      <h3 className="text-[1.35rem] text-white">{picker.title}</h3>
      <div className="my-3.5 flex flex-wrap gap-2" role="group" aria-label={picker.groupLabel}>
        {picker.regions.map((r) => (
          <ChoiceButton
            key={r.id}
            variant="pill"
            pressed={selected === r.id}
            onClick={() => setSelected(r.id)}
          >
            {r.name}
          </ChoiceButton>
        ))}
      </div>
      <div
        className="min-h-[84px] overflow-hidden rounded-[18px] bg-white px-[18px] py-4 text-[1.05rem] text-ink"
        aria-live="polite"
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={region?.id ?? 'empty'}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.22 }}
          >
            {region ? (
              <>
                <b className="text-deep">{region.headline}</b> {region.text}
                <br />
                <BookLink mode={region.mode} className="mt-3">
                  {picker.cta}
                </BookLink>
              </>
            ) : (
              <>
                <b className="text-deep">{picker.placeholder}</b>
                {picker.placeholderRest}
              </>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
