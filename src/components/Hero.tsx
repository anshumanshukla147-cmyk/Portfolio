import { motion } from 'framer-motion';
import { ArrowRight, Download } from 'lucide-react';
import { useMemo } from 'react';
import { socialLinks } from '../utils/siteData';
const Hero = () => {
  const titles = 'UI Builder • Web App Designer • Frontend Developer • Data Analytics Enthusiast • AI Powered Solution Creator';

  const socialButtons = useMemo(
    () =>
      socialLinks.map((item) => {
        const Icon = item.icon;
        return (
          <a
            key={item.label}
            href={item.url}
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white transition-transform will-change-transform hover:-translate-y-1 hover:scale-105 hover:border-accent hover:text-accent"
            aria-label={item.label}
          >
            <Icon className="h-5 w-5" />
          </a>
        );
      }),
    []
  );

  return (
    <section id="home" className="relative grid min-h-screen items-center overflow-hidden py-20">
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(12,8,12,0.7),transparent),radial-gradient(circle_at_top_left,rgba(200,40,40,0.1),transparent_18%),radial-gradient(circle_at_bottom_right,rgba(120,18,18,0.12),transparent_18%)]" />

      <div className="relative z-10 grid gap-12 lg:grid-cols-[1fr_0.8fr] lg:items-center px-6 lg:px-0">
        <motion.div
          initial={{ opacity: 0, x: -18 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="space-y-6 max-w-2xl"
        >
          <div className="inline-flex items-center gap-3 rounded-full border border-accent/15 bg-white/3 px-4 py-2 text-sm text-accent backdrop-blur-sm">
            <span className="h-2.5 w-2.5 rounded-full bg-accent shadow-glow" />
            <span>Premium product & engineering</span>
          </div>

          <div className="text-sm uppercase tracking-[0.3em] text-slate-400">Hi, I’m</div>
          <h1 className="text-4xl font-extrabold leading-tight text-white sm:text-5xl lg:text-6xl">Anshuman Shukla</h1>

          <div className="flex items-center gap-4">
            <div className="text-lg font-medium text-accent will-change-transform">{titles}</div>
          </div>

          <p className="max-w-2xl text-lg leading-8 text-slate-300">
            I build modern, scalable, and intelligent digital experiences with clean UI systems, smooth user interactions, and performance-focused engineering.
          </p>

          <div className="flex flex-wrap gap-3">
            <a
              href="/resume.pdf"
              download="Anshuman-Shukla-Resume.pdf"
              className="inline-flex items-center gap-3 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-slate-950 transition-transform will-change-transform hover:-translate-y-1 hover:scale-105"
            >
              <Download className="h-4 w-4" /> Download Resume
            </a>
            <a
              href="#projects"
              className="inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/5 px-6 py-3 text-sm text-white transition-transform duration-200 hover:-translate-y-0.5 hover:border-accent hover:text-accent"
            >
              View Projects
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>

          <div className="flex items-center gap-3 mt-4">{socialButtons}</div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: 'easeOut', delay: 0.08 }}
          className="relative mx-auto flex w-full max-w-xs justify-center"
        >
          <div className="absolute -inset-3 rounded-full bg-gradient-to-br from-red-700/30 to-red-950/10 blur-xl" />

          <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-slate-950/85 p-6 shadow-glass">
            <div className="space-y-4 text-center">
              <div className="mx-auto h-24 w-24 rounded-full border border-red-600/20 bg-red-950/80 shadow-[0_18px_35px_rgba(139,12,12,0.2)]" />
              <div className="space-y-2">
                <p className="text-sm uppercase tracking-[0.35em] text-slate-500">Modern product focus</p>
                <p className="text-lg font-semibold text-white">Designing premium, fast, recruiter-ready experiences.</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      <div className="pointer-events-none absolute inset-0 -z-20 opacity-25">
        <div className="absolute left-8 top-16 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-br from-red-700/15 to-transparent blur-3xl" />
        <div className="absolute right-12 bottom-20 h-72 w-72 rounded-full bg-gradient-to-tr from-red-900/10 to-transparent blur-2xl" />
      </div>
    </section>
  );
};

export default Hero;
