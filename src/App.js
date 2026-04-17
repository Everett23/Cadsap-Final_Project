import React from 'react';
import './index.css';
import AboutMe from './components/AboutMe';
import Education from './components/Education';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Contact from './components/Contact';

function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans">
      <header className="relative overflow-hidden bg-gradient-to-r from-rose-600 via-fuchsia-700 to-indigo-700 px-6 py-14 text-center shadow-2xl shadow-rose-500/25">
        <div className="mx-auto max-w-5xl">
          <span className="inline-flex rounded-full bg-white/10 px-4 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-rose-100">
            Portfolio Showcase
          </span>
          <h1 className="mt-8 text-5xl font-extrabold tracking-tight text-white sm:text-6xl">
            Everett Cadsap
          </h1>
          <p className="mx-auto mt-4 max-w-3xl text-lg leading-8 text-rose-100/90">
            UI/UX Designer & Web Developer building sleek responsive web experiences with React and Tailwind CSS.
          </p>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-10">
        <AboutMe />
        <Education />
        <Experience />
        <Skills />
        <Contact />
      </main>

      <footer className="border-t border-white/10 px-6 py-6 text-center text-sm text-slate-400">
        Built with React + Tailwind CSS
      </footer>
    </div>
  );
}

export default App;
