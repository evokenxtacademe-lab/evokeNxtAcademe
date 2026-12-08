import { useId, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { cn } from '@/lib/utils';

/**
 * Accessible accordion: each header is a button with aria-expanded/aria-controls.
 * `items` = [{ id, header, content }]. `renderIcon(open)` lets callers pick the +/− or chevron look.
 */
export default function Accordion({
  items,
  defaultOpen = [],
  multiple = true,
  className,
  itemClassName,
  buttonClassName,
  panelClassName,
  renderIcon,
  headingLevel: H = 'h3',
}) {
  const uid = useId();
  const [open, setOpen] = useState(() => new Set(defaultOpen));

  const toggle = (id) =>
    setOpen((prev) => {
      const next = new Set(multiple ? prev : []);
      if (prev.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  return (
    <div className={className}>
      {items.map((item) => {
        const isOpen = open.has(item.id);
        const btnId = `${uid}-b-${item.id}`;
        const panelId = `${uid}-p-${item.id}`;
        return (
          <div key={item.id} className={itemClassName}>
            <H className="font-body text-base font-bold tracking-normal">
              <button
                type="button"
                id={btnId}
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggle(item.id)}
                className={cn('flex w-full items-center text-left', buttonClassName)}
              >
                {item.header}
                {renderIcon?.(isOpen)}
              </button>
            </H>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={panelId}
                  role="region"
                  aria-labelledby={btnId}
                  key="panel"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                  className="overflow-hidden"
                >
                  <div className={panelClassName}>{item.content}</div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
