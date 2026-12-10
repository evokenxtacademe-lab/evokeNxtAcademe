import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { getSite } from '@/lib/data';
import { cn } from '@/lib/utils';
import Logo from '../../assets/logo/evoke-transparent.png';
import Button from '@/components/ui/Button';

export default function Header() {
  const { nav, drawerNav, headerCta } = getSite();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const btnRef = useRef(null);

  // Close the drawer on any navigation.
  useEffect(() => setOpen(false), [location.pathname, location.hash, location.key]);

  // Escape closes the drawer and returns focus to the menu button.
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setOpen(false);
        btnRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={cn(
        'sticky top-0 z-30 border-b border-line bg-paper/95 backdrop-blur-md transition-shadow duration-300',
        scrolled && 'shadow-[0_8px_24px_-18px_rgba(8,36,31,.45)]',
      )}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-3 focus:top-3 focus:z-50 focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:font-bold"
      >
        Skip to content
      </a>
      <div className="wrap">
        <div className="flex h-[62px] items-center justify-between">
          <img
            src={Logo}
            alt="Evoke Logo"
            className="h-10 w-auto shrink-0"
          />
          <nav className="hidden gap-[26px] md:flex" aria-label="Main">
            {nav.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="relative text-[.95rem] font-semibold text-muted no-underline transition-colors after:absolute after:-bottom-1 after:left-0 after:h-0.5 after:w-full after:origin-left after:scale-x-0 after:rounded after:bg-mint after:transition-transform after:duration-300 hover:text-ink hover:after:scale-x-100"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <Button
            to={headerCta.to}
            size="sm"
            className="hidden shadow-none hover:shadow-none md:inline-flex"
          >
            {headerCta.label}
          </Button>
          <button
            ref={btnRef}
            type="button"
            className="grid h-11 w-11 place-items-center rounded-xl border border-line bg-white md:hidden"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-drawer"
            onClick={() => setOpen((o) => !o)}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={open ? 'x' : 'menu'}
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.15 }}
              >
                {open ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
              </motion.span>
            </AnimatePresence>
          </button>
        </div>
      </div>
      <AnimatePresence initial={false}>
        {open && (
          <motion.nav
            id="mobile-drawer"
            aria-label="Mobile"
            key="drawer"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden border-t border-line bg-white md:hidden"
          >
            <motion.ul
              initial="hidden"
              animate="show"
              variants={{ show: { transition: { staggerChildren: 0.04, delayChildren: 0.05 } } }}
            >
              {drawerNav.map((item) => (
                <motion.li
                  key={item.to}
                  variants={{ hidden: { opacity: 0, x: -12 }, show: { opacity: 1, x: 0 } }}
                >
                  <Link
                    to={item.to}
                    onClick={() => setOpen(false)}
                    className="block border-b border-line px-[18px] py-[15px] font-semibold no-underline hover:bg-mint-soft"
                  >
                    {item.label}
                  </Link>
                </motion.li>
              ))}
            </motion.ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
