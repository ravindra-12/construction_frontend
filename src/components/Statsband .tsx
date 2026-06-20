import React from 'react';

type Stat = {
  num: string;
  label: string;
};

const STATS: Stat[] = [
  { num: '250+', label: 'Projects Completed' },
  { num: '18', label: 'Ongoing Projects' },
  { num: '120+', label: 'Skilled Labourers' },
  { num: '98%', label: 'Client Satisfaction' },
];

const StatsBand: React.FC = () => {
  return (
    <section className="bg-[#d89b36] px-5 py-10 sm:px-8 lg:px-10">
      <div className="mx-auto grid max-w-7xl grid-cols-2 overflow-hidden rounded-lg border border-[#171717]/12 bg-[#d89b36] lg:grid-cols-4">
        {STATS.map((stat, index) => (
          <div
            key={stat.label}
            className={`px-5 py-9 text-center ${
              index % 2 === 0 ? 'border-r border-[#171717]/12 lg:border-r' : ''
            } ${index < 2 ? 'border-b border-[#171717]/12 lg:border-b-0' : ''} ${
              index < STATS.length - 1 ? 'lg:border-r lg:border-[#171717]/12' : ''
            }`}
          >
            <div className="font-display text-6xl leading-none tracking-normal text-[#171717] sm:text-7xl">{stat.num}</div>
            <div className="mt-3 text-xs font-bold uppercase tracking-[0.18em] text-[#171717]/68">{stat.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default StatsBand;
