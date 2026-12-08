import { Check, Minus } from 'lucide-react';
import { getModes } from '@/lib/data';
import Seo from '@/components/ui/Seo';
import Section from '@/components/ui/Section';
import Reveal from '@/components/ui/Reveal';
import Ways from '@/components/sections/Ways';
import Week from '@/components/sections/Week';
import FinalCta from '@/components/sections/FinalCta';
import PageHeader from './PageHeader';

export default function Learn() {
  const m = getModes();
  const c = m.comparison;
  return (
    <>
      <Seo title={m.page.title} description={m.page.description} />
      <PageHeader
        eyebrow={m.eyebrow}
        title={m.title}
        lead={m.pricing}
        crumbs={[{ label: m.page.title }]}
      />
      <Ways showCta headingAs="h2" />
      <Section tone="white">
        <Reveal>
          <h2>{c.title}</h2>
          <div className="mt-6 overflow-x-auto rounded-[20px] border border-line">
            <table className="w-full min-w-[560px] border-collapse bg-white text-left">
              <caption className="sr-only">{c.title}</caption>
              <thead className="bg-deep text-white">
                <tr>
                  <th scope="col" className="p-4 font-display">
                    <span className="sr-only">Feature</span>
                  </th>
                  {c.columns.map((col) => (
                    <th key={col} scope="col" className="p-4 text-center font-display">
                      {col}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {c.rows.map((row) => (
                  <tr key={row.label} className="border-t border-line even:bg-paper">
                    <th scope="row" className="p-4 font-semibold">
                      {row.label}
                    </th>
                    {row.values.map((v, i) => (
                      <td key={c.columns[i]} className="p-4 text-center">
                        {v ? (
                          <Check className="mx-auto text-now" size={22} aria-label="Yes" />
                        ) : (
                          <Minus className="mx-auto text-line" size={22} aria-label="No" />
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-[.92rem] text-muted">{m.pricing}</p>
        </Reveal>
      </Section>
      <Week />
      <FinalCta />
    </>
  );
}
