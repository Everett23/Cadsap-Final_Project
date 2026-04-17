import React from 'react';

const AboutMe = () => {
  return (
    <section className="group relative my-12 overflow-hidden rounded-[2rem] border border-white/10 bg-slate-900/80 p-8 shadow-[0_25px_80px_rgba(15,23,42,0.45)] transition duration-500 hover:-translate-y-1 hover:shadow-[0_30px_120px_rgba(236,72,153,0.25)]">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(236,72,153,0.16),transparent_30%)] opacity-0 transition duration-500 group-hover:opacity-100" />
      <div className="relative">
        <h2 className="text-3xl font-semibold text-rose-400">About Me</h2>
        <p className="mt-4 max-w-3xl text-lg leading-8 text-slate-200">
          I am a passionate web developer focused on building efficient, accessible, and user-friendly applications using modern tools.
        </p>
        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          <span className="rounded-2xl bg-white/5 px-4 py-3 text-sm text-slate-100 ring-1 ring-white/10">React</span>
          <span className="rounded-2xl bg-white/5 px-4 py-3 text-sm text-slate-100 ring-1 ring-white/10">Tailwind CSS</span>
          <span className="rounded-2xl bg-white/5 px-4 py-3 text-sm text-slate-100 ring-1 ring-white/10">JavaScript</span>
          <span className="rounded-2xl bg-white/5 px-4 py-3 text-sm text-slate-100 ring-1 ring-white/10">Responsive Design</span>
        </div>
      </div>
    </section>
  );
};

export default AboutMe;
