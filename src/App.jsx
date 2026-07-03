import React, { useState, useEffect } from 'react';
import { FiSun, FiMoon } from 'react-icons/fi';
import Hero from './components/Hero';
import Timeline from './components/Timeline';
import Projects from './components/Projects';
import ProjectComponent from './components/Projects';
import Contact from './components/Contact';

function App() {
  const [darkMode, setDarkMode] = useState(true); // Default to Dark Premium mode

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  return (
    <div className="min-h-screen font-sans selection:bg-indigo-500 selection:text-white relative overflow-x-hidden">
      {/* Background blur spots */}
      <div className="absolute top-[20%] left-[-10%] w-[500px] h-[500px] bg-indigo-400/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute top-[60%] right-[-10%] w-[500px] h-[500px] bg-purple-400/10 rounded-full blur-3xl pointer-events-none"></div>

      {/* Navbar */}
      <nav className="fixed w-full z-50 top-0 p-4">
        <div className="max-w-6xl mx-auto glass-panel px-6 py-3 flex justify-between items-center">
          <h1 className="text-xl font-bold tracking-tight">VT.</h1>
          <div className="flex items-center gap-6">
            <a href="#experience" className="text-sm font-medium hover:text-indigo-600 transition-colors hidden sm:block">Experience</a>
            <a href="#projects" className="text-sm font-medium hover:text-indigo-600 transition-colors hidden sm:block">Projects</a>
            <a href="#contact" className="text-sm font-medium hover:text-indigo-600 transition-colors hidden sm:block">Contact</a>
            <button 
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 rounded-full hover:bg-white/20 dark:hover:bg-slate-700/50 transition-all cursor-pointer"
            >
              {darkMode ? <FiSun size={20} /> : <FiMoon size={20} />}
            </button>
          </div>
        </div>
      </nav>

      <main className="max-w-6xl mx-auto px-4 pt-32 pb-12 relative z-10">
        <Hero />
        <Timeline />
        <Projects />
        <Contact />
      </main>
    </div>
  );
}

export default App;