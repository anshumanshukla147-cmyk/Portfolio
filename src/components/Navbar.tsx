import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X, Download } from 'lucide-react';
import { useState } from 'react';
import useScrollSpy from '../hooks/useScrollSpy';
import { navLinks } from '../utils/siteData';
import ThemeToggle from './ThemeToggle';

interface NavbarProps {
  onToggleTheme: () => void;
  currentTheme: string;
}

const Navbar = ({ onToggleTheme, currentTheme }: NavbarProps) => {
  const [open, setOpen] = useState(false);
  const activeSection = useScrollSpy();

  return (
    <header className="sticky top-0 z-30 border-b border-white/10 bg-surface/70 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-4 lg:px-10 xl:px-12">
        <a href="#home" className="text-sm uppercase tracking-[0.35em] text-slate-300">
          ANS
        </a>
        <nav className="hidden items-center gap-6 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className={`relative text-sm transition ${
                activeSection === link.id ? 'text-accent' : 'text-slate-300 hover:text-white'
              }`}
            >
              {link.label}
              <span
                aria-hidden="true"
                className={`absolute inset-x-0 -bottom-1 h-0.5 rounded-full bg-accent transition-opacity ${
                  activeSection === link.id ? 'opacity-100' : 'opacity-0'
                }`}
              />
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <ThemeToggle currentTheme={currentTheme} onToggle={onToggleTheme} />
          <a
            href="/resume.pdf"
            download="Anshuman-Shukla-Resume.pdf"
            className="hidden items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-100 transition hover:border-accent hover:text-accent md:inline-flex"
          >
            <Download className="h-4 w-4" /> Resume
          </a>
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white transition hover:border-accent hover:text-accent md:hidden"
            aria-label="Toggle menu"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>
      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            className="border-t border-white/10 bg-surface/95 px-6 py-4 md:hidden"
          >
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={() => setOpen(false)}
                  className={`text-base transition ${
                    activeSection === link.id ? 'text-accent' : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {link.label}
                </a>
              ))}
              <a
                href="/resume.pdf"
                download="Anshuman-Shukla-Resume.pdf"
                className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-100 transition hover:border-accent hover:text-accent"
              >
                <Download className="h-4 w-4" /> Resume
              </a>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
