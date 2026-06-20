import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import heroImage from '../assets/construction-hero.png';

type Filter = 'All' | 'Ongoing' | 'Completed' | 'Residential' | 'Commercial';

type Project = {
  id: number;
  title: string;
  location: string;
  date: string;
  budget: string;
  status: 'Ongoing' | 'Completed';
  category: 'Residential' | 'Commercial';
};

const FILTERS: Filter[] = ['All', 'Ongoing', 'Completed', 'Residential', 'Commercial'];

const PROJECTS: Project[] = [
  {
    id: 1,
    title: 'Sunrise Residency - 48 Units',
    location: 'Ranchi, Jharkhand',
    date: 'Started Jan 2025',
    budget: 'Rs 4.2 Cr',
    status: 'Ongoing',
    category: 'Residential',
  },
  {
    id: 2,
    title: 'Nexus Commercial Hub',
    location: 'Bokaro, Jharkhand',
    date: 'Completed Dec 2024',
    budget: 'Rs 2.8 Cr',
    status: 'Completed',
    category: 'Commercial',
  },
  {
    id: 3,
    title: 'Green Valley Villas',
    location: 'Hazaribagh',
    date: 'In Progress',
    budget: 'Rs 1.5 Cr',
    status: 'Ongoing',
    category: 'Residential',
  },
];

const ProjectsSection: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<Filter>('All');

  const filtered =
    activeFilter === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.status === activeFilter || project.category === activeFilter);

  return (
    <section className="bg-white px-5 py-20 sm:px-8 lg:px-10 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="mb-9 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <SectionBadge>Our Work</SectionBadge>
            <h2 className="font-display text-5xl leading-[0.95] tracking-normal text-[#171717] sm:text-6xl">
              Featured Projects
            </h2>
          </div>

          <Link to="/projects" className="inline-flex w-fit items-center gap-2 rounded-md bg-[#171717] px-6 py-3.5 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-[#2a2a2a]">
            All Projects
            <ArrowRightIcon />
          </Link>
        </div>

        <div className="mb-10 flex flex-wrap gap-2">
          {FILTERS.map((filter) => (
            <button
              key={filter}
              type="button"
              onClick={() => setActiveFilter(filter)}
              className={`rounded-md border px-4 py-2.5 text-xs font-bold uppercase tracking-[0.12em] transition ${
                activeFilter === filter
                  ? 'border-[#d89b36] bg-[#d89b36] text-[#171717]'
                  : 'border-[#ded7cc] bg-white text-[#65615a] hover:border-[#d89b36] hover:text-[#171717]'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 items-stretch gap-5 md:grid-cols-3">
          {filtered.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
};

const ProjectCard: React.FC<{ project: Project }> = ({ project }) => {
  return (
    <Link
      to={`/projects/${project.id}`}
      className="group flex h-full flex-col overflow-hidden rounded-lg border border-[#e4ded4] bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-[0_22px_50px_rgba(24,24,24,0.12)]"
    >
      <div className="relative h-[240px] overflow-hidden">
        <img src={heroImage} alt="" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/68 via-black/10 to-transparent" />
        <div
          className={`absolute left-4 top-4 rounded-md px-3 py-1.5 text-xs font-bold uppercase tracking-[0.14em] ${
            project.status === 'Ongoing' ? 'bg-[#d89b36] text-[#171717]' : 'bg-emerald-600 text-white'
          }`}
        >
          {project.status}
        </div>
        <span className="absolute bottom-4 right-4 rounded-md bg-white/92 px-3 py-2 text-xs font-bold text-[#171717] opacity-0 transition group-hover:opacity-100">
          View Details
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-[#b77922]">{project.category}</div>
        <h3 className="font-display text-3xl leading-none tracking-normal text-[#171717]">{project.title}</h3>
        <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-sm text-[#65615a]">
          <span className="inline-flex items-center gap-1.5">
            <LocationIcon />
            {project.location}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <CalendarIcon />
            {project.date}
          </span>
          <span className="font-bold text-[#171717]">{project.budget}</span>
        </div>
      </div>
    </Link>
  );
};

const SectionBadge: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="mb-4 flex items-center gap-3">
    <span className="h-0.5 w-8 bg-[#d89b36]" />
    <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#b77922]">{children}</span>
  </div>
);

const ArrowRightIcon: React.FC = () => (
  <svg width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M5 12h14M13 5l7 7-7 7" />
  </svg>
);

const LocationIcon: React.FC = () => (
  <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0Z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);

const CalendarIcon: React.FC = () => (
  <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M8 2v4M16 2v4M3 10h18" />
    <rect x="3" y="4" width="18" height="18" rx="2" />
  </svg>
);

export default ProjectsSection;
