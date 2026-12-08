import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';
import { getLevelById, getPaperByCode, getPapers, getPapersContent } from '@/lib/data';
import { fill } from '@/lib/utils';
import Seo from '@/components/ui/Seo';
import Section from '@/components/ui/Section';
import Card from '@/components/ui/Card';
import { RevealGroup, RevealItem } from '@/components/ui/Reveal';
import BookLink from '@/components/sections/BookLink';
import { PaperRow } from '@/components/sections/PapersByLevel';
import PageHeader from './PageHeader';
import NotFound from './NotFound';

export default function PaperDetail() {
  const { code } = useParams();
  const paper = getPaperByCode(code);
  if (!paper) return <NotFound />;

  const content = getPapersContent();
  const t = content.page;
  const level = getLevelById(paper.level);
  const others = getPapers(paper.level).filter((p) => p.code !== paper.code);

  return (
    <>
      <Seo title={`${paper.name} (${paper.code})`} description={paper.description} />
      <PageHeader
        eyebrow={`${level.name} level · ${paper.code}`}
        title={paper.name}
        lead={paper.description}
        crumbs={[{ label: t.title, to: '/courses' }, { label: paper.code }]}
      >
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <BookLink>{fill(t.detailCta, { code: paper.code })}</BookLink>
          <Link
            to="/courses"
            className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-[14px] border-2 border-white/50 px-6 font-bold text-white no-underline hover:bg-white/10"
          >
            <ArrowLeft size={18} aria-hidden="true" />
            {t.back}
          </Link>
        </div>
      </PageHeader>
      <Section tone="paper" wrapClassName="grid gap-6 md:grid-cols-[1.4fr_1fr] md:items-start">
        <Card>
          <h2 className="text-[1.5rem] md:text-[1.8rem]">{t.detailTopics}</h2>
          <RevealGroup as="ul" className="mt-4 grid gap-2.5">
            {paper.topics.map((topic) => (
              <RevealItem as="li" key={topic} className="flex items-start gap-2.5">
                <CheckCircle2 size={20} aria-hidden="true" className="mt-0.5 flex-none text-now" />
                {topic}
              </RevealItem>
            ))}
          </RevealGroup>
          <h2 className="mt-8 text-[1.3rem] md:text-[1.5rem]">{t.detailHow}</h2>
          <p className="mt-2 text-muted">{t.detailHowText}</p>
        </Card>
        <div className="grid gap-4">
          <Card variant="result">
            <dl className="grid gap-3">
              <div className="border-l-[3px] border-mint pl-3">
                <dt className="text-[.74rem] font-bold uppercase tracking-[.1em] text-mint">
                  {t.detailLevel}
                </dt>
                <dd className="mt-0.5 text-sage-pale">
                  {level.n}. {level.name} · {level.summary}
                </dd>
              </div>
              <div className="border-l-[3px] border-mint pl-3">
                <dt className="text-[.74rem] font-bold uppercase tracking-[.1em] text-mint">
                  {t.detailFormat}
                </dt>
                <dd className="mt-0.5 text-sage-pale">{paper.format}</dd>
              </div>
            </dl>
            <BookLink block className="mt-5">
              {fill(t.detailCta, { code: paper.code })}
            </BookLink>
          </Card>
          {others.length > 0 && (
            <Card>
              <h2 className="text-[1.15rem]">{t.detailOther}</h2>
              <div className="mt-3 grid gap-2">
                {others.map((p) => (
                  <PaperRow key={p.code} paper={p} />
                ))}
              </div>
            </Card>
          )}
          <p className="text-[.85rem] text-muted">{t.disclaimer}</p>
        </div>
      </Section>
    </>
  );
}
