import { motion } from 'framer-motion';
import Tilt from 'react-parallax-tilt';
import { projectCards } from '../utils/siteData';
import { useState } from 'react';

type LazyImageProps = { src: string; alt?: string };
const LazyImage = ({ src, alt }: LazyImageProps) => {
  const [loaded, setLoaded] = useState(false);
  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onLoad={() => setLoaded(true)}
      className={`h-64 w-full object-cover transition-transform duration-700 ${loaded ? 'lazy-img loaded' : 'lazy-img'}`}
    />
  );
};

const Projects = () => {
  return (
    <section id="projects" className="space-y-10">
      <div className="space-y-4">
        <p className="text-sm uppercase tracking-[0.4em] text-accent">Projects</p>
        <h2 className="text-3xl font-semibold text-white sm:text-4xl">Premium showcases with polished interaction.</h2>
        <p className="max-w-3xl text-lg leading-8 text-slate-300">
          Each project demonstrates product-grade interfaces, thoughtful motion, and solid engineering patterns.
        </p>
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        {projectCards.map((project, index) => (
          <Tilt
            key={project.title}
            glareEnable={false}
            tiltMaxAngleX={6}
            tiltMaxAngleY={6}
            transitionSpeed={380}
            className="group relative overflow-hidden rounded-[2rem] transition-transform tilt-card"
          >
            <motion.article
              initial={{ opacity: 0, y: 16, scale: 0.99 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.55, delay: index * 0.06 }}
              className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-slate-950/85 p-6 shadow-glass backdrop-blur-sm hover:shadow-[0_20px_40px_rgba(0,0,0,0.35)]"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-red-700/8 to-red-950/6 opacity-0 transition duration-300 group-hover:opacity-100" />
              <div className="relative z-10 space-y-6">
              <div className="flex items-center justify-between gap-4">
                <span className="rounded-3xl bg-accent/10 px-4 py-2 text-sm font-medium text-accent">Featured</span>
                <span className="text-sm uppercase tracking-[0.3em] text-slate-400">{project.tags[0]}</span>
              </div>
              <div className="overflow-hidden rounded-[1.75rem] border border-white/10 bg-slate-950/70">
                <LazyImage src={project.image} alt={project.title} />
              </div>
              <div className="space-y-3">
                <h3 className="text-2xl font-semibold text-white">{project.title}</h3>
                <p className="text-slate-300">{project.description}</p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs uppercase tracking-[0.25em] text-slate-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              <div className="flex flex-wrap gap-3">
                <a
                  href={project.live}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center rounded-full border border-white/10 bg-accent/10 px-5 py-3 text-sm font-medium text-accent transition-transform will-change-transform hover:-translate-y-1 hover:bg-accent/20"
                >
                  Live Demo
                </a>
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm font-medium text-slate-100 transition-transform will-change-transform hover:-translate-y-1 hover:border-accent hover:text-accent"
                >
                  GitHub
                </a>
              </div>
            </div>
          </motion.article>
          </Tilt>
        ))}
      </div>
    </section>
  );
};

export default Projects;
