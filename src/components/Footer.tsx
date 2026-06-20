import React from 'react';
import { Link } from 'react-router-dom';

/* ── Icons (must be defined before data arrays that use them) ── */
const ArrowRightIcon = () => (
  <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
    <path d="M5 12h14M13 5l7 7-7 7" />
  </svg>
);
const BuildingIcon = () => (
  <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
    <path d="M4 22V3h12v19M16 8h4v14M8 7h4M8 12h4M8 17h4" />
  </svg>
);
const PhoneIcon = () => (
  <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
    <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.5 2.8.7A2 2 0 0 1 22 16.9Z" />
  </svg>
);
const MailIcon = () => (
  <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
    <rect x="2" y="4" width="20" height="16" rx="2" />
    <path d="m2 7 10 7 10-7" />
  </svg>
);
const PinIcon = () => (
  <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
    <path d="M12 21s-8-7.3-8-12a8 8 0 1 1 16 0c0 4.7-8 12-8 12Z" />
    <circle cx="12" cy="9" r="2.5" />
  </svg>
);
const FacebookIcon = () => (
  <svg width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);
const InstagramIcon = () => (
  <svg width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
    <rect x="2" y="2" width="20" height="20" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" />
  </svg>
);
const LinkedInIcon = () => (
  <svg width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);
const YouTubeIcon = () => (
  <svg width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
    <path d="M22.5 6.5a2.8 2.8 0 0 0-2-2C18.9 4 12 4 12 4s-6.9 0-8.5.5a2.8 2.8 0 0 0-2 2C1 8.1 1 12 1 12s0 3.9.5 5.5a2.8 2.8 0 0 0 2 2C5.1 20 12 20 12 20s6.9 0 8.5-.5a2.8 2.8 0 0 0 2-2C23 15.9 23 12 23 12s0-3.9-.5-5.5Z" />
    <polygon points="10,15 16,12 10,9" fill="currentColor" stroke="none" />
  </svg>
);

/* ── Data (safe to use icons now) ── */
const QUICK_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Projects', to: '/projects' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Contact', to: '/contact' },
];

const SERVICES_LINKS = [
  { label: 'Residential Construction', to: '/services#residential' },
  { label: 'Commercial Buildings', to: '/services#commercial' },
  { label: 'Interior Design & Fit-Out', to: '/services#interior' },
  { label: 'Renovation & Remodeling', to: '/services#renovation' },
  { label: 'Road & Infrastructure', to: '/services#infrastructure' },
  { label: 'Consultation & Planning', to: '/services#consultation' },
];

const CONTACT_INFO = [
  { icon: <PhoneIcon />, text: '+91 98765 43210', href: 'tel:+919876543210' },
  { icon: <MailIcon />, text: 'info@yourcompany.com', href: 'mailto:info@yourcompany.com' },
  { icon: <PinIcon />, text: 'Bistupur, Jamshedpur, Jharkhand — 831001', href: null },
];

const SOCIALS = [
  { name: 'Facebook', href: '#', icon: <FacebookIcon /> },
  { name: 'Instagram', href: '#', icon: <InstagramIcon /> },
  { name: 'LinkedIn', href: '#', icon: <LinkedInIcon /> },
  { name: 'YouTube', href: '#', icon: <YouTubeIcon /> },
];

/* ── Helper ── */
const FooterHeading: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="mb-6 flex items-center gap-3">
    <span className="h-0.5 w-6 bg-[#d89b36]" />
    <h4 className="text-xs font-bold uppercase tracking-[0.22em] text-[#f0b75d]">{children}</h4>
  </div>
);

/* ── Component ── */
const Footer: React.FC = () => {
  return (
    <footer className="bg-[#0e0e0e] text-white">

      {/* ── Top CTA Strip ── */}
      <div className="border-b border-white/8 bg-[#d89b36]/8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-5 py-8 sm:flex-row sm:px-8 lg:px-10">
          <div className="flex items-center gap-4">
            <div className="hidden h-10 w-10 place-items-center rounded-md border border-[#d89b36]/35 bg-[#d89b36]/12 text-[#f0b75d] sm:grid">
              <PhoneIcon />
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#f0b75d]">Start Your Project Today</p>
              <p className="mt-0.5 text-sm text-white/50">Free consultation & site visit available</p>
            </div>
          </div>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 rounded-md bg-[#d89b36] px-6 py-3 text-sm font-bold text-[#0e0e0e] transition hover:bg-[#f0b75d] hover:-translate-y-0.5"
          >
            Get a Free Quote
            <ArrowRightIcon />
          </Link>
        </div>
      </div>

      {/* ── Main Footer Body ── */}
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-10 lg:py-20">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-[1.8fr_1fr_1fr_1.4fr]">

          {/* Col 1 — Brand */}
          <div className="flex flex-col gap-6">
            <div>
              <div className="flex items-center gap-3">
                <div className="grid h-10 w-10 place-items-center rounded-md border border-[#d89b36]/40 bg-[#d89b36]/14 text-[#f0b75d]">
                  <BuildingIcon />
                </div>
                <span className="font-display text-2xl leading-none tracking-wide text-white">
                  YourCompany
                </span>
              </div>
              <div className="mt-1 ml-[52px] text-[10px] font-bold uppercase tracking-[0.28em] text-[#d89b36]/60">
                Constructions & Infrastructure
              </div>
            </div>

            <p className="text-sm leading-7 text-white/45">
              Building trust through quality craftsmanship since 2005. From custom residences to large-scale civil works — we deliver excellence on every project.
            </p>

            {/* Stat pills */}
            <div className="flex flex-wrap gap-3">
              {[['18+', 'Years'], ['350+', 'Projects'], ['100%', 'Committed']].map(([num, label]) => (
                <div
                  key={label}
                  className="rounded-md border border-white/8 bg-white/4 px-4 py-2 text-center"
                >
                  <p className="font-display text-xl leading-none text-[#f0b75d]">{num}</p>
                  <p className="mt-1 text-[10px] uppercase tracking-widest text-white/35">{label}</p>
                </div>
              ))}
            </div>

            {/* Socials */}
            <div className="flex gap-2.5">
              {SOCIALS.map((s) => (
                <a
                  key={s.name}
                  href={s.href}
                  aria-label={s.name}
                  className="grid h-9 w-9 place-items-center rounded-md border border-white/10 text-white/35 transition hover:border-[#d89b36]/50 hover:text-[#f0b75d]"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Col 2 — Quick Links */}
          <div>
            <FooterHeading>Quick Links</FooterHeading>
            <ul className="flex flex-col gap-3">
              {QUICK_LINKS.map((l) => (
                <li key={l.label}>
                  <Link
                    to={l.to}
                    className="group flex items-center gap-2 text-sm text-white/45 transition hover:text-[#f0b75d]"
                  >
                    <span className="h-px w-4 bg-white/20 transition group-hover:w-5 group-hover:bg-[#d89b36]" />
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3 — Services */}
          <div>
            <FooterHeading>Our Services</FooterHeading>
            <ul className="flex flex-col gap-3">
              {SERVICES_LINKS.map((l) => (
                <li key={l.label}>
                  <Link
                    to={l.to}
                    className="group flex items-center gap-2 text-sm text-white/45 transition hover:text-[#f0b75d]"
                  >
                    <span className="h-px w-4 bg-white/20 transition group-hover:w-5 group-hover:bg-[#d89b36]" />
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4 — Contact */}
          <div>
            <FooterHeading>Contact Info</FooterHeading>
            <ul className="flex flex-col gap-5">
              {CONTACT_INFO.map((item) => (
                <li key={item.text} className="flex items-start gap-3">
                  <div className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-md border border-[#d89b36]/25 bg-[#d89b36]/8 text-[#f0b75d]">
                    {item.icon}
                  </div>
                  {item.href ? (
                    <a
                      href={item.href}
                      className="text-sm leading-6 text-white/45 transition hover:text-[#f0b75d]"
                    >
                      {item.text}
                    </a>
                  ) : (
                    <span className="text-sm leading-6 text-white/45">{item.text}</span>
                  )}
                </li>
              ))}
            </ul>

            {/* Map CTA */}
            <a
              href="https://maps.google.com"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 inline-flex items-center gap-2 rounded-md border border-white/10 px-4 py-2.5 text-xs font-bold uppercase tracking-[0.16em] text-white/40 transition hover:border-[#d89b36]/50 hover:text-[#f0b75d]"
            >
              <PinIcon />
              View on Map
            </a>
          </div>
        </div>
      </div>

      {/* ── Bottom Bar ── */}
      <div className="border-t border-white/8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-5 py-5 text-xs text-white/25 sm:flex-row sm:px-8 lg:px-10">
          <p>© {new Date().getFullYear()} YourCompany Constructions. All rights reserved.</p>
          <div className="flex items-center gap-5">
            <Link to="/privacy" className="transition hover:text-[#f0b75d]">Privacy Policy</Link>
            <span className="h-3 w-px bg-white/15" />
            <Link to="/terms" className="transition hover:text-[#f0b75d]">Terms of Use</Link>
            <span className="h-3 w-px bg-white/15" />
            <Link to="/sitemap" className="transition hover:text-[#f0b75d]">Sitemap</Link>
          </div>
        </div>
      </div>

    </footer>
  );
};

export default Footer;