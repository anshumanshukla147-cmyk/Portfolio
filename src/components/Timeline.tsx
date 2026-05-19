import { motion } from 'framer-motion';
import { timelineItems } from '../utils/siteData';

const Timeline = () => {
  return (
    <section id="timeline" className="space-y-10">
      <div className="space-y-4">
        <p className="text-sm uppercase tracking-[0.4em] text-accent">Experience</p>
        <h2 className="text-3xl font-semibold text-white sm:text-4xl">Learning journey and milestones.</h2>
        <p className="max-w-3xl text-lg leading-8 text-slate-300">
          A vertical timeline highlighting academic achievements, skill growth, and real hackathon experience.
        </p>
      </div>
      <div className="relative border-l border-white/10 pl-6">
        {timelineItems.map((item, index) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, delay: index * 0.08 }}
            className="relative mb-12"
          >
            <div className="absolute left-[-14px] top-2 flex h-8 w-8 items-center justify-center rounded-full bg-accent text-slate-950 shadow-glow">
              {index + 1}
            </div>
            <div className="rounded-[2rem] border border-white/10 bg-white/5 p-6 shadow-glass backdrop-blur-xl">
              <span className="text-sm uppercase tracking-[0.3em] text-slate-400">{item.date}</span>
              <h3 className="mt-3 text-2xl font-semibold text-white">{item.title}</h3>
              <p className="mt-2 text-sm font-medium text-accent">{item.subtitle}</p>
              <p className="mt-4 text-slate-300">{item.details}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Timeline;
