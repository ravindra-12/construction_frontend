import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useAnimation, useInView } from 'framer-motion';
import heroImage from '../assets/construction-hero.png';

type AboutPoint = {
  title: string;
  desc: string;
  icon: React.ReactNode;
};

const ABOUT_POINTS: AboutPoint[] = [
  {
    title: 'End-to-End Management',
    desc: 'Planning, material scheduling, vendor coordination, execution, and final handover handled under one roof.',
    icon: <PackageIcon />,
  },
  {
    title: 'Skilled Site Teams',
    desc: 'Engineers, supervisors, masons, electricians, plumbers, and finishing crews aligned to a clear site plan.',
    icon: <TeamIcon />,
  },
  {
    title: 'Safety-Led Execution',
    desc: 'Daily safety checks, quality inspections, and transparent progress updates across every active site.',
    icon: <ShieldIcon />,
  },
];

// Animation variants
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { y: 30, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { type: 'spring', stiffness: 100, damping: 12 },
  },
};

const imageVariants = {
  hidden: { opacity: 0, scale: 0.96 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.6, ease: 'easeOut' },
  },
};

const statCardVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { delay: 0.4, duration: 0.5, type: 'spring' },
  },
  hover: {
    scale: 1.02,
    transition: { duration: 0.2 },
  },
};

const AboutSection: React.FC = () => {
  const controls = useAnimation();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  useEffect(() => {
    if (isInView) {
      controls.start('visible');
    }
  }, [controls, isInView]);

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#f8f6f2] via-[#f4f1ea] to-[#ede8df] px-5 py-20 sm:px-8 lg:px-10 lg:py-28">
      {/* Subtle background pattern */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute -left-20 -top-20 h-80 w-80 rounded-full bg-[#d89b36]/10 blur-3xl" />
        <div className="absolute -bottom-32 right-0 h-96 w-96 rounded-full bg-[#171717]/5 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl">
        <motion.div
          ref={ref}
          initial="hidden"
          animate={controls}
          variants={containerVariants}
          className="grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16"
        >
          {/* Left Column - Image with floating stat card */}
          <motion.div
            variants={imageVariants}
            className="relative"
          >
            <div className="relative min-h-[460px] overflow-hidden rounded-2xl bg-[#1a1a1a] shadow-2xl lg:min-h-[520px]">
              <img
                src={heroImage}
                alt="Construction team reviewing project plans on site"
                className="h-full w-full object-cover transition duration-700 hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

              {/* Animated stat card */}
              <motion.div
                variants={statCardVariants}
                whileHover="hover"
                className="absolute bottom-6 left-6 right-6 rounded-xl border border-white/20 bg-black/70 p-5 backdrop-blur-md lg:bottom-8 lg:left-8 lg:right-8"
              >
                <div className="flex items-center gap-4">
                  <div className="text-5xl font-bold text-[#f0b75d] md:text-6xl">12+</div>
                  <div className="h-12 w-px bg-white/30" />
                  <div>
                    <div className="text-sm font-semibold uppercase tracking-wider text-white/80">
                      Years of Excellence
                    </div>
                    <div className="text-xs text-white/60">250+ Projects Completed</div>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Right Column - Content */}
          <div>
            <motion.div variants={itemVariants}>
              <SectionBadge>About Us</SectionBadge>
            </motion.div>

            <motion.h2
              variants={itemVariants}
              className="font-display text-4xl font-bold leading-[1.1] tracking-tight text-[#171717] sm:text-5xl lg:text-6xl"
            >
              We Build More Than{' '}
              <span className="relative inline-block">
                Structures
                <span className="absolute -bottom-2 left-0 h-1 w-full rounded-full bg-[#d89b36] lg:-bottom-3" />
              </span>
            </motion.h2>

            <motion.p
              variants={itemVariants}
              className="mt-6 max-w-lg text-base leading-relaxed text-[#5a564f] lg:text-lg"
            >
              BuildMaster delivers residential, commercial, and civil projects with disciplined planning,
              skilled execution, and honest reporting. Your budget, timeline, drawings, labour, materials,
              and finishing details stay visible from day one.
            </motion.p>

            {/* Feature Cards */}
            <motion.div
              variants={containerVariants}
              className="mt-10 space-y-4"
            >
              {ABOUT_POINTS.map((point, idx) => (
                <motion.div
                  key={point.title}
                  variants={itemVariants}
                  whileHover={{ x: 6, transition: { duration: 0.2 } }}
                  className="group flex gap-5 rounded-xl border border-[#e2dbd0] bg-white/80 p-5 shadow-sm transition-all duration-300 hover:border-[#d89b36]/40 hover:bg-white hover:shadow-md"
                >
                  <div className="grid h-12 w-12 shrink-0 place-items-center rounded-lg bg-[#d89b36] text-[#171717] shadow-md transition-all duration-300 group-hover:rotate-3 group-hover:scale-105 group-hover:bg-[#c5892a]">
                    {point.icon}
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-[#171717]">{point.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-[#5a564f]">{point.desc}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>

            {/* CTA Button */}
            <motion.div
              variants={itemVariants}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="mt-10"
            >
              <Link
                to="/about"
                className="group inline-flex items-center gap-3 rounded-full bg-[#171717] px-8 py-4 text-sm font-bold uppercase tracking-wide text-white shadow-lg transition-all duration-300 hover:bg-[#2a2a2a] hover:shadow-xl"
              >
                Know More About Us
                <ArrowRightIcon className="transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;

// Sub-components with consistent styling
const SectionBadge: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="mb-4 flex items-center gap-3">
    <span className="h-0.5 w-10 rounded-full bg-[#d89b36]" />
    <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#b77922]">
      {children}
    </span>
  </div>
);

const ArrowRightIcon: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    width="16"
    height="16"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.2"
    viewBox="0 0 24 24"
    aria-hidden="true"
    className={className}
  >
    <path d="M5 12h14M13 5l7 7-7 7" />
  </svg>
);

// Enhanced Icons with subtle styling
function PackageIcon() {
  return (
    <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24" aria-hidden="true">
      <path d="m21 8-9-5-9 5 9 5 9-5Z" />
      <path d="M3 8v8l9 5 9-5V8" />
      <path d="M12 13v8" />
    </svg>
  );
}

function TeamIcon() {
  return (
    <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  );
}

function ShieldIcon() {
  return (
    <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" />
    </svg>
  );
}