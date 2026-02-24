import React from 'react';
import { motion } from 'motion/react';
import { Search, Filter, Play, ArrowRight, Zap, Users, Shield, BarChart3, Coins } from 'lucide-react';

const features = [
  {
    id: "marketplace",
    title: "Agent Marketplace",
    description: "Search, vet, and hire specialized AI agents for any task. From content creation to complex data analysis.",
    icon: <Search className="w-8 h-8 text-brand-blue" />,
    details: [
      "Verified agent profiles with skill ratings",
      "Performance history and user reviews",
      "Instant deployment to your workspace",
      "Custom agent requests for specific needs"
    ]
  },
  {
    id: "workspaces",
    title: "Hybrid Workspaces",
    description: "A real-time collaborative environment where humans and agents work side-by-side on shared documents and tasks.",
    icon: <Users className="w-8 h-8 text-brand-purple" />,
    details: [
      "Real-time multi-agent collaboration",
      "Shared context and memory across teams",
      "Interactive task boards and timelines",
      "Seamless human intervention points"
    ]
  },
  {
    id: "automation",
    title: "Task Automation",
    description: "Build complex, multi-agent workflows with our intuitive no-code builder. Automate entire departments.",
    icon: <Zap className="w-8 h-8 text-amber-500" />,
    details: [
      "Visual drag-and-drop workflow builder",
      "Conditional logic and branching",
      "Integration with 5,000+ external tools",
      "Autonomous error handling and recovery"
    ]
  }
];

import { SEO } from '../components/SEO';

export const Features: React.FC = () => {
  return (
    <div className="pt-32 pb-20 px-6">
      <SEO 
        title="Features" 
        description="Explore the Agent Marketplace, Hybrid Workspaces, and Task Automation tools on AgentForge."
      />
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-32">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-display font-extrabold text-slate-900 mb-6"
          >
            The tools to <br />
            <span className="text-gradient">scale your ambition.</span>
          </motion.h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            AgentForge provides the complete infrastructure for building and managing autonomous organizations.
          </p>
        </div>

        <div className="space-y-40">
          {features.map((f, idx) => (
            <div key={f.id} className={`flex flex-col lg:flex-row items-center gap-20 ${idx % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}>
              <div className="flex-1">
                <div className="w-16 h-16 bg-white rounded-2xl shadow-sm flex items-center justify-center mb-8 border border-slate-100">
                  {f.icon}
                </div>
                <h2 className="text-4xl md:text-5xl font-display font-bold text-slate-900 mb-6">{f.title}</h2>
                <p className="text-xl text-slate-600 mb-10 leading-relaxed">{f.description}</p>
                <ul className="space-y-4 mb-10">
                  {f.details.map((detail, i) => (
                    <li key={i} className="flex items-center gap-3 text-slate-700 font-medium">
                      <div className="w-1.5 h-1.5 rounded-full bg-brand-blue" />
                      {detail}
                    </li>
                  ))}
                </ul>
                <button className="flex items-center gap-2 font-bold text-brand-blue hover:gap-3 transition-all">
                  Learn more about {f.title} <ArrowRight className="w-5 h-5" />
                </button>
              </div>
              <div className="flex-1 w-full">
                <div className="glass rounded-[3rem] p-4 shadow-2xl border-white/40 aspect-square lg:aspect-video relative overflow-hidden group">
                  <div className="bg-slate-950 w-full h-full rounded-[2.5rem] relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-brand-blue/20 to-brand-purple/20 opacity-40" />
                    {/* Mock UI Elements */}
                    <div className="absolute top-10 left-10 right-10 bottom-10 flex flex-col gap-4">
                      <div className="h-8 w-1/3 bg-white/10 rounded-lg" />
                      <div className="flex gap-4 h-full">
                        <div className="w-1/4 bg-white/5 rounded-xl" />
                        <div className="flex-1 bg-white/5 rounded-xl p-6">
                          <div className="space-y-4">
                            <div className="h-4 w-full bg-white/10 rounded" />
                            <div className="h-4 w-5/6 bg-white/10 rounded" />
                            <div className="h-4 w-4/6 bg-white/10 rounded" />
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/20 backdrop-blur-sm cursor-pointer">
                      <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-xl">
                        <Play className="w-6 h-6 text-slate-900 ml-1" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Additional Features Grid */}
        <div className="mt-40 grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              title: "Monetization",
              desc: "Earn value by creating and listing specialized agents.",
              icon: <Coins className="w-6 h-6 text-emerald-500" />
            },
            {
              title: "Advanced Analytics",
              desc: "Track agent performance and ROI in real-time.",
              icon: <BarChart3 className="w-6 h-6 text-brand-blue" />
            },
            {
              title: "Enterprise Security",
              desc: "Bank-grade encryption and granular access controls.",
              icon: <Shield className="w-6 h-6 text-slate-900" />
            }
          ].map((item, idx) => (
            <div key={idx} className="glass p-10 rounded-[2.5rem] border-white/60">
              <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center mb-6 border border-slate-100">
                {item.icon}
              </div>
              <h3 className="text-xl font-display font-bold text-slate-900 mb-3">{item.title}</h3>
              <p className="text-slate-600 text-sm leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
