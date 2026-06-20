import React from 'react';
import { Link } from 'react-router-dom';

type Service = {
  num: string;
  title: string;
  desc: string;
  icon: React.ReactNode;
};

const SERVICES: Service[] = [
  {
    num: '01',
    title: 'Residential Construction',
    desc: 'Custom homes, villas, apartments, and extensions built with controlled costs and site supervision.',
    icon: <HomeIcon />,
  },
  {
    num: '02',
    title: 'Commercial Buildings',
    desc: 'Offices, showrooms, retail spaces, and business facilities with practical layouts and strong structure.',
    icon: <BuildingIcon />,
  },
  {
    num: '03',
    title: 'Interior Design & Fit-Out',
    desc: 'Flooring, false ceiling, electrical, plumbing, furniture coordination, and premium finishing.',
    icon: <SparkIcon />,
  },
  {
    num: '04',
    title: 'Renovation & Remodeling',
    desc: 'Complete upgrades for homes and offices while protecting structural integrity and daily usability.',
    icon: <ToolIcon />,
  },
  {
    num: '05',
    title: 'Road & Infrastructure',
    desc: 'Roads, drainage, boundary walls, site development, and civil infrastructure for larger properties.',
    icon: <MapIcon />,
  },
  {
    num: '06',
    title: 'Consultation & Planning',
    desc: 'Budget estimates, BOQ preparation, drawing review, structural planning, and execution strategy.',
    icon: <HelpIcon />,
  },
];

const ServicesSection: React.FC = () => {
  return (
    <section className="bg-[#141414] px-5 py-20 text-white sm:px-8 lg:px-10 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <SectionBadge>What We Do</SectionBadge>
            <h2 className="font-display text-5xl leading-[0.95] tracking-normal sm:text-6xl">
              Our Core Services
            </h2>
          </div>

          <Link to="/services" className="inline-flex w-fit items-center gap-2 rounded-md border border-white/16 px-6 py-3.5 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:border-[#f0b75d]/70 hover:text-[#f0b75d]">
            View All Services
            <ArrowRightIcon />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-px overflow-hidden rounded-lg border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service) => (
            <ServiceCard key={service.num} service={service} />
          ))}
        </div>
      </div>
    </section>
  );
};

const ServiceCard: React.FC<{ service: Service }> = ({ service }) => {
  return (
    <div className="group relative min-h-[270px] bg-[#202020] p-7 transition hover:bg-[#292929] sm:p-8">
      <div className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-[#d89b36] transition-transform duration-300 group-hover:scale-x-100" />
      <div className="flex items-start justify-between gap-4">
        <div className="grid h-12 w-12 place-items-center rounded-md border border-[#d89b36]/35 bg-[#d89b36]/12 text-[#f0b75d]">
          {service.icon}
        </div>
        <span className="font-display text-5xl leading-none text-white/10 transition group-hover:text-[#d89b36]/24">{service.num}</span>
      </div>
      <h3 className="mt-7 font-display text-3xl leading-none tracking-normal text-white">{service.title}</h3>
      <p className="mt-4 text-sm leading-7 text-white/58">{service.desc}</p>
    </div>
  );
};

const SectionBadge: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="mb-4 flex items-center gap-3">
    <span className="h-0.5 w-8 bg-[#d89b36]" />
    <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#f0b75d]">{children}</span>
  </div>
);

const ArrowRightIcon: React.FC = () => (
  <svg width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M5 12h14M13 5l7 7-7 7" />
  </svg>
);

function HomeIcon() {
  return (
  <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M3 10.5 12 3l9 7.5V21a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1V10.5Z" />
  </svg>
  );
}

function BuildingIcon() {
  return (
  <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M4 22V3h12v19M16 8h4v14M8 7h4M8 12h4M8 17h4" />
  </svg>
  );
}

function SparkIcon() {
  return (
  <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
    <path d="m12 2 2.5 6.5L21 11l-6.5 2.5L12 20l-2.5-6.5L3 11l6.5-2.5L12 2Z" />
  </svg>
  );
}

function ToolIcon() {
  return (
  <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.6-3.6a6 6 0 0 1-7.8 7.8l-6.9 6.9a2.1 2.1 0 0 1-3-3l6.9-6.9a6 6 0 0 1 7.8-7.8l-3.6 3.6Z" />
  </svg>
  );
}

function MapIcon() {
  return (
  <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
    <path d="m9 18-6 3V6l6-3 6 3 6-3v15l-6 3-6-3Z" />
    <path d="M9 3v15M15 6v15" />
  </svg>
  );
}

function HelpIcon() {
  return (
  <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
    <circle cx="12" cy="12" r="10" />
    <path d="M9.1 9a3 3 0 1 1 4.7 2.5c-1.1.7-1.8 1.3-1.8 2.5" />
    <path d="M12 17h.01" />
  </svg>
  );
}

export default ServicesSection;
