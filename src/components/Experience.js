import React from 'react';

const Experience = () => {
  return (
    <section className="my-12 rounded-[2rem] border border-white/10 bg-slate-900/80 p-8 shadow-[0_20px_60px_rgba(15,23,42,0.45)]">
      <h2 className="text-3xl font-semibold text-rose-400">Experience</h2>
      <div className="mt-6 space-y-6">
        <article className="rounded-3xl bg-slate-950/90 p-6 ring-1 ring-white/10">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h3 className="text-xl font-semibold text-white">Front-End Intern</h3>
              <p className="text-sm text-slate-400">Company Name | 2024</p>
            </div>
            <span className="rounded-full bg-rose-500/15 px-3 py-1 text-xs font-medium uppercase tracking-[0.2em] text-rose-200">
              React & Tailwind
            </span>
          </div>
          <p className="mt-4 text-slate-300">
            Built responsive interfaces and improved user interaction using React, Tailwind CSS, and accessible design patterns.
          </p>
        </article>
      </div>
    </section>
  );
};

export default Experience;
