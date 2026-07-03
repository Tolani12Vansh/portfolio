import React from 'react';
import { motion } from 'framer-motion';
import { FiBriefcase, FiAward, FiCode } from 'react-icons/fi';

const Timeline = () => {
  const experiences = [
    {
      title: "Web Developer Intern",
      company: "Internova Labs",
      date: "June 2026 - Present",
      location: "Jaipur, India",
      desc: "Developing a full-stack e-commerce platform from scratch using Next.js (App Router), Tailwind CSS, and Node.js. Integrated secure authentication via NextAuth.js and checkout workflows using Stripe API. Optimized database performance by building serverless API routes with MongoDB Atlas."
    }
  ];

  const skills = {
    languages: ["C++", "JavaScript", "TypeScript", "SQL", "HTML5/CSS3"],
    frameworks: ["Next.js (App Router)", "React.js", "Node.js", "NextAuth.js", "Tailwind CSS"],
    databases: ["MongoDB", "Prisma ORM", "Mongoose (ODM)"]
  };

  return (
    <section id="experience" className="py-20 space-y-16">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-bold tracking-tight">Experience & Expertise</h2>
        <p className="text-slate-500 dark:text-slate-400">My journey and technical toolbox.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-10">
        {/* Timeline (Left Side) */}
        <div className="space-y-6">
          <h3 className="text-xl font-semibold flex items-center gap-2"><FiBriefcase className="text-indigo-600" /> Professional Experience</h3>
          <div className="border-l-2 border-indigo-200 dark:border-slate-700 ml-3 pl-6 space-y-8">
            {experiences.map((exp, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="relative glass-panel p-6 space-y-3"
              >
                {/* Dot indicator on timeline line */}
                <div className="absolute w-4 h-4 bg-indigo-600 rounded-full -left-[31px] top-7 border-4 border-white dark:border-slate-900"></div>
                <div className="flex justify-between items-start flex-wrap gap-2">
                  <div>
                    <h4 className="font-bold text-lg">{exp.title}</h4>
                    <p className="text-sm font-medium text-indigo-600 dark:text-indigo-400">{exp.company}</p>
                  </div>
                  <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-slate-200/50 dark:bg-slate-700/50">{exp.date}</span>
                </div>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{exp.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Skills (Right Side) */}
        <div className="space-y-6">
          <h3 className="text-xl font-semibold flex items-center gap-2"><FiCode className="text-indigo-600" /> Tech Stack</h3>
          <div className="glass-panel p-6 space-y-6">
            <div>
              <h4 className="text-xs font-bold tracking-wider uppercase text-slate-400 mb-3">Languages</h4>
              <div className="flex flex-wrap gap-2">
                {skills.languages.map((skill, i) => <span key={i} className="text-sm px-3 py-1.5 rounded-lg bg-white/40 dark:bg-slate-800/60 border border-white/20 font-medium">{skill}</span>)}
              </div>
            </div>
            <div>
              <h4 className="text-xs font-bold tracking-wider uppercase text-slate-400 mb-3">Frameworks & Tools</h4>
              <div className="flex flex-wrap gap-2">
                {skills.frameworks.map((skill, i) => <span key={i} className="text-sm px-3 py-1.5 rounded-lg bg-indigo-50/50 dark:bg-indigo-950/30 text-indigo-600 dark:text-indigo-400 font-semibold">{skill}</span>)}
              </div>
            </div>
            <div>
              <h4 className="text-xs font-bold tracking-wider uppercase text-slate-400 mb-3">Databases & ORMs</h4>
              <div className="flex flex-wrap gap-2">
                {skills.databases.map((skill, i) => <span key={i} className="text-sm px-3 py-1.5 rounded-lg bg-white/40 dark:bg-slate-800/60 border border-white/20 font-medium">{skill}</span>)}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Timeline;