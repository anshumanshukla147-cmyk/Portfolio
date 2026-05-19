import { motion } from 'framer-motion';
import { learningTopics } from '../utils/siteData';

const CurrentlyLearning = () => {
  return (
    <section className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        className="space-y-4"
      >
        <p className="text-sm uppercase tracking-[0.4em] text-accent">Currently Learning</p>
        <h2 className="text-3xl font-semibold text-white sm:text-4xl">Latest technologies on my radar.</h2>
      </motion.div>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {learningTopics.map((topic) => (
          <motion.div
            key={topic}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            className="glass-card rounded-[2rem] border-white/10 p-6"
          >
            <p className="font-semibold text-white">{topic}</p>
            <p className="mt-2 text-sm text-slate-400">Deepening knowledge and applying it in real projects.</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default CurrentlyLearning;
