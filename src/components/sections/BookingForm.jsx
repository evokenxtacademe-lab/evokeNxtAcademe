import { useEffect, useMemo, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, MessageCircle } from 'lucide-react';
import { getBooking, getSchedule, getSite } from '@/lib/data';
import { bookingSchema, normalisePhone } from '@/lib/bookingSchema';
import { saveBooking } from '@/lib/storage';
import { cn, fill, whatsappLink } from '@/lib/utils';
import {
  WEEKDAYS,
  dayLabel,
  formatMinutes,
  isWeekend,
  nextDays,
  shortDate,
  toMinutes,
} from '@/lib/time';
import { useBookingPrefill } from '@/hooks/BookingPrefill';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import ChoiceButton from '@/components/ui/ChoiceButton';

function FieldError({ id, message }) {
  return (
    <AnimatePresence>
      {message && (
        <motion.p
          id={id}
          role="alert"
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          className="mt-1.5 text-[.85rem] font-semibold text-[#A33A1B]"
        >
          {message}
        </motion.p>
      )}
    </AnimatePresence>
  );
}

const labelCls = 'mb-[9px] mt-[18px] block text-[.95rem] font-bold';

/** Demo booking form: slot picker (ported from prototype) + validated contact details. */
export default function BookingForm() {
  const b = getBooking();
  const { demoSlots } = getSchedule();
  const { contact } = getSite();
  const { prefill } = useBookingPrefill();

  /* ---------- slot picker ---------- */
  const days = useMemo(() => nextDays(demoSlots.daysAhead), [demoSlots.daysAhead]);
  const [slot, setSlot] = useState({ r: 0, d: 0, t: 0 });
  const region = demoSlots.regions[slot.r];
  const day = days[slot.d];
  const slotsIst = (isWeekend(day) ? demoSlots.weekendIst : demoSlots.weekdayIst).map(toMinutes);
  const t = Math.min(slot.t, slotsIst.length - 1);
  const local = formatMinutes(slotsIst[t] + region.offsetMinutes);
  const localDay = new Date(day.getFullYear(), day.getMonth(), day.getDate() + local.shift);
  const ist = formatMinutes(slotsIst[t]).text;
  const slotText = `${dayLabel(localDay)}, ${local.text} ${region.tz} (${ist} IST)`;

  /* ---------- form ---------- */
  const {
    register,
    handleSubmit,
    setValue,
    reset,
    trigger,
    setFocus,
    watch,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(bookingSchema),
    mode: 'onTouched',
    defaultValues: {
      name: '',
      phone: '',
      level: prefill.level ?? b.levels[0],
      mode: prefill.mode ?? b.modes[0],
    },
  });

  // Apply mode/level chosen from CTAs elsewhere on the site.
  useEffect(() => {
    if (prefill.mode) setValue('mode', prefill.mode);
    if (prefill.level) setValue('level', prefill.level);
  }, [prefill.stamp, prefill.mode, prefill.level, setValue]);

  const [saved, setSaved] = useState(null);
  const values = watch();

  const buildMessage = (v) =>
    fill(b.whatsappMessage, {
      name: v.name?.trim() || '-',
      phone: v.phone?.trim() || '-',
      level: v.level,
      mode: v.mode,
      country: region.name,
      slot: slotText,
    });

  const onSubmit = async (data) => {
    const entry = saveBooking({
      ...data,
      name: data.name.trim(),
      phone: `+91 ${normalisePhone(data.phone)}`,
      country: region.name,
      slot: slotText,
    });
    setSaved(entry);
  };

  const startOver = () => {
    reset({ name: '', phone: '', level: b.levels[0], mode: b.modes[0] });
    setSlot({ r: 0, d: 0, t: 0 });
    setSaved(null);
  };

  return (
    <div className="mt-6 rounded-4xl border border-line bg-white p-5 shadow-panel md:mt-0 md:p-7">
      <AnimatePresence mode="wait" initial={false}>
        {saved ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            role="status"
            aria-live="polite"
          >
            <motion.div
              initial={{ scale: 0, rotate: -30 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: 'spring', stiffness: 260, damping: 16, delay: 0.1 }}
              className="mb-3 inline-grid h-14 w-14 place-items-center rounded-full bg-mint-soft text-now"
            >
              <CheckCircle2 size={32} aria-hidden="true" />
            </motion.div>
            <Badge className="ml-3 align-top">{b.success.eyebrow}</Badge>
            <h3 className="text-[1.4rem]">{fill(b.success.title, { name: saved.name })}</h3>
            <p className="mt-2 text-muted">{b.success.text}</p>
            <dl className="mt-4 grid gap-2 rounded-[14px] bg-mint-soft p-4 text-[.95rem]">
              {Object.entries(b.success.fields).map(([k, label]) => (
                <div key={k} className="grid grid-cols-[120px_1fr] gap-2">
                  <dt className="text-muted">{label}</dt>
                  <dd className="font-bold">{saved[k]}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-4 grid gap-2.5">
              <Button
                variant="wa"
                block
                href={whatsappLink(contact.whatsappNumber, buildMessage(saved))}
              >
                <MessageCircle size={18} aria-hidden="true" />
                {b.success.whatsapp}
              </Button>
              <Button variant="line" block onClick={startOver}>
                {b.success.again}
              </Button>
            </div>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            noValidate
            onSubmit={handleSubmit(onSubmit)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            aria-label={b.page.title}
          >
            <span className={cn(labelCls, 'mt-0')} id="l-region">
              {b.labels.region}
            </span>
            <div className="flex flex-wrap gap-2" role="group" aria-labelledby="l-region">
              {demoSlots.regions.map((r, i) => (
                <ChoiceButton
                  key={r.name}
                  variant="chip"
                  pressed={slot.r === i}
                  onClick={() => setSlot((s) => ({ ...s, r: i, t: 0 }))}
                >
                  {r.name}
                </ChoiceButton>
              ))}
            </div>

            <span className={labelCls} id="l-day">
              {b.labels.day}
            </span>
            <div
              className="flex gap-2 overflow-x-auto pb-1.5 [-webkit-overflow-scrolling:touch]"
              role="group"
              aria-labelledby="l-day"
            >
              {days.map((d, i) => (
                <ChoiceButton
                  key={d.toISOString()}
                  variant="chip"
                  pressed={slot.d === i}
                  onClick={() => setSlot((s) => ({ ...s, d: i }))}
                  className="flex-none px-3.5 py-1.5 text-center leading-[1.2]"
                >
                  {WEEKDAYS[d.getDay()]}
                  <small className="block text-[.72rem] font-medium opacity-80">
                    {shortDate(d)}
                  </small>
                </ChoiceButton>
              ))}
            </div>

            <span className={labelCls} id="l-time">
              {b.labels.time}
            </span>
            <div className="flex flex-wrap gap-2" role="group" aria-labelledby="l-time">
              {slotsIst.map((mins, i) => {
                const f = formatMinutes(mins + region.offsetMinutes);
                return (
                  <ChoiceButton
                    key={mins}
                    variant="chip"
                    pressed={t === i}
                    onClick={() => setSlot((s) => ({ ...s, t: i }))}
                  >
                    {f.text}
                    {f.shift !== 0 && ` (${f.shift < 0 ? b.prevDay : b.nextDay})`}
                  </ChoiceButton>
                );
              })}
            </div>

            <label className={labelCls} htmlFor="fname">
              {b.labels.name}
            </label>
            <input
              id="fname"
              type="text"
              autoComplete="name"
              placeholder={b.placeholders.name}
              className="field"
              aria-invalid={errors.name ? 'true' : 'false'}
              aria-describedby={errors.name ? 'fname-err' : undefined}
              {...register('name')}
            />
            <FieldError id="fname-err" message={errors.name?.message} />

            <label className={labelCls} htmlFor="fphone">
              {b.labels.phone}
            </label>
            <div className="flex">
              <span className="grid min-h-[50px] place-items-center rounded-l-xl border-[1.5px] border-r-0 border-line bg-paper px-3 font-semibold text-muted">
                +91
              </span>
              <input
                id="fphone"
                type="tel"
                inputMode="numeric"
                autoComplete="tel-national"
                placeholder={b.placeholders.phone}
                className="field rounded-l-none"
                aria-invalid={errors.phone ? 'true' : 'false'}
                aria-describedby={errors.phone ? 'fphone-err' : undefined}
                {...register('phone')}
              />
            </div>
            <FieldError id="fphone-err" message={errors.phone?.message} />

            <label className={labelCls} htmlFor="flevel">
              {b.labels.level}
            </label>
            <select
              id="flevel"
              className="field"
              aria-invalid={errors.level ? 'true' : 'false'}
              {...register('level')}
            >
              {b.levels.map((l) => (
                <option key={l}>{l}</option>
              ))}
            </select>
            <FieldError message={errors.level?.message} />

            <label className={labelCls} htmlFor="fmode">
              {b.labels.mode}
            </label>
            <select
              id="fmode"
              className="field"
              aria-invalid={errors.mode ? 'true' : 'false'}
              {...register('mode')}
            >
              {b.modes.map((m) => (
                <option key={m}>{m}</option>
              ))}
            </select>
            <FieldError message={errors.mode?.message} />

            <div
              className="mt-[18px] rounded-[14px] bg-mint-soft p-3.5 text-[.95rem]"
              aria-live="polite"
            >
              <b className="font-display">
                {dayLabel(localDay)} · {local.text} {region.tz}
              </b>
              <br />
              {b.summaryThatIs} {WEEKDAYS[day.getDay()]} {shortDate(day)}, {ist} IST.
            </div>

            <div className="mt-4 grid gap-2.5">
              <Button type="submit" block disabled={isSubmitting}>
                {isSubmitting ? b.submitting : b.submit}
              </Button>
              <Button
                variant="wa"
                block
                href={whatsappLink(contact.whatsappNumber, buildMessage(values))}
                onClick={(e) => {
                  // Same rule as the prototype: don't open WhatsApp without valid details.
                  const check = bookingSchema.safeParse(values);
                  if (!check.success) {
                    e.preventDefault();
                    trigger();
                    setFocus(check.error.issues[0].path[0]);
                  }
                }}
              >
                <MessageCircle size={18} aria-hidden="true" />
                {b.whatsapp}
              </Button>
              <p className="text-[.82rem] text-muted">{b.privacy}</p>
              <p className="text-[.82rem] text-muted">{demoSlots.note}</p>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
