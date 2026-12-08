import { motion } from 'framer-motion';
import { getSite } from '@/lib/data';
import Seo from '@/components/ui/Seo';
import Section from '@/components/ui/Section';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';

export default function NotFound() {
  const { notFound } = getSite();
  return (
    <>
      <Seo title={notFound.eyebrow} description={notFound.text} noindex />
      <Section tone="paper" className="min-h-[60vh]" wrapClassName="text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="mx-auto flex max-w-xl flex-col items-center"
        >
          <motion.span
            aria-hidden="true"
            className="mb-4 font-display text-[5rem] font-extrabold leading-none text-mint"
            animate={{ rotate: [0, -4, 4, 0] }}
            transition={{ duration: 2.4, repeat: Infinity, repeatDelay: 1.5 }}
          >
            404
          </motion.span>
          <Badge>{notFound.eyebrow}</Badge>
          <h1 className="text-[clamp(1.9rem,6vw,2.8rem)]">{notFound.title}</h1>
          <p className="mx-auto mt-3 text-muted">{notFound.text}</p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Button to={notFound.primary.to}>{notFound.primary.label}</Button>
            <Button to={notFound.secondary.to} variant="line">
              {notFound.secondary.label}
            </Button>
          </div>
        </motion.div>
      </Section>
    </>
  );
}
