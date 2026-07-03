import React from 'react';
import { motion } from 'framer-motion';
import { FiExternalLink, FiGithub, FiLock, FiShoppingCart } from 'react-icons/fi';

const Projects = () => {
  const projectsList = [
    {
      title: "Legacy Vault",
      type: "Security & Full-Stack",
      icon: <FiLock className="text-red-500" size={24} />,
      tech: ["Next.js", "TypeScript", "Prisma", "MongoDB", "Resend API"],
      desc: "Engineered a cryptographic 'Dead Man's Switch' utility utilizing server-side AES-256 encryption to securely safeguard sensitive user payloads against unauthorized database access. Triggered strict state transitions using Cron Jobs and integrated Resend API webhooks.",
      github: "#",
      live: "#"
    },
    {
      title: "E-Commerce Ecosystem",
      type: "Full-Stack Development",
      icon: <FiShoppingCart className="text-emerald-500" size={24} />,
      tech: ["Next.js", "Tailwind CSS", "Node.js", "NextAuth.js", "Stripe API"],
      desc: "Developed a full-stack platform featuring dynamic catalogs, live state management for baskets, and serverless background logic connected to MongoDB Atlas. Includes an automated email workflow fixing live multi-session loop errors on production.",
      github: "#",
      live: "#"
    }
  ];

  return (
    <section id="projects" className="py-20 space-y-12">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-bold tracking-tight">Featured Engineering Works</h2>
        <p className="text-slate-500 dark:text-slate-400">Production-ready applications built with performance and optimization in mind.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {projectsList.map((project, idx) => (
          <motion.div
            key={idx}
            whileHover={{ y: -6 }}
            transition={{ duration: 0.3 }}
            className="glass-panel p-8 flex flex-col justify-between group h-full relative overflow-hidden"
          >
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <div className="p-3 rounded-xl bg-white/50 dark:bg-slate-900/50 shadow-inner">
                  {project.icon}
                </div>
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">{project.type}</span>
              </div>
              
              <h3 className="text-2xl font-bold group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">{project.title}</h3>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{project.desc}</p>
              
              <div className="flex flex-wrap gap-1.5 pt-2">
                {project.tech.map((t, i) => (
                  <span key={i} className="text-xs px-2.5 py-1 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 font-medium">
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex gap-4 pt-6 border-t border-slate-200/40 dark:border-slate-700/40 mt-6">
              <a href={project.github} className="flex items-center gap-1.5 text-sm font-medium hover:text-indigo-600 transition-colors">
                <FiGithub /> Source Code
              </a>
              <a href={project.live} className="flex items-center gap-1.5 text-sm font-medium hover:text-indigo-600 transition-colors ml-auto">
                Live Demo <FiExternalLink />
              </a>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Projects;