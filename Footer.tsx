import React from 'react';
import { Link } from 'react-router-dom';
import { Cpu, Twitter, Linkedin, Github, Mail } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-50 border-t border-slate-200 pt-20 pb-10 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
        <div className="col-span-1 md:col-span-1">
          <Link to="/" className="flex items-center gap-2 mb-6">
            <div className="w-8 h-8 bg-gradient-to-br from-brand-blue to-brand-purple rounded-lg flex items-center justify-center">
              <Cpu className="text-white w-5 h-5" />
            </div>
            <span className="font-display font-bold text-xl">AgentForge</span>
          </Link>
          <p className="text-slate-500 text-sm leading-relaxed mb-6">
            The infrastructure for the agentic economy. Empowering humans and AI to co-create the future of work.
          </p>
          <div className="flex gap-4">
            <a href="#" className="w-10 h-10 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-600 hover:text-brand-blue hover:border-brand-blue transition-all">
              <Twitter className="w-4 h-4" />
            </a>
            <a href="#" className="w-10 h-10 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-600 hover:text-brand-blue hover:border-brand-blue transition-all">
              <Linkedin className="w-4 h-4" />
            </a>
            <a href="#" className="w-10 h-10 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-600 hover:text-brand-blue hover:border-brand-blue transition-all">
              <Github className="w-4 h-4" />
            </a>
          </div>
        </div>

        <div>
          <h4 className="font-display font-bold text-slate-900 mb-6">Platform</h4>
          <ul className="space-y-4 text-sm text-slate-600">
            <li><Link to="/features" className="hover:text-brand-blue transition-colors">Agent Marketplace</Link></li>
            <li><Link to="/features" className="hover:text-brand-blue transition-colors">Workspaces</Link></li>
            <li><Link to="/features" className="hover:text-brand-blue transition-colors">Task Automation</Link></li>
            <li><Link to="/pricing" className="hover:text-brand-blue transition-colors">Pricing</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-display font-bold text-slate-900 mb-6">Company</h4>
          <ul className="space-y-4 text-sm text-slate-600">
            <li><Link to="/about" className="hover:text-brand-blue transition-colors">About Us</Link></li>
            <li><Link to="/blog" className="hover:text-brand-blue transition-colors">Blog</Link></li>
            <li><Link to="/contact" className="hover:text-brand-blue transition-colors">Contact</Link></li>
            <li><a href="#" className="hover:text-brand-blue transition-colors">Careers</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-display font-bold text-slate-900 mb-6">Newsletter</h4>
          <p className="text-sm text-slate-600 mb-4">Get the latest on the agentic economy.</p>
          <form className="flex gap-2">
            <input 
              type="email" 
              placeholder="Email address" 
              className="bg-white border border-slate-200 rounded-lg px-4 py-2 text-sm w-full focus:outline-none focus:ring-2 focus:ring-brand-blue/20"
            />
            <button className="bg-slate-900 text-white p-2 rounded-lg hover:bg-slate-800 transition-colors">
              <Mail className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>

      <div className="max-w-7xl mx-auto pt-8 border-t border-slate-200 flex flex-col md:row items-center justify-between gap-4">
        <p className="text-xs text-slate-500">© 2026 AgentForge Inc. All rights reserved.</p>
        <div className="flex gap-8 text-xs text-slate-500">
          <a href="#" className="hover:text-slate-900">Privacy Policy</a>
          <a href="#" className="hover:text-slate-900">Terms of Service</a>
          <a href="#" className="hover:text-slate-900">Cookie Policy</a>
        </div>
      </div>
    </footer>
  );
};
