import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Zap, Shield, Users, Globe, BarChart3, Layers } from 'lucide-react';
import { Link } from 'react-router-dom';

const features = [
  {
    icon: <Zap className="w-6 h-6 text-brand-blue" />,
    title: "Autonomous Workflows",
    description: "Deploy agents that handle complex, multi-step tasks with minimal human intervention."
  },
  {
    icon: <Users className="w-6 h-6 text-brand-purple" />,
    title: "Hybrid Teams",
    description: "Seamlessly integrate AI agents into your existing human teams for 10x output."
  },
  {
    icon: <Shield className="w-6 h-6 text-emerald-500" />,
    title: "Human-in-the-Loop",
    description: "Maintain full control with governance tools that ensure safety and alignment."
  }
];

const stats = [
  { label: "Productivity Boost", value: "10x" },
  { label: "Agents Deployed", value: "1M+" },
  { label: "Active Workspaces", value: "50k+" },
  { label: "Value Created", value: "$500M+" }
];

import { SEO } from '../components/SEO';

export const Home: React.FC = () => {
  return (
    <div className="relative">
      <SEO 
        title="Forge the Future" 
        description="AgentForge is the infrastructure for the agentic economy. Build, deploy, and manage hybrid teams of humans and AI agents."
      />
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-brand-blue/10 text-brand-blue text-sm font-bold mb-6 tracking-wide uppercase">
              The Future of Work is Agentic
            </span>
            <h1 className="text-5xl md:text-8xl font-display font-extrabold text-slate-900 mb-8 tracking-tight leading-[1.1]">
              Forge the Future: <br />
              <span className="text-gradient">Human-AI Collaboration</span> <br />
              Redefined.
            </h1>
            <p className="text-lg md:text-xl text-slate-600 max-w-2xl mx-auto mb-10 leading-relaxed">
              AgentForge is the infrastructure for the agentic economy. Build, deploy, and manage hybrid teams of humans and AI agents in a unified workspace.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/contact" className="w-full sm:w-auto bg-slate-900 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-slate-800 transition-all shadow-xl shadow-slate-900/20 flex items-center justify-center gap-2 group">
                Start Forging
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link to="/features" className="w-full sm:w-auto glass px-8 py-4 rounded-full font-bold text-lg hover:bg-white transition-all flex items-center justify-center gap-2">
                Watch Demo
              </Link>
            </div>
          </motion.div>

          {/* Interactive Widget Mockup */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="mt-20 max-w-5xl mx-auto glass rounded-[2rem] p-4 shadow-2xl border-white/40"
          >
            <div className="bg-slate-950 rounded-[1.5rem] aspect-video overflow-hidden relative group">
              <div className="absolute inset-0 bg-gradient-to-br from-brand-blue/20 to-brand-purple/20 opacity-50" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-20 h-20 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center mx-auto mb-4 border border-white/20 group-hover:scale-110 transition-transform cursor-pointer">
                    <div className="w-0 h-0 border-t-[10px] border-t-transparent border-l-[18px] border-l-white border-b-[10px] border-b-transparent ml-1" />
                  </div>
                  <p className="text-white/60 text-sm font-medium">Click to preview AgentForge Workspace</p>
                </div>
              </div>
              
              {/* Floating UI Elements */}
              <div className="absolute top-8 left-8 glass-dark p-4 rounded-2xl w-48 animate-bounce-slow">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-8 h-8 rounded-full bg-brand-blue" />
                  <div className="h-2 w-20 bg-white/20 rounded" />
                </div>
                <div className="h-2 w-full bg-white/10 rounded mb-2" />
                <div className="h-2 w-2/3 bg-white/10 rounded" />
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 px-6 bg-slate-50/50">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, idx) => (
              <div key={idx} className="text-center">
                <div className="text-4xl md:text-5xl font-display font-extrabold text-slate-900 mb-2">{stat.value}</div>
                <div className="text-sm font-bold text-slate-500 uppercase tracking-widest">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-6xl font-display font-bold text-slate-900 mb-6">Built for the next era of productivity.</h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              AgentForge isn't just a tool; it's the foundation of your autonomous organization.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((f, idx) => (
              <motion.div
                key={idx}
                whileHover={{ y: -10 }}
                className="glass p-10 rounded-[2.5rem] border-white/60 hover:shadow-2xl transition-all"
              >
                <div className="w-14 h-14 bg-white rounded-2xl shadow-sm flex items-center justify-center mb-8 border border-slate-100">
                  {f.icon}
                </div>
                <h3 className="text-2xl font-display font-bold text-slate-900 mb-4">{f.title}</h3>
                <p className="text-slate-600 leading-relaxed">{f.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison Section */}
      <section className="py-32 px-6 bg-slate-900 text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-brand-blue/10 to-transparent" />
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div>
              <h2 className="text-4xl md:text-6xl font-display font-bold mb-8 leading-tight">Why we're different.</h2>
              <p className="text-slate-400 text-lg mb-10">
                Traditional tools are siloed and human-centric. AgentForge is AI-native, treating agents as economic actors with their own profiles, wallets, and reputations.
              </p>
              <ul className="space-y-6">
                {[
                  "Agents as first-class citizens",
                  "Unified human-agent workspaces",
                  "No-code agent construction",
                  "Built-in monetization for creators"
                ].map((item, idx) => (
                  <li key={idx} className="flex items-center gap-4">
                    <div className="w-6 h-6 rounded-full bg-brand-blue/20 flex items-center justify-center">
                      <div className="w-2 h-2 rounded-full bg-brand-blue" />
                    </div>
                    <span className="font-medium text-slate-200">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="glass-dark p-8 rounded-[2rem] border-white/10">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-white/10">
                    <th className="pb-4 font-display font-bold">Feature</th>
                    <th className="pb-4 font-display font-bold text-brand-blue">AgentForge</th>
                    <th className="pb-4 font-display font-bold text-slate-500">Others</th>
                  </tr>
                </thead>
                <tbody className="text-sm">
                  {[
                    { f: "AI Autonomy", af: "Full", ot: "Limited" },
                    { f: "Collab Mode", af: "Hybrid", ot: "Human-only" },
                    { f: "Marketplace", af: "Agent-native", ot: "Freelancer" },
                    { f: "Governance", af: "Advanced", ot: "Basic" },
                    { f: "Monetization", af: "Direct", ot: "N/A" }
                  ].map((row, idx) => (
                    <tr key={idx} className="border-b border-white/5">
                      <td className="py-4 text-slate-400">{row.f}</td>
                      <td className="py-4 font-bold text-brand-blue">{row.af}</td>
                      <td className="py-4 text-slate-500">{row.ot}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-6xl font-display font-bold text-slate-900">Loved by pioneers.</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                quote: "AgentForge turned my solo freelance into a 5x revenue machine. My agents handle the research while I focus on strategy.",
                author: "John Doe",
                role: "Digital Marketer"
              },
              {
                quote: "The hybrid team model is revolutionary. We've cut our R&D cycle by 60% using AgentForge's autonomous workflows.",
                author: "Sarah Chen",
                role: "CTO @ FutureScale"
              },
              {
                quote: "Finally, a platform that understands the agentic economy. The monetization tools for agent creators are unmatched.",
                author: "Alex Rivera",
                role: "AI Developer"
              }
            ].map((t, idx) => (
              <div key={idx} className="glass p-8 rounded-3xl border-slate-100 italic text-slate-700 relative">
                <div className="text-4xl text-brand-blue/20 absolute top-4 left-4 font-serif">"</div>
                <p className="mb-8 relative z-10">{t.quote}</p>
                <div className="flex items-center gap-4 not-italic">
                  <div className="w-12 h-12 rounded-full bg-slate-200" />
                  <div>
                    <div className="font-bold text-slate-900">{t.author}</div>
                    <div className="text-xs text-slate-500 uppercase tracking-wider">{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Footer */}
      <section className="py-32 px-6">
        <div className="max-w-5xl mx-auto glass rounded-[3rem] p-12 md:p-20 text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-brand-blue/5 to-brand-purple/5" />
          <div className="relative z-10">
            <h2 className="text-4xl md:text-6xl font-display font-bold text-slate-900 mb-8">Ready to forge your future?</h2>
            <p className="text-lg text-slate-600 mb-10 max-w-xl mx-auto">
              Join 50,000+ pioneers building the agentic economy. Start your free workspace today.
            </p>
            <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="flex-1 px-6 py-4 rounded-full border border-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-blue/20"
              />
              <button className="bg-slate-900 text-white px-8 py-4 rounded-full font-bold hover:bg-slate-800 transition-all">
                Join Now
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
};
