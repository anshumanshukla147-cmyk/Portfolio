import resumeData from '../resume-data.js';

const ResumeSection = () => {
  return (
    <section id="resume" className="relative overflow-hidden rounded-2xl border border-white/10 bg-slate-950/80 p-6 md:p-10 shadow-glass backdrop-blur-sm">
      <div className="relative z-10 max-w-3xl mx-auto space-y-8">
        <header className="space-y-3 border-b border-white/10 pb-6">
          <h2 className="text-3xl font-extrabold text-white">{resumeData.name}</h2>
          <p className="text-base text-slate-300">{resumeData.role}</p>
        </header>

        <section className="space-y-4">
          <div className="flex items-center justify-between gap-4">
            <h3 className="text-sm font-semibold uppercase text-slate-400">About</h3>
            <span className="text-xs uppercase tracking-[0.35em] text-slate-500">Profile</span>
          </div>
          <p className="text-slate-300 leading-7">{resumeData.about}</p>
        </section>

        <section className="space-y-4">
          <h3 className="text-sm font-semibold uppercase text-slate-400">Skills</h3>
          <div className="mt-3 grid gap-2 sm:grid-cols-2">
            {resumeData.skills.map((s) => (
              <span key={s} className="rounded-full border border-white/10 bg-slate-900/50 px-3 py-2 text-sm text-slate-200">{s}</span>
            ))}
          </div>
        </section>

        <section className="space-y-4">
          <h3 className="text-sm font-semibold uppercase text-slate-400">Projects</h3>
          <div className="mt-3 space-y-3 text-slate-300">
            {resumeData.projects.map((p) => (
              <div key={p.title} className="rounded-2xl border border-white/10 bg-slate-900/30 p-4">
                <p className="font-medium text-white">{p.title}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-4">
          <h3 className="text-sm font-semibold uppercase text-slate-400">Experience</h3>
          <div className="rounded-2xl border border-white/10 bg-slate-900/30 p-4 text-slate-300">{resumeData.experience}</div>
        </section>

        <section className="space-y-4">
          <h3 className="text-sm font-semibold uppercase text-slate-400">Education</h3>
          <div className="rounded-2xl border border-white/10 bg-slate-900/30 p-4 text-slate-300">
            {resumeData.education.map((e) => (
              <div key={e.institution} className="space-y-1">
                <p className="font-medium text-white">{e.institution}</p>
                <p className="text-sm text-slate-400">{e.program} | {e.period}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-4">
          <h3 className="text-sm font-semibold uppercase text-slate-400">Achievements</h3>
          <ul className="mt-3 list-disc pl-5 text-slate-300 space-y-2">
            {resumeData.achievements.map((a) => (
              <li key={a}>{a}</li>
            ))}
          </ul>
        </section>

        <section className="space-y-4">
          <h3 className="text-sm font-semibold uppercase text-slate-400">Contact</h3>
          <div className="mt-3 rounded-2xl border border-white/10 bg-slate-900/30 p-4 text-slate-300 space-y-1">
            <p className="text-white">{resumeData.contact.email}</p>
            <p>{resumeData.contact.phone}</p>
            <p>LinkedIn: {resumeData.contact.linkedin}</p>
          </div>
        </section>

        <div className="pt-4">
          <a
            href="/resume.pdf"
            download="Anshuman-Shukla-Resume.pdf"
            className="inline-flex w-full max-w-xs items-center justify-center gap-2 rounded-md bg-red-600 px-4 py-2 text-sm font-semibold text-slate-900 transition-transform duration-200 hover:-translate-y-0.5 hover:bg-red-500"
          >
            Download PDF
          </a>
        </div>
      </div>
    </section>
  );
};

export default ResumeSection;
