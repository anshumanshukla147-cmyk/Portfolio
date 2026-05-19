import { motion } from 'framer-motion';

const aboutCards = [
  {
    title: 'AI Enthusiast',
    description: 'Driven by intelligent systems, data insights, and building models that solve real problems.'
  },
  {
    title: 'Web Developer',
    description: 'Crafting responsive user interfaces and fast experiences with modern front-end tools.'
  },
  {
    title: 'Problem Solver',
    description: 'I enjoy turning complex challenges into simple, clean digital solutions.'
  }
];

const stats = [
  { label: 'Projects Completed', value: '12+' },
  { label: 'Technologies Learned', value: '18+' },
  { label: 'Hackathons Participated', value: '4+' }
];

const About = () => {
  return (
    <section id="about" className="relative overflow-hidden rounded-[3rem] border border-white/10 bg-white/5 p-8 shadow-glass backdrop-blur-xl md:p-12">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom,rgba(255,255,255,0.04),transparent_25%)]" />
      <div className="relative z-10 space-y-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl"
        >
          <p className="text-sm uppercase tracking-[0.4em] text-accent">About me</p>
          <h2 className="mt-4 text-3xl font-semibold text-white sm:text-4xl">Passion for AI, development, and polished experiences.</h2>
          <p className="mt-5 text-lg leading-8 text-slate-300">
            I am a Computer Science student building premium web interfaces and intelligent applications.
            I focus on clean component-based architecture, modern UI motion, and scalable learning systems.
          </p>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-3">
          {aboutCards.map((item, index) => (
            <motion.article
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: index * 0.08 }}
              className="glass-card p-6 text-white transition hover:-translate-y-1 hover:border-accent/30 hover:bg-white/10"
            >
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-accent/15 text-accent shadow-glow">
                <span className="text-xl">{index + 1}</span>
              </div>
              <h3 className="text-xl font-semibold">{item.title}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-300">{item.description}</p>
            </motion.article>
          ))}
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          {stats.map((item, idx) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: idx * 0.08 }}
              className="glass-card flex flex-col rounded-3xl px-6 py-8 text-center"
            >
              <span className="text-4xl font-semibold text-white">{item.value}</span>
              <span className="mt-2 text-sm uppercase tracking-[0.25em] text-slate-400">{item.label}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
