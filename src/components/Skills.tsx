import { motion } from 'framer-motion';
import { skillList } from '../utils/siteData';

const Skills = () => {
  return (
    <section id="skills" className="space-y-10">
      <div className="space-y-4">
        <p className="text-sm uppercase tracking-[0.4em] text-accent">Skills</p>
        <h2 className="text-3xl font-semibold text-white sm:text-4xl">Modern tools and strong fundamentals.</h2>
        <p className="max-w-3xl text-lg leading-8 text-slate-300">
          Every skill has a polish-focused mindset. These are the foundations I use to ship effective, maintainable applications.
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {skillList.map((skill, index) => (
          <motion.div
            key={skill.name}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55, delay: index * 0.05 }}
            className="glass-card space-y-4 rounded-3xl border-white/10 p-6"
          >
            <div className="flex items-center justify-between gap-4">
              <h3 className="text-lg font-semibold text-white">{skill.name}</h3>
              <span className="text-sm font-medium text-accent">{skill.level}%</span>
            </div>
            <div className="h-3 overflow-hidden rounded-full bg-white/10">
              <div
                className="h-full rounded-full bg-gradient-to-r from-accent to-accent2 transition-all duration-1000"
                style={{ width: `${skill.level}%` }}
              />
            </div>
            <p className="text-sm leading-6 text-slate-400">Strong fundamentals and practical usage across projects.</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
