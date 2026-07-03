import React from 'react';
import { motion } from 'framer-motion';
import { FiSend, FiMail, FiMapPin } from 'react-icons/fi';

const Contact = () => {
  return (
    <section id="contact" className="py-20 max-w-4xl mx-auto space-y-12">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-bold tracking-tight">Let's Connect</h2>
        <p className="text-slate-500 dark:text-slate-400">Have an opportunity or project you'd like to collaborate on?</p>
      </div>

      <div className="grid md:grid-cols-5 gap-8 items-start">
        <div className="md:col-span-2 space-y-4">
          <div className="glass-panel p-5 flex items-center gap-4">
            <FiMail size={22} className="text-indigo-600" />
            <div>
              <p className="text-xs text-slate-400 uppercase font-bold tracking-wider">Email Me</p>
              <a href="mailto:vanshtolani1204@gmail.com" className="text-sm font-medium hover:underline">vanshtolani1204@gmail.com</a>
            </div>
          </div>
          <div className="glass-panel p-5 flex items-center gap-4">
            <FiMapPin size={22} className="text-indigo-600" />
            <div>
              <p className="text-xs text-slate-400 uppercase font-bold tracking-wider">Location</p>
              <p className="text-sm font-medium">Jaipur, Rajasthan, India</p>
            </div>
          </div>
        </div>

        <form className="md:col-span-3 glass-panel p-6 space-y-4">
          <div>
            <label className="block text-xs font-bold uppercase text-slate-400 mb-1">Your Name</label>
            <input type="text" required className="w-full p-3 rounded-xl bg-white/40 dark:bg-slate-900/40 border border-white/20 dark:border-slate-700/50 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm transition-all" placeholder="John Doe" />
          </div>
          <div>
            <label className="block text-xs font-bold uppercase text-slate-400 mb-1">Email Address</label>
            <input type="email" required className="w-full p-3 rounded-xl bg-white/40 dark:bg-slate-900/40 border border-white/20 dark:border-slate-700/50 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm transition-all" placeholder="john@example.com" />
          </div>
          <div>
            <label className="block text-xs font-bold uppercase text-slate-400 mb-1">Message</label>
            <textarea rows="4" required className="w-full p-3 rounded-xl bg-white/40 dark:bg-slate-900/40 border border-white/20 dark:border-slate-700/50 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm transition-all" placeholder="Hi Vansh, let's work together!"></textarea>
          </div>
          <button type="submit" className="w-full py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold transition-colors flex items-center justify-center gap-2 text-sm shadow-lg shadow-indigo-200 dark:shadow-none">
            Send Message <FiSend size={16} />
          </button>
        </form>
      </div>
    </section>
  );
};

export default Contact;