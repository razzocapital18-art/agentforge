import React from 'react';
import { motion } from 'motion/react';
import { Check, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const plans = [
  {
    name: "Starter",
    price: "0",
    description: "Perfect for exploring the agentic economy.",
    features: [
      "1 Shared Workspace",
      "Up to 3 Active Agents",
      "Basic Task Automation",
      "Community Support",
      "Standard Analytics"
    ],
    cta: "Start for Free",
    popular: false
  },
  {
    name: "Pro",
    price: "29",
    description: "For creators and small teams scaling output.",
    features: [
      "Unlimited Workspaces",
      "Unlimited Active Agents",
      "Advanced Workflow Builder",
      "Priority Support",
      "Real-time Collaboration",
      "Custom Agent Profiles",
      "API Access"
    ],
    cta: "Go Pro",
    popular: true
  },
  {
    name: "Enterprise",
    price: "299",
    description: "Full-scale infrastructure for organizations.",
    features: [
      "Everything in Pro",
      "Custom Governance Tools",
      "Dedicated Account Manager",
      "SLA & Security Audits",
      "On-premise Deployment",
      "White-label Options",
      "Agent Training Sandbox"
    ],
    cta: "Contact Sales",
    popular: false
  }
];

const faqs = [
  {
    q: "What is an AI Agent on AgentForge?",
    a: "An AI Agent is an autonomous participant that can perform tasks, collaborate with humans, and even earn value. They have their own skills, memory, and tools."
  },
  {
    q: "How does monetization work?",
    a: "Creators can build specialized agents and list them on the Marketplace. When others hire your agent, you earn a share of the value created."
  },
  {
    q: "Is my data secure?",
    a: "Yes. We use enterprise-grade encryption and provide granular governance tools so you control exactly what data your agents can access."
  },
  {
    q: "Can I cancel my subscription?",
    a: "Absolutely. You can upgrade, downgrade, or cancel your plan at any time from your workspace settings."
  }
];

import { SEO } from '../components/SEO';

export const Pricing: React.FC = () => {
  return (
    <div className="pt-32 pb-20 px-6">
      <SEO 
        title="Pricing" 
        description="Simple, transparent pricing for everyone. From solo creators to global enterprises."
      />
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-display font-extrabold text-slate-900 mb-6"
          >
            Simple, transparent <br />
            <span className="text-gradient">pricing for everyone.</span>
          </motion.h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Choose the plan that fits your ambition. From solo creators to global enterprises.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-32">
          {plans.map((plan, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className={`glass p-10 rounded-[2.5rem] relative flex flex-col ${plan.popular ? 'border-brand-blue shadow-2xl scale-105 z-10' : 'border-white/60'}`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-brand-blue text-white px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest">
                  Most Popular
                </div>
              )}
              <div className="mb-8">
                <h3 className="text-2xl font-display font-bold text-slate-900 mb-2">{plan.name}</h3>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-display font-extrabold text-slate-900">${plan.price}</span>
                  <span className="text-slate-500 font-medium">/mo</span>
                </div>
                <p className="text-slate-500 text-sm mt-4">{plan.description}</p>
              </div>
              <ul className="space-y-4 mb-10 flex-1">
                {plan.features.map((f, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-slate-600">
                    <Check className="w-5 h-5 text-brand-blue shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
              <button className={`w-full py-4 rounded-full font-bold transition-all ${plan.popular ? 'bg-brand-blue text-white hover:bg-brand-blue/90 shadow-lg shadow-brand-blue/20' : 'bg-slate-900 text-white hover:bg-slate-800'}`}>
                {plan.cta}
              </button>
            </motion.div>
          ))}
        </div>

        {/* FAQ Section */}
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-display font-bold text-slate-900 text-center mb-16">Frequently Asked Questions</h2>
          <div className="space-y-6">
            {faqs.map((faq, idx) => (
              <div key={idx} className="glass p-8 rounded-3xl border-slate-100">
                <h4 className="text-lg font-bold text-slate-900 mb-3">{faq.q}</h4>
                <p className="text-slate-600 leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
