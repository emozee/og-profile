import React, { useState, useEffect } from "react";
import { Hero } from "./hero";
import { Experience } from "./experience";
import { Skills } from "./skills";
import { Education } from "./education";

function App() {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const updateProgress = () => {
      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (scrollHeight) setScrollProgress((window.scrollY / scrollHeight) * 100);
    };
    window.addEventListener("scroll", updateProgress);
    return () => window.removeEventListener("scroll", updateProgress);
  }, []);

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  // Shared classes for the nav buttons
  const navBtnClass = `
    transition-all duration-200 ease-in-out
    hover:scale-125 hover:text-blue-500 hover:font-bold
    active:scale-95 active:duration-75
    px-2 py-1
  `;

  return (
    <main className={`min-h-screen w-full relative flex flex-col items-center transition-colors duration-500 ${isDarkMode ? 'bg-[#0f172a]' : 'bg-slate-50'}`}>
      
      {/* Background Glows (Dynamic based on theme) */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className={`absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full blur-[120px] transition-colors duration-500 ${isDarkMode ? 'bg-blue-900/20' : 'bg-blue-100/50'}`} />
        <div className={`absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full blur-[120px] transition-colors duration-500 ${isDarkMode ? 'bg-indigo-900/10' : 'bg-indigo-50/50'}`} />
      </div>

      {/* Floating Header: Contains Nav + Theme Switch */}
      <header className="fixed top-6 z-50 flex items-center gap-4">
        <nav className={`backdrop-blur-md border px-6 py-3 rounded-full shadow-lg flex gap-8 text-sm transition-colors ${isDarkMode ? 'bg-slate-900/80 border-slate-700 text-slate-300' : 'bg-white/80 border-slate-200 text-slate-600'}`}>
          <button onClick={() => scrollToSection('hero')} className={navBtnClass}>Home</button>
          <button onClick={() => scrollToSection('skills')} className={navBtnClass}>Skills</button>
          <button onClick={() => scrollToSection('experience')} className={navBtnClass}>Experience</button>
          <button onClick={() => scrollToSection('education')} className={navBtnClass}>Education</button>
        </nav>

        {/* Theme Toggle Button */}
        <button 
          onClick={() => setIsDarkMode(!isDarkMode)}
          className={`p-3 rounded-full shadow-lg border transition-all hover:rotate-12 active:scale-90 ${isDarkMode ? 'bg-slate-800 border-slate-700 text-yellow-400' : 'bg-white border-slate-200 text-blue-600'}`}
        >
          {isDarkMode ? '☀️' : '🌙'}
        </button>
      </header>
      
      <div className="relative z-10 max-w-5xl w-full mx-auto space-y-16 mt-28 p-6 md:p-12">
        <section id="hero"><Hero isDark={isDarkMode}/></section>
        <section id="skills"><Skills isDark={isDarkMode}/></section>
        <section id="experience"><Experience isDark={isDarkMode}/></section>
        <section id="education"><Education isDark={isDarkMode}/></section>
        
        <footer className={`text-center font-medium text-sm pb-16 transition-colors ${isDarkMode ? 'text-slate-500' : 'text-slate-400'}`}>
          © 2026 Nima Yoezer • Assistant Engineer (Electrical) 
        </footer>
      </div>

      {/* Progress Bar */}
      <div className={`fixed bottom-0 left-0 w-full h-1.5 z-50 transition-colors ${isDarkMode ? 'bg-slate-800' : 'bg-slate-200'}`}>
        <div className="h-full bg-blue-500 transition-all duration-150 ease-out" style={{ width: `${scrollProgress}%` }} />
      </div>
    </main>
  );
}

export default App;