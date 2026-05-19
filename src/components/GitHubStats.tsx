import { motion } from 'framer-motion';
import { githubStats } from '../utils/siteData';
import { Github } from 'lucide-react';

const GitHubStats = () => {
  return (
    <section className="space-y-6 rounded-[3rem] border border-white/10 bg-white/5 p-8 shadow-glass backdrop-blur-xl">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        className="flex items-center gap-4"
      >
        <div className="inline-flex h-14 w-14 items-center justify-center rounded-3xl border border-white/10 bg-slate-950/70 text-accent shadow-glow">
          <Github className="h-6 w-6" />
        </div>
        <div>
          <p className="text-sm uppercase tracking-[0.4em] text-accent">GitHub Stats</p>
          <h2 className="text-3xl font-semibold text-white">Trusted code contributions, built for growth.</h2>
        </div>
      </motion.div>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {githubStats.map((item, index) => (
          <motion.div
            key={item.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ delay: index * 0.06 }}
            className="glass-card rounded-[2rem] border-white/10 p-6 text-center"
          >
            <p className="text-4xl font-semibold text-white">{item.value}</p>
            <p className="mt-2 text-sm uppercase tracking-[0.3em] text-slate-400">{item.label}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default GitHubStats;
