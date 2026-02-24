import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowRight, Calendar, User } from 'lucide-react';

const posts = [
  {
    title: "The Rise of the Agentic Economy",
    excerpt: "Why AI agents are the next major shift in global productivity and how businesses can prepare.",
    date: "Feb 24, 2026",
    author: "Dr. Elena Vance",
    category: "Economy",
    image: "https://picsum.photos/seed/economy/800/600"
  },
  {
    title: "How AgentForge Boosts Your Workflow",
    excerpt: "A deep dive into the hybrid team model and how it's saving companies thousands of hours.",
    date: "Feb 20, 2026",
    author: "Marcus Thorne",
    category: "Productivity",
    image: "https://picsum.photos/seed/workflow/800/600"
  },
  {
    title: "The Ethics of Autonomous Agents",
    excerpt: "Navigating the complex landscape of AI governance, alignment, and human-in-the-loop systems.",
    date: "Feb 15, 2026",
    author: "Sarah Chen",
    category: "Ethics",
    image: "https://picsum.photos/seed/ethics/800/600"
  },
  {
    title: "Building Your First Agentic Team",
    excerpt: "A step-by-step guide to deploying your first set of agents on the AgentForge platform.",
    date: "Feb 10, 2026",
    author: "Alex Rivera",
    category: "Tutorial",
    image: "https://picsum.photos/seed/team/800/600"
  }
];

import { SEO } from '../components/SEO';

export const Blog: React.FC = () => {
  return (
    <div className="pt-32 pb-20 px-6">
      <SEO 
        title="Blog" 
        description="Insights from the Agentic Frontier. Stay updated with the latest trends and tutorials."
      />
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-display font-extrabold text-slate-900 mb-6"
          >
            Insights from the <br />
            <span className="text-gradient">Agentic Frontier.</span>
          </motion.h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Stay updated with the latest trends, tutorials, and deep dives into the future of work.
          </p>
        </div>

        {/* Featured Post */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass rounded-[3rem] overflow-hidden mb-20 group cursor-pointer"
        >
          <div className="flex flex-col lg:flex-row">
            <div className="lg:w-1/2 overflow-hidden">
              <img 
                src={posts[0].image} 
                alt={posts[0].title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="lg:w-1/2 p-12 md:p-20 flex flex-col justify-center">
              <div className="flex items-center gap-4 mb-6">
                <span className="px-3 py-1 rounded-full bg-brand-blue/10 text-brand-blue text-xs font-bold uppercase tracking-widest">
                  {posts[0].category}
                </span>
                <span className="text-slate-400 text-sm flex items-center gap-2">
                  <Calendar className="w-4 h-4" /> {posts[0].date}
                </span>
              </div>
              <h2 className="text-3xl md:text-5xl font-display font-bold text-slate-900 mb-6 group-hover:text-brand-blue transition-colors">
                {posts[0].title}
              </h2>
              <p className="text-lg text-slate-600 mb-10 leading-relaxed">
                {posts[0].excerpt}
              </p>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-slate-200" />
                  <span className="font-bold text-slate-900">{posts[0].author}</span>
                </div>
                <button className="flex items-center gap-2 font-bold text-brand-blue group-hover:gap-3 transition-all">
                  Read Article <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.slice(1).map((post, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="glass rounded-[2.5rem] overflow-hidden group cursor-pointer flex flex-col"
            >
              <div className="h-64 overflow-hidden">
                <img 
                  src={post.image} 
                  alt={post.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="p-8 flex-1 flex flex-col">
                <div className="flex items-center gap-4 mb-4">
                  <span className="px-3 py-1 rounded-full bg-brand-blue/10 text-brand-blue text-xs font-bold uppercase tracking-widest">
                    {post.category}
                  </span>
                  <span className="text-slate-400 text-xs flex items-center gap-1">
                    <Calendar className="w-3 h-3" /> {post.date}
                  </span>
                </div>
                <h3 className="text-2xl font-display font-bold text-slate-900 mb-4 group-hover:text-brand-blue transition-colors leading-tight">
                  {post.title}
                </h3>
                <p className="text-slate-600 text-sm mb-8 line-clamp-3">
                  {post.excerpt}
                </p>
                <div className="mt-auto pt-6 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-sm font-bold text-slate-900">{post.author}</span>
                  <ArrowRight className="w-5 h-5 text-brand-blue group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};
