import { HeartPulse } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="border-t border-white/10 bg-surface/70 px-6 py-8 text-center text-slate-400 backdrop-blur-xl lg:px-10 xl:px-12">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-3 sm:flex-row sm:justify-between">
        <p>Designed & Developed by <span className="text-white">Anshuman Shukla</span></p>
        <div className="inline-flex items-center gap-2 text-accent">
          <HeartPulse className="h-5 w-5 animate-pulse" />
          <span>Crafted with clarity</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
