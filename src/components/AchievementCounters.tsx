import { motion } from 'framer-motion';
import { achievementCounters } from '../utils/siteData';

const AchievementCounters = () => {
  return (
    <section className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        className="space-y-4"
      >
        <p className="text-sm uppercase tracking-[0.4em] text-accent">Achievements</p>
        <h2 className="text-3xl font-semibold text-white sm:text-4xl">Numbers that show real progress.</h2>
      </motion.div>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {achievementCounters.map((item, index) => (
          <motion.div
            key={item.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ delay: index * 0.08 }}
            className="glass-card rounded-[2rem] border-white/10 p-8 text-center"
          >
            <p className="text-5xl font-semibold text-white">{item.value}</p>
            <p className="mt-3 text-slate-300 uppercase tracking-[0.3em]">{item.label}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default AchievementCounters;
