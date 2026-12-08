import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';
import Badge from '@/components/ui/Badge';

/** Dark hero band used at the top of inner pages, with breadcrumbs. */
export default function PageHeader({ eyebrow, title, lead, crumbs = [], children }) {
  return (
    <section className="relative overflow-hidden bg-[radial-gradient(120%_80%_at_85%_0%,theme(colors.forest)_0%,theme(colors.deep)_45%,theme(colors.deeper)_100%)] pb-12 pt-8 text-white md:pb-16 md:pt-14">
      <div className="wrap relative">
        {crumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="mb-5 text-[.88rem] text-sage">
            <ol className="flex flex-wrap items-center gap-1">
              <li>
                <Link to="/" className="no-underline hover:text-white hover:underline">
                  Home
                </Link>
              </li>
              {crumbs.map((c, i) => (
                <li key={c.label} className="flex items-center gap-1">
                  <ChevronRight size={14} aria-hidden="true" />
                  {c.to && i < crumbs.length - 1 ? (
                    <Link to={c.to} className="no-underline hover:text-white hover:underline">
                      {c.label}
                    </Link>
                  ) : (
                    <span aria-current="page" className="text-white">
                      {c.label}
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        )}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          {eyebrow && <Badge variant="eyebrowDark">{eyebrow}</Badge>}
          <h1 className="max-w-3xl">{title}</h1>
          {lead && <p className="mt-4 text-[1.1rem] text-sage-light">{lead}</p>}
          {children}
        </motion.div>
      </div>
    </section>
  );
}
