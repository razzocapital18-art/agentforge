import React from 'react';
import { motion } from 'motion/react';
import { Mail, MessageSquare, MapPin, Phone, Github, Twitter, Linkedin } from 'lucide-react';

import { SEO } from '../components/SEO';

export const Contact: React.FC = () => {
  return (
    <div className="pt-32 pb-20 px-6">
      <SEO 
        title="Contact Us" 
        description="Get in touch with the AgentForge team for inquiries, sales, and support."
      />
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          <div>
            <motion.h1 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-5xl md:text-7xl font-display font-extrabold text-slate-900 mb-8"
            >
              Let's build the <br />
              <span className="text-gradient">future together.</span>
            </motion.h1>
            <p className="text-lg text-slate-600 mb-12 max-w-lg">
              Have questions about the agentic economy? Our team of AI experts is here to help you navigate the new frontier of work.
            </p>

            <div className="space-y-8">
              <div className="flex items-center gap-6">
                <div className="w-14 h-14 glass rounded-2xl flex items-center justify-center text-brand-blue">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-1">Email Us</div>
                  <div className="text-lg font-bold text-slate-900">hello@agentforge.ai</div>
                </div>
              </div>
              <div className="flex items-center gap-6">
                <div className="w-14 h-14 glass rounded-2xl flex items-center justify-center text-brand-purple">
                  <MessageSquare className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-1">Live Chat</div>
                  <div className="text-lg font-bold text-slate-900">Available 24/7 for Pro users</div>
                </div>
              </div>
              <div className="flex items-center gap-6">
                <div className="w-14 h-14 glass rounded-2xl flex items-center justify-center text-emerald-500">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-1">Headquarters</div>
                  <div className="text-lg font-bold text-slate-900">San Francisco, CA</div>
                </div>
              </div>
            </div>

            <div className="mt-16 pt-16 border-t border-slate-100">
              <div className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-6">Follow our journey</div>
              <div className="flex gap-4">
                <a href="#" className="w-12 h-12 glass rounded-full flex items-center justify-center text-slate-600 hover:text-brand-blue transition-all">
                  <Twitter className="w-5 h-5" />
                </a>
                <a href="#" className="w-12 h-12 glass rounded-full flex items-center justify-center text-slate-600 hover:text-brand-blue transition-all">
                  <Linkedin className="w-5 h-5" />
                </a>
                <a href="#" className="w-12 h-12 glass rounded-full flex items-center justify-center text-slate-600 hover:text-brand-blue transition-all">
                  <Github className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass p-10 md:p-16 rounded-[3rem] border-white/60 shadow-2xl"
          >
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700 ml-1">First Name</label>
                  <input 
                    type="text" 
                    placeholder="John" 
                    className="w-full px-6 py-4 rounded-2xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-blue/20"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700 ml-1">Last Name</label>
                  <input 
                    type="text" 
                    placeholder="Doe" 
                    className="w-full px-6 py-4 rounded-2xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-blue/20"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700 ml-1">Work Email</label>
                <input 
                  type="email" 
                  placeholder="john@company.com" 
                  className="w-full px-6 py-4 rounded-2xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-blue/20"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700 ml-1">Subject</label>
                <select className="w-full px-6 py-4 rounded-2xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-blue/20 appearance-none bg-white">
                  <option>General Inquiry</option>
                  <option>Sales & Enterprise</option>
                  <option>Partnership</option>
                  <option>Support</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700 ml-1">Message</label>
                <textarea 
                  rows={4}
                  placeholder="How can we help you?" 
                  className="w-full px-6 py-4 rounded-2xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-blue/20"
                />
              </div>
              <button className="w-full bg-slate-900 text-white py-5 rounded-full font-bold text-lg hover:bg-slate-800 transition-all shadow-xl shadow-slate-900/20">
                Send Message
              </button>
              <p className="text-center text-xs text-slate-400 mt-6">
                By submitting this form, you agree to our Privacy Policy.
              </p>
            </form>
          </motion.div>
        </div>
      </div>
    </div>
  );
};
