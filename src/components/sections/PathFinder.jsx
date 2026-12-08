import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { getQuiz } from '@/lib/data';
import { fill } from '@/lib/utils';
import Section from '@/components/ui/Section';
import SectionHeading from '@/components/ui/SectionHeading';
import Badge from '@/components/ui/Badge';
import ChoiceButton from '@/components/ui/ChoiceButton';
import Reveal from '@/components/ui/Reveal';
import BookLink from './BookLink';

/** Two-question course recommender ("Answer two questions"). */
export default function PathFinder() {
  const quiz = getQuiz();
  const [whoQ, hoursQ] = quiz.questions;
  const [answers, setAnswers] = useState({
    [whoQ.id]: whoQ.defaultIndex,
    [hoursQ.id]: hoursQ.defaultIndex,
  });
  const who = whoQ.options[answers[whoQ.id]];
  const hours = hoursQ.options[answers[hoursQ.id]];
  const r = quiz.result;

  return (
    <Section id="find" tone="white">
      <SectionHeading eyebrow={quiz.eyebrow} title={quiz.title} lead={quiz.lead} />
      <Reveal className="mt-6 grid gap-[22px] rounded-4xl border border-line bg-paper p-5 md:grid-cols-2 md:gap-[30px] md:p-[30px]">
        <div className="grid content-start gap-6 md:gap-[22px]">
          {quiz.questions.map((q) => (
            <fieldset key={q.id}>
              <legend className="mb-2.5 block font-bold">{q.label}</legend>
              <div className="grid gap-[9px]">
                {q.options.map((o, i) => (
                  <ChoiceButton
                    key={o.id}
                    className="group"
                    pressed={answers[q.id] === i}
                    onClick={() => setAnswers((a) => ({ ...a, [q.id]: i }))}
                  >
                    <span>
                      {o.title}
                      <small className="block text-[.8rem] font-medium text-muted group-aria-pressed:text-sage">
                        {o.sub}
                      </small>
                    </span>
                    <span
                      aria-hidden="true"
                      className="grid h-6 w-6 flex-none place-items-center rounded-full border-2 border-line transition-colors group-aria-pressed:border-mint group-aria-pressed:bg-mint"
                    >
                      <span className="h-2 w-2 scale-0 rounded-full bg-deep transition-transform group-aria-pressed:scale-100" />
                    </span>
                  </ChoiceButton>
                ))}
              </div>
            </fieldset>
          ))}
        </div>
        <div
          className="self-start rounded-[20px] bg-gradient-to-br from-deep to-deeper p-[22px] text-white md:sticky md:top-24"
          aria-live="polite"
        >
          <Badge variant="eyebrowDark" className="!mb-2.5">
            {r.eyebrow}
          </Badge>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={`${who.id}-${hours.id}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
            >
              <h3 className="text-[1.4rem]">
                {fill(r.titleTemplate, { who: who.title, hours: hours.title.toLowerCase() })}
              </h3>
              <div className="mt-4 grid gap-3">
                {[
                  [r.rows.start, who.start],
                  [r.rows.pace, `${hours.pace}. ${hours.how}`],
                  [r.rows.note, who.note],
                ].map(([label, text]) => (
                  <div key={label} className="border-l-[3px] border-mint pl-3">
                    <span className="block text-[.74rem] font-bold uppercase tracking-[.1em] text-mint">
                      {label}
                    </span>
                    <p className="mt-0.5 text-sage-pale">{text}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
          <BookLink level={who.level} block className="mt-5">
            {r.cta}
          </BookLink>
          <p className="mt-3.5 text-[.82rem] text-[#A9C9BB]">{r.fine}</p>
        </div>
      </Reveal>
    </Section>
  );
}
