import React from 'react';
import { motion } from 'framer-motion';
import { FiBookOpen, FiClock, FiArrowRight } from 'react-icons/fi';

const Blog = () => {
  const articles = [
    {
      title: "Mastering Server-Side Encryption in Next.js",
      excerpt: "A deep dive into how I built a cryptographic 'Dead Man's Switch' using AES-256 and automated Cron Jobs.",
      date: "Jul 12, 2026",
      readTime: "5 min read",
      category: "Security"
    },
    {
      title: "Why I Chose NextAuth.js for E-Commerce",
      excerpt: "Handling sessions, dynamic routing, and secure checkout states smoothly using the Next.js App Router.",
      date: "Jun 28, 2026",
      readTime: "4 min read",
      category: "Web Dev"
    }
  ];

  return (
    <section id="blog" className="py-20 space-y-12">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-bold tracking-tight flex justify-center items-center gap-3">
          <FiBookOpen className="text-indigo-600 dark:text-indigo-400" /> Recent Articles
        </h2>
        <p className="text-slate-500 dark:text-slate-400">Thoughts, tutorials, and insights from my development journey.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {articles.map((article, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.2 }}
            className="glass-panel p-6 group cursor-pointer hover:border-indigo-500/50 transition-all duration-300 flex flex-col justify-between"
          >
            <div>
              <div className="flex justify-between items-center mb-4">
                <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400 bg-indigo-100 dark:bg-indigo-900/30 px-3 py-1 rounded-full">
                  {article.category}
                </span>
                <div className="flex items-center gap-1.5 text-xs font-medium text-slate-400">
                  <FiClock /> {article.readTime}
                </div>
              </div>
              <h3 className="text-xl font-bold mb-2 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                {article.title}
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-6">
                {article.excerpt}
              </p>
            </div>
            
            <div className="flex justify-between items-center pt-4 border-t border-slate-200/50 dark:border-slate-700/50 text-sm font-semibold">
              <span className="text-slate-500">{article.date}</span>
              <span className="flex items-center gap-1 text-indigo-600 dark:text-indigo-400 group-hover:gap-2 transition-all">
                Read Article <FiArrowRight />
              </span>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Blog;