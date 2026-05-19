import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useMemo, useState } from 'react';
import HomePage from './pages/HomePage';
import LoadingScreen from './components/LoadingScreen';
import ScrollTop from './components/ScrollTop';
// GlowingCursor removed to reduce heavy animations
import useTheme from './hooks/useTheme';

function App() {
  const [isReady, setIsReady] = useState(false);
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const timeout = window.setTimeout(() => setIsReady(true), 1100);
    return () => window.clearTimeout(timeout);
  }, []);

  const pageTransition = useMemo(
    () => ({
      hidden: { opacity: 0, y: 30 },
      visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: 'easeOut' } }
    }),
    []
  );

  return (
    <div className={`${theme} min-h-screen bg-surface text-white`}>
      <AnimatePresence mode="wait">
        {!isReady ? (
          <LoadingScreen key="loading" />
        ) : (
          <motion.div
            key="app"
            initial="hidden"
            animate="visible"
            exit="hidden"
            variants={pageTransition}
            className="relative overflow-hidden"
          >
            <HomePage onToggleTheme={toggleTheme} currentTheme={theme} />
            <ScrollTop />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
