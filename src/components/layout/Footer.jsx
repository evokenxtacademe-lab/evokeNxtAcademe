import { Link } from 'react-router-dom';
import { getSite } from '@/lib/data';
import { whatsappLink } from '@/lib/utils';

export default function Footer() {
  const { brand, contact, socials, footer, pagesNav } = getSite();
  const linkCls = 'no-underline hover:text-white hover:underline';
  return (
    <footer className="bg-ink pb-[30px] pt-9 text-[.93rem] text-[#B7D3C8]">
      <div className="wrap">
        <div className="grid gap-[22px] md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <b className="mb-1.5 block font-display text-white">{brand.fullName}</b>
            {brand.tagline}
            <br />
            {brand.summary}
          </div>
          <div>
            <b className="mb-1.5 block font-display text-white">{footer.contactTitle}</b>
            <ul className="space-y-0.5">
              <li>
                <a className={linkCls} href={contact.phoneHref}>
                  {contact.phone}
                </a>
              </li>
              <li>
                <a className={linkCls} href={`mailto:${contact.email}`}>
                  {contact.email}
                </a>
              </li>
              <li>
                WhatsApp:{' '}
                <a
                  className={linkCls}
                  href={whatsappLink(contact.whatsappNumber)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {contact.whatsappDisplay}
                </a>
              </li>
            </ul>
          </div>
          <div>
            <b className="mb-1.5 block font-display text-white">{footer.followTitle}</b>
            <ul className="space-y-0.5">
              {socials.map((s) => (
                <li key={s.label}>
                  <a className={linkCls} href={s.href} target="_blank" rel="noopener noreferrer">
                    {s.label}
                    {s.handle && ` ${s.handle}`}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <nav aria-label="Footer">
            <b className="mb-1.5 block font-display text-white">{footer.pagesTitle}</b>
            <ul className="space-y-0.5">
              {pagesNav.map((p) => (
                <li key={p.to}>
                  <Link className={linkCls} to={p.to}>
                    {p.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <p className="mt-[26px] max-w-none border-t border-white/15 pt-[18px] text-[.82rem] text-sage-dim">
          {footer.made}
        </p>
      </div>
    </footer>
  );
}
