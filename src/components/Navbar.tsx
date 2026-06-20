import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

type NavLink = {
  label: string;
  href: string;
};

const NAV_LINKS: NavLink[] = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'Projects', href: '/projects' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'Contact', href: '/contact' },
];

const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeLink, setActiveLink] = useState('Home');

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 18);

    handleScroll();
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={`fixed left-0 right-0 top-0 z-50 border-b border-white/10 bg-[#121212]/92 backdrop-blur-xl transition-all duration-300 ${
        scrolled ? 'shadow-[0_18px_45px_rgba(0,0,0,0.24)]' : ''
      }`}
    >
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">
        <Link to="/" className="group flex items-center gap-3" onClick={() => setActiveLink('Home')}>
          <span className="grid h-10 w-10 place-items-center rounded-md bg-[#d89b36] font-display text-2xl leading-none text-[#151515] shadow-[0_10px_30px_rgba(216,155,54,0.25)] transition-transform group-hover:-translate-y-0.5">
            B
          </span>
          <span className="font-display text-2xl tracking-normal text-white">
            Build<span className="text-[#d89b36]">Master</span>
          </span>
        </Link>

        <div className="hidden items-center gap-3 lg:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.label}
              to={link.href}
              onClick={() => setActiveLink(link.label)}
              className={`rounded-md px-3.5 py-2 text-sm text-white font-medium transition-colors ${
                activeLink === link.label
                  ? 'bg-white/8 text-[#f0b75d]'
                  : 'text-white hover:bg-white/6 hover:text-white'
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="hidden items-center gap-8 lg:flex">
          <a href="tel:+919876543210" className="inline-flex items-center gap-2 text-sm font-semibold text-white/78 bg-white/9 p-2.5 hover:text-[#f0b75d]">
            <PhoneIcon />
            +91 98765 43210
          </a>
          <Link to="/contact" className="inline-flex items-center gap-2 rounded-md bg-[#d89b36] px-5 py-2.5 text-sm font-bold text-[#151515] shadow-[0_12px_30px_rgba(216,155,54,0.22)] transition hover:-translate-y-0.5 hover:bg-[#efb85d]">
            Get a Quote
            <ArrowRightIcon />
          </Link>
        </div>

        <button
          type="button"
          className="grid h-10 w-10 place-items-center rounded-md border border-white/12 text-white transition hover:bg-white/8 lg:hidden"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <CloseIcon /> : <HamburgerIcon />}
        </button>
      </div>

      {menuOpen && (
        <div className="border-t border-white/10 bg-[#171717] px-5 pb-6 pt-3 shadow-2xl lg:hidden">
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.label}
                to={link.href}
                onClick={() => {
                  setActiveLink(link.label);
                  setMenuOpen(false);
                }}
                className={`rounded-md px-3 py-3 text-sm font-medium transition ${
                  activeLink === link.label ? 'bg-[#d89b36] text-[#151515]' : 'text-white/70 hover:bg-white/8 hover:text-white'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>
          <Link
            to="/contact"
            className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-md bg-[#d89b36] px-5 py-3 text-sm font-bold text-[#151515]"
            onClick={() => setMenuOpen(false)}
          >
            Get a Quote
            <ArrowRightIcon />
          </Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;

const PhoneIcon: React.FC = () => (
  <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.62 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.91 9.91a16 16 0 0 0 6.12 6.12l.91-.96a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
  </svg>
);

const ArrowRightIcon: React.FC = () => (
  <svg width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M5 12h14M13 5l7 7-7 7" />
  </svg>
);

const HamburgerIcon: React.FC = () => (
  <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M4 7h16M4 12h16M4 17h16" />
  </svg>
);

const CloseIcon: React.FC = () => (
  <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M18 6 6 18M6 6l12 12" />
  </svg>
);
