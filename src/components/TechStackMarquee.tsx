import { motion } from 'framer-motion';
import { techMarquee } from '../utils/siteData';

const TechStackMarquee = () => {
  return (
    <section className="overflow-hidden rounded-[3rem] border border-white/10 bg-white/5 p-4 shadow-glass backdrop-blur-xl">
      <div className="relative overflow-hidden">
        <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-surface to-transparent" />
        <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-surface to-transparent" />
        <div className="whitespace-nowrap text-sm uppercase tracking-[0.35em] text-slate-400">
          <div className="inline-flex items-center gap-4 flex-wrap">
            {techMarquee.map((item) => (
              <span key={item} className="inline-flex items-center rounded-full border border-white/10 bg-white/5 px-4 py-2 text-white">
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TechStackMarquee;
