import React, { useState } from 'react';

type GalleryItem = {
  id: string;
  category: string;
  title: string;
  location: string;
  year: string;
  image: string; // replace with actual image paths
};

const CATEGORIES = ['All', 'Residential', 'Commercial', 'Interior', 'Infrastructure'];

const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: '01',
    category: 'Residential',
    title: 'The Meridian Villa',
    location: 'Jamshedpur, Jharkhand',
    year: '2024',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80',
  },
  {
    id: '02',
    category: 'Commercial',
    title: 'Apex Business Hub',
    location: 'Ranchi, Jharkhand',
    year: '2024',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80',
  },
  {
    id: '03',
    category: 'Interior',
    title: 'Golden Suite Interiors',
    location: 'Dhanbad, Jharkhand',
    year: '2023',
    image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=800&q=80',
  },
  {
    id: '04',
    category: 'Residential',
    title: 'Skyline Apartments',
    location: 'Bokaro, Jharkhand',
    year: '2023',
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&q=80',
  },
  {
    id: '05',
    category: 'Infrastructure',
    title: 'NH-33 Road Expansion',
    location: 'Jamshedpur, Jharkhand',
    year: '2024',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80',
  },
  {
    id: '06',
    category: 'Commercial',
    title: 'Elegance Showroom',
    location: 'Patna, Bihar',
    year: '2023',
    image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&q=80',
  },
];

const GallerySection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [lightbox, setLightbox] = useState<GalleryItem | null>(null);

  const filtered =
    activeCategory === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeCategory);

  return (
    <section className="bg-[#141414] px-5 py-20 text-white sm:px-8 lg:px-10 lg:py-28">
      <div className="mx-auto max-w-7xl">

        {/* Header */}
        <div className="mb-12 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <SectionBadge>Our Work</SectionBadge>
            <h2 className="font-display text-5xl leading-[0.95] tracking-normal sm:text-6xl">
              Project Gallery
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-7 text-white/50 lg:text-right">
            A curated showcase of completed projects — from luxury residences to large-scale civil works.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="mb-10 flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`rounded-md border px-5 py-2 text-xs font-bold uppercase tracking-[0.18em] transition hover:-translate-y-0.5 ${
                activeCategory === cat
                  ? 'border-[#d89b36] bg-[#d89b36]/12 text-[#f0b75d]'
                  : 'border-white/12 text-white/50 hover:border-white/30 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 gap-px overflow-hidden rounded-lg border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item) => (
            <GalleryCard key={item.id} item={item} onClick={() => setLightbox(item)} />
          ))}
        </div>

        {/* Count */}
        <p className="mt-6 text-xs text-white/30 tracking-widest uppercase">
          Showing {filtered.length} of {GALLERY_ITEMS.length} projects
        </p>
      </div>

      {/* Lightbox */}
      {lightbox && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 px-4 backdrop-blur-sm"
          onClick={() => setLightbox(null)}
        >
          <div
            className="relative w-full max-w-3xl overflow-hidden rounded-xl border border-white/10 bg-[#1a1a1a]"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={lightbox.image}
              alt={lightbox.title}
              className="h-72 w-full object-cover sm:h-96"
            />
            <div className="p-6">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#f0b75d]">
                {lightbox.category}
              </span>
              <h3 className="font-display mt-2 text-3xl text-white">{lightbox.title}</h3>
              <div className="mt-3 flex items-center gap-4 text-sm text-white/40">
                <span className="flex items-center gap-1.5">
                  <PinIcon />
                  {lightbox.location}
                </span>
                <span>·</span>
                <span>{lightbox.year}</span>
              </div>
            </div>
            <button
              onClick={() => setLightbox(null)}
              className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full border border-white/20 bg-black/50 text-white/70 transition hover:border-white/50 hover:text-white"
              aria-label="Close"
            >
              <CloseIcon />
            </button>
          </div>
        </div>
      )}
    </section>
  );
};

/* ── Card ── */
const GalleryCard: React.FC<{ item: GalleryItem; onClick: () => void }> = ({ item, onClick }) => (
  <div
    className="group relative cursor-pointer overflow-hidden bg-[#202020] transition hover:bg-[#292929]"
    onClick={onClick}
  >
    {/* Gold bottom bar */}
    <div className="absolute inset-x-0 bottom-0 z-10 h-1 origin-left scale-x-0 bg-[#d89b36] transition-transform duration-300 group-hover:scale-x-100" />

    {/* Image */}
    <div className="relative h-56 overflow-hidden">
      <img
        src={item.image}
        alt={item.title}
        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
      />
      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#141414]/90 via-transparent to-transparent opacity-0 transition duration-300 group-hover:opacity-100" />
      {/* Zoom icon */}
      <div className="absolute inset-0 flex items-center justify-center opacity-0 transition group-hover:opacity-100">
        <div className="grid h-12 w-12 place-items-center rounded-full border border-[#d89b36]/60 bg-[#d89b36]/20 text-[#f0b75d]">
          <ZoomIcon />
        </div>
      </div>
    </div>

    {/* Info */}
    <div className="p-6">
      <div className="mb-2 flex items-center justify-between">
        <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#f0b75d]">
          {item.category}
        </span>
        <span className="font-display text-3xl leading-none text-white/8 transition group-hover:text-[#d89b36]/20">
          {item.id}
        </span>
      </div>
      <h3 className="font-display text-2xl leading-tight text-white">{item.title}</h3>
      <p className="mt-2 flex items-center gap-1.5 text-xs text-white/40">
        <PinIcon />
        {item.location} · {item.year}
      </p>
    </div>
  </div>
);

/* ── Shared ── */
const SectionBadge: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="mb-4 flex items-center gap-3">
    <span className="h-0.5 w-8 bg-[#d89b36]" />
    <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#f0b75d]">{children}</span>
  </div>
);

const ZoomIcon = () => (
  <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
    <circle cx="11" cy="11" r="8" />
    <path d="m21 21-4.35-4.35M11 8v6M8 11h6" />
  </svg>
);

const PinIcon = () => (
  <svg width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
    <path d="M12 21s-8-7.3-8-12a8 8 0 1 1 16 0c0 4.7-8 12-8 12Z" />
    <circle cx="12" cy="9" r="2.5" />
  </svg>
);

const CloseIcon = () => (
  <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
    <path d="M18 6 6 18M6 6l12 12" />
  </svg>
);

export default GallerySection;