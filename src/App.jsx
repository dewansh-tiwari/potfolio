import { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Education from './components/Education';
import CodingJourney from './components/CodingJourney';
import Achievements from './components/Achievements';
import ResumeSection from './components/ResumeSection';
import Contact from './components/Contact';
import Footer from './components/Footer';
import DropCursor from './components/DropCursor';
import IntroSplash from './components/IntroSplash';

export default function App() {
  const [theme, setTheme] = useState(() => {
    if (typeof document !== 'undefined') {
      return document.documentElement.classList.contains('dark') ? 'dark' : 'light';
    }
    return 'dark';
  });
  const [introDone, setIntroDone] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('portfolio-theme', theme);
    } catch {
      // Ignore storage errors
    }
  }, [theme]);

  const toggleTheme = () => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 transition-colors duration-200 dark:bg-[#0B0E17] dark:text-[#F1F5F9]">
      <IntroSplash onComplete={() => setIntroDone(true)} />
      <Navbar theme={theme} toggleTheme={toggleTheme} />
      <main>
        <Hero startIntro={introDone} />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Education />
        <CodingJourney />
        <Achievements />
        <ResumeSection />
        <Contact />
      </main>
      <Footer />
      <DropCursor />
    </div>
  );
}
