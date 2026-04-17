import React from 'react';

const Contact = () => {
  return (
    <section className="my-12 rounded-[2rem] border border-white/10 bg-slate-900/80 p-8 shadow-[0_20px_60px_rgba(15,23,42,0.45)]">
      <h2 className="text-3xl font-semibold text-rose-400">Contact</h2>
      <div className="mt-6 grid gap-6 sm:grid-cols-2">
        <div className="rounded-3xl bg-slate-950/90 p-6 ring-1 ring-white/10">
          <h3 className="text-xl font-semibold text-white">Email</h3>
          <p className="mt-2 text-slate-300">youremail@example.com</p>
        </div>
        <div className="rounded-3xl bg-slate-950/90 p-6 ring-1 ring-white/10">
          <h3 className="text-xl font-semibold text-white">Message</h3>
          <p className="mt-2 text-slate-300">I'm available for freelance work, internships, and collaborative projects.</p>
        </div>
      </div>
    </section>
  );
};

export default Contact;
