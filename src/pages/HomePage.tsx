import About from '../components/About';
import AchievementCounters from '../components/AchievementCounters';
import AIDivider from '../components/AIDivider';
import Contact from '../components/Contact';
import Footer from '../components/Footer';
import GitHubStats from '../components/GitHubStats';
import CurrentlyLearning from '../components/CurrentlyLearning';
import Hero from '../components/Hero';
import Navbar from '../components/Navbar';
import Projects from '../components/Projects';
import ResumeSection from '../components/ResumeSection';
import Skills from '../components/Skills';
import TechStackMarquee from '../components/TechStackMarquee';
import Timeline from '../components/Timeline';
import WhatsAppFloat from '../components/WhatsAppFloat';
import ParticlesBackground from '../components/ParticlesBackground';

interface HomePageProps {
  onToggleTheme: () => void;
  currentTheme: string;
}

const HomePage = ({ onToggleTheme, currentTheme }: HomePageProps) => {
  return (
    <div className="relative min-h-screen overflow-hidden">
      <ParticlesBackground />
      <Navbar onToggleTheme={onToggleTheme} currentTheme={currentTheme} />
      <main className="mx-auto flex w-full max-w-7xl flex-col gap-24 px-6 py-6 lg:px-10 xl:px-12">
        <Hero />
        <ResumeSection />
        <TechStackMarquee />
        <AIDivider label="Data-driven intelligence for the modern web." />
        <About />
        <AchievementCounters />
        <Skills />
        <GitHubStats />
        <CurrentlyLearning />
        <Projects />
        <Timeline />
        <Contact />
      </main>
      <WhatsAppFloat />
      <Footer />
    </div>
  );
};

export default HomePage;
