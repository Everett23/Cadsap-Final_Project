import React from 'react';

const Skills = () => {
  const languageSkills = [
    { name: 'HTML', percent: 45 },
    { name: 'CSS', percent: 30 },
    { name: 'Java', percent: 15 },
  ];

  return (
    <section className="my-12 rounded-[2rem] border border-white/10 bg-slate-900/80 p-8 shadow-[0_20px_60px_rgba(15,23,42,0.45)]">
      <h2 className="text-3xl font-semibold text-rose-400">Skills & Expertise</h2>
      <div className="mt-8 space-y-8">
        <div className="rounded-3xl bg-slate-950/90 p-6 ring-1 ring-white/10">
          <h3 className="text-xl font-semibold text-white">Programming Languages</h3>
          <div className="mt-6 space-y-6">
            {languageSkills.map((skill) => (
              <div key={skill.name}>
                <div className="flex justify-between text-sm text-slate-300 mb-2">
                  <span>{skill.name}</span>
                  <span>{skill.percent}%</span>
                </div>
                <div className="h-4 overflow-hidden rounded-full bg-white/10">
                  <div className="h-full rounded-full bg-rose-500 shadow-neon transition-all duration-500" style={{ width: `${skill.percent}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-3xl bg-slate-950/90 p-6 ring-1 ring-white/10">
          <h3 className="text-xl font-semibold text-white">Tools & Technologies</h3>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {[
              { name: 'Github', percent: 17 },
              { name: 'Web Design', percent: 20 },
              { name: 'React', percent: 70 },
              { name: 'Tailwind', percent: 65 },
            ].map((tool) => (
              <div key={tool.name}>
                <div className="flex justify-between text-sm text-slate-300 mb-2">
                  <span>{tool.name}</span>
                  <span>{tool.percent}%</span>
                </div>
                <div className="h-4 overflow-hidden rounded-full bg-white/10">
                  <div className="h-full rounded-full bg-rose-500 shadow-neon transition-all duration-500" style={{ width: `${tool.percent}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
