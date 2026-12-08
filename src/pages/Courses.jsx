import { useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { getLevels, getPapersByLevel, getPapersContent } from '@/lib/data';
import Seo from '@/components/ui/Seo';
import Section from '@/components/ui/Section';
import ChoiceButton from '@/components/ui/ChoiceButton';
import Badge from '@/components/ui/Badge';
import FinalCta from '@/components/sections/FinalCta';
import PageHeader from './PageHeader';

export default function Courses() {
  const content = getPapersContent();
  const levels = getLevels();
  const [params, setParams] = useSearchParams();
  const active = levels.some((l) => l.id === params.get('level')) ? params.get('level') : null;
  const groups = getPapersByLevel().filter((g) => !active || g.id === active);

  const select = (id) => {
    const next = new URLSearchParams(params);
    if (id) next.set('level', id);
    else next.delete('level');
    setParams(next, { replace: true, preventScrollReset: true });
  };

  return (
    <>
      <Seo title={content.page.title} description={content.page.description} />
      <PageHeader
        eyebrow={content.eyebrow}
        title={content.title}
        lead={content.note}
        crumbs={[{ label: content.page.title }]}
      />
      <Section tone="paper">
        <div className="flex flex-wrap gap-2" role="group" aria-label={content.page.filterLabel}>
          <ChoiceButton variant="chip" pressed={!active} onClick={() => select(null)}>
            {content.page.allLabel}
          </ChoiceButton>
          {levels.map((l) => (
            <ChoiceButton
              key={l.id}
              variant="chip"
              pressed={active === l.id}
              onClick={() => select(l.id)}
            >
              {l.n}. {l.name}
            </ChoiceButton>
          ))}
        </div>

        <div aria-live="polite">
          <AnimatePresence mode="popLayout" initial={false}>
            {groups.map((g) => (
              <motion.section
                key={g.id}
                layout
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="mt-10"
                aria-labelledby={`lvl-${g.id}`}
              >
                <div className="flex items-center gap-3.5">
                  <span
                    aria-hidden="true"
                    className="grid h-10 w-10 flex-none place-items-center rounded-xl bg-deep font-display font-extrabold text-mint"
                  >
                    {g.n}
                  </span>
                  <div>
                    <h2 id={`lvl-${g.id}`} className="text-[1.6rem] md:text-[1.9rem]">
                      {g.name}
                    </h2>
                    <span className="text-[.9rem] text-muted">{g.summary}</span>
                  </div>
                </div>
                <p className="mt-3 text-muted">{g.intro}</p>
                <ul className="mt-5 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
                  {g.papers.map((p) => (
                    <li key={p.code}>
                      <Link
                        to={`/courses/${p.code}`}
                        className="group flex h-full flex-col rounded-[20px] border border-line bg-white p-5 no-underline transition-[transform,box-shadow,border-color] duration-200 hover:-translate-y-1 hover:border-deep hover:shadow-panel"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <code className="rounded-lg bg-mint-soft px-2.5 py-1 font-display text-[.9rem] font-bold text-deep">
                            {p.code}
                          </code>
                          {p.kind && (
                            <Badge
                              variant={p.kind === 'essential' ? 'gold' : 'eyebrow'}
                              className="!mb-0 !px-2 !py-0.5 !text-[.66rem]"
                            >
                              {p.kind}
                            </Badge>
                          )}
                        </div>
                        <h3 className="mt-3">{p.name}</h3>
                        <p className="mt-1.5 flex-1 text-[.95rem] text-muted">{p.description}</p>
                        <span className="mt-4 inline-flex items-center gap-1.5 font-bold text-deep">
                          {content.page.viewPaper}
                          <ArrowRight
                            size={16}
                            aria-hidden="true"
                            className="transition-transform group-hover:translate-x-1"
                          />
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </motion.section>
            ))}
          </AnimatePresence>
        </div>
        <p className="mt-10 text-[.85rem] text-muted">{content.page.disclaimer}</p>
      </Section>
      <FinalCta />
    </>
  );
}
