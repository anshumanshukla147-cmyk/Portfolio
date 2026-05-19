import { motion } from 'framer-motion';

const LoadingScreen = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-surface"
    >
      <div className="flex flex-col items-center gap-6">
        <div className="relative flex h-24 w-24 items-center justify-center rounded-full bg-white/5 shadow-glow ring-2 ring-accent/30">
          <div className="absolute inset-0 rounded-full border border-accent/20" />
          <div className="h-14 w-14 rounded-full bg-gradient-to-br from-accent to-accent2 opacity-80 shadow-[0_0_40px_rgba(0,245,255,0.25)] animate-pulse" />
        </div>
        <div className="text-center text-sm uppercase tracking-[0.4em] text-slate-400">
          Loading portfolio...
        </div>
      </div>
    </motion.div>
  );
};

export default LoadingScreen;
