import React from 'react';

const Education = () => {
  return (
    <section className="my-12 rounded-[2rem] border border-white/10 bg-slate-900/80 p-8 shadow-[0_20px_60px_rgba(15,23,42,0.45)]">
      <div className="flex flex-col gap-6">
        <h2 className="text-3xl font-semibold text-rose-400">Education</h2>
        <div className="grid gap-6 sm:grid-cols-2">
          <article className="rounded-3xl bg-slate-950/90 p-6 ring-1 ring-white/10">
            <h3 className="text-xl font-semibold text-white">Bachelor of Science in Computer Science</h3>
            <p className="mt-2 text-sm text-slate-300">University Name | 2020 - 2024</p>
          </article>
          <article className="rounded-3xl bg-slate-950/90 p-6 ring-1 ring-white/10">
            <h3 className="text-xl font-semibold text-white">Web Development Bootcamp</h3>
            <p className="mt-2 text-sm text-slate-300">Online Course | 2023</p>
          </article>
        </div>
      </div>
    </section>
  );
};

export default Education;
