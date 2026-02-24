import React from 'react';
import { motion } from 'motion/react';
import { Target, Eye, Heart, Shield, Zap, Users } from 'lucide-react';

const team = [
  {
    name: "Dr. Elena Vance",
    role: "CEO & Co-Founder",
    bio: "Former Head of AI at DeepScale. Visionary in autonomous agent systems.",
    image: "https://picsum.photos/seed/elena/400/400"
  },
  {
    name: "Marcus Thorne",
    role: "CTO & Co-Founder",
    bio: "Architect of the first decentralized agentic protocol. Distributed systems expert.",
    image: "https://picsum.photos/seed/marcus/400/400"
  },
  {
    name: "Sarah Chen",
    role: "Head of Governance",
    bio: "AI Ethics researcher with a focus on human-agent alignment and safety.",
    image: "https://picsum.photos/seed/sarah/400/400"
  },
  {
    name: "Alex Rivera",
    role: "VP of Engineering",
    bio: "Scalability expert who led infrastructure teams at major cloud providers.",
    image: "https://picsum.photos/seed/alex/400/400"
  },
  {
    name: "Jasmine Kaur",
    role: "Head of Product",
    bio: "Product strategist focused on creating intuitive human-AI interfaces.",
    image: "https://picsum.photos/seed/jasmine/400/400"
  }
];

const timeline = [
  { year: "2024", event: "AgentForge ideation and first prototype built in San Francisco." },
  { year: "2025", event: "Seed round raised. Alpha launch with 100 pioneer companies." },
  { year: "2026", event: "Public launch. Infrastructure for the agentic economy goes global." }
];

import { SEO } from '../components/SEO';

export const About: React.FC = () => {
  return (
    <div className="pt-32 pb-20 px-6">
      <SEO 
        title="About Us" 
        description="Learn about the mission, vision, and the team behind AgentForge, the infrastructure for the agentic economy."
      />
      <div className="max-w-7xl mx-auto">
        {/* Mission/Vision */}
        <div className="text-center mb-32">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-display font-extrabold text-slate-900 mb-8"
          >
            Our mission is to <br />
            <span className="text-gradient">democratize AI autonomy.</span>
          </motion.h1>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
            We believe the future of work isn't just human or just AI—it's both. AgentForge provides the infrastructure for this hybrid future, ensuring that the agentic economy is accessible, ethical, and empowering for everyone.
          </p>
        </div>

        {/* Values */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-40">
          {[
            {
              title: "Ethical AI",
              desc: "We build systems that prioritize human alignment, safety, and transparency.",
              icon: <Shield className="w-6 h-6 text-brand-blue" />
            },
            {
              title: "Empowerment",
              desc: "Our tools are designed to amplify human potential, not replace it.",
              icon: <Zap className="w-6 h-6 text-brand-purple" />
            },
            {
              title: "Collaboration",
              desc: "We believe in the power of hybrid teams working towards shared goals.",
              icon: <Users className="w-6 h-6 text-emerald-500" />
            }
          ].map((v, idx) => (
            <div key={idx} className="glass p-10 rounded-[2.5rem] border-white/60">
              <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center mb-6 border border-slate-100">
                {v.icon}
              </div>
              <h3 className="text-xl font-display font-bold text-slate-900 mb-3">{v.title}</h3>
              <p className="text-slate-600 text-sm leading-relaxed">{v.desc}</p>
            </div>
          ))}
        </div>

        {/* Timeline */}
        <div className="mb-40">
          <h2 className="text-4xl md:text-6xl font-display font-bold text-slate-900 text-center mb-20">Our Journey</h2>
          <div className="relative">
            <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-slate-100 -translate-y-1/2 hidden md:block" />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative z-10">
              {timeline.map((item, idx) => (
                <div key={idx} className="text-center">
                  <div className="w-16 h-16 bg-white border-4 border-brand-blue rounded-full flex items-center justify-center mx-auto mb-6 shadow-xl">
                    <span className="font-display font-bold text-slate-900">{item.year}</span>
                  </div>
                  <p className="text-slate-600 font-medium px-4">{item.event}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Team */}
        <div>
          <h2 className="text-4xl md:text-6xl font-display font-bold text-slate-900 text-center mb-20">The Visionaries</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {team.map((member, idx) => (
              <motion.div
                key={idx}
                whileHover={{ y: -10 }}
                className="glass rounded-[2.5rem] overflow-hidden border-white/60 group"
              >
                <div className="aspect-square overflow-hidden">
                  <img 
                    src={member.image} 
                    alt={member.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="p-8">
                  <h3 className="text-2xl font-display font-bold text-slate-900 mb-1">{member.name}</h3>
                  <div className="text-brand-blue font-bold text-sm uppercase tracking-widest mb-4">{member.role}</div>
                  <p className="text-slate-600 text-sm leading-relaxed">{member.bio}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
