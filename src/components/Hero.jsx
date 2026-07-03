import React from 'react';
import { motion } from 'framer-motion';
import { FiGithub, FiLinkedin, FiMail } from 'react-icons/fi';

const Hero = () => {
  return (
    <section className="flex flex-col md:flex-row items-center justify-between min-h-[70vh] gap-10">
      
      {/* Text Content */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="flex-1 space-y-6"
      >
        <div className="inline-block px-4 py-1.5 rounded-full glass-panel text-sm font-medium text-indigo-600 dark:text-indigo-400">
          📍 Jaipur, India • B.Tech AI & DS Student
        </div>
        
        <h1 className="text-5xl md:text-7xl font-bold leading-tight">
          Hi, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600 dark:from-indigo-400 dark:to-purple-400">Vansh Tolani</span>
        </h1>
        
        <p className="text-lg text-slate-600 dark:text-slate-300 max-w-xl leading-relaxed">
          Full-Stack Web Developer crafting robust digital experiences. Specializing in modern frameworks like React and Next.js to build secure, scalable, and beautifully minimal user interfaces.
        </p>

        {/* Action Buttons */}
        <div className="flex gap-4 pt-4">
          <a href="#projects" className="px-6 py-3 rounded-lg bg-indigo-600 text-white font-medium hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-200 dark:shadow-indigo-900/20">
            View My Work
          </a>
          <a href="/resume.pdf" target="_blank" className="px-6 py-3 rounded-lg glass-panel font-medium hover:bg-white/40 dark:hover:bg-slate-700/60 transition-colors flex items-center gap-2">
            Download Resume
          </a>
        </div>

        {/* Social Links */}
        <div className="flex gap-5 pt-8 text-slate-600 dark:text-slate-400">
          <a href="#" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"><FiGithub size={24} /></a>
          <a href="#" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"><FiLinkedin size={24} /></a>
          <a href="mailto:vanshtolani1204@gmail.com" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"><FiMail size={24} /></a>
        </div>
      </motion.div>

      {/* Decorative Glass Graphic */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, delay: 0.2 }}
        className="flex-1 hidden md:flex justify-center relative"
      >
        {/* Abstract floating shapes behind the glass */}
        <div className="absolute w-64 h-64 bg-purple-400/30 dark:bg-purple-600/20 rounded-full blur-3xl -top-10 -left-10"></div>
        <div className="absolute w-64 h-64 bg-indigo-400/30 dark:bg-indigo-600/20 rounded-full blur-3xl bottom-10 right-10"></div>
        
        {/* Main Glass Card */}
        <div className="glass-panel w-80 h-96 p-8 relative z-10 flex flex-col justify-end overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
            <div className="relative z-20">
                <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-2">Current Focus</h3>
                <div className="flex flex-wrap gap-2">
                    <span className="text-xs font-semibold px-2.5 py-1 rounded-md bg-white/50 dark:bg-black/50 backdrop-blur-sm">Next.js App Router</span>
                    <span className="text-xs font-semibold px-2.5 py-1 rounded-md bg-white/50 dark:bg-black/50 backdrop-blur-sm">Tailwind CSS</span>
                    <span className="text-xs font-semibold px-2.5 py-1 rounded-md bg-white/50 dark:bg-black/50 backdrop-blur-sm">Node.js</span>
                </div>
            </div>
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;