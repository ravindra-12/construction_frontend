import React from 'react';

const SERVICES: string[] = [
  'Residential Construction',
  'Commercial Buildings',
  'Interior Fit-Out',
  'Renovation',
  'Road Infrastructure',
  'Industrial Projects',
  'Project Consultation',
  'Labour Management',
];

const MarqueeStrip: React.FC = () => {
  const items = [...SERVICES, ...SERVICES];

  return (
    <div className="overflow-hidden border-y border-[#ded7cc] bg-[#f4f1ea] py-4">
      <div className="inline-flex min-w-max gap-12 whitespace-nowrap animate-marquee">
        {items.map((item, index) => (
          <div key={`${item}-${index}`} className="inline-flex items-center gap-4">
            <span className="h-2 w-2 rounded-full bg-[#d89b36]" />
            <span className="font-display text-2xl tracking-normal text-[#171717] sm:text-3xl">{item}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MarqueeStrip;
