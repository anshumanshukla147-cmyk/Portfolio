import { Moon, SunMedium } from 'lucide-react';

interface ThemeToggleProps {
  currentTheme: string;
  onToggle: () => void;
}

const ThemeToggle = ({ currentTheme, onToggle }: ThemeToggleProps) => {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label="Toggle theme"
      className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white transition hover:border-accent hover:text-accent focus:outline-none focus:ring-2 focus:ring-accent/25"
    >
      {currentTheme === 'dark' ? <SunMedium className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
    </button>
  );
};

export default ThemeToggle;
