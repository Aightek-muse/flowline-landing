'use client';

import Link from 'next/link';
import {
  Brain,
  Users,
  Workflow,
  FolderKanban,
  BarChart3,
  CheckCircle,
  ChevronRight,
  Menu as MenuIcon,
  X,
  Zap,
  Clock,
  Target,
  Shield
} from 'lucide-react';
import { useState } from 'react';

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const features = [
    {
      icon: Brain,
      title: 'AI Project Briefs',
      description: 'Turn loose inputs—emails, Slack messages, or half-formed ideas—into structured briefs in seconds. Objectives, deliverables, timelines, success metrics. All there.',
      benefit: 'Less time chasing context, more time doing the work.'
    },
    {
      icon: Users,
      title: 'Smart Resource Planning',
      description: 'Flowline analyzes capacity, skill sets, and past project velocity to suggest who should work on what. It spots burnout before it happens.',
      benefit: 'The right people on the right projects—without the guesswork.'
    },
    {
      icon: Workflow,
      title: 'Creative Workflow Automation',
      description: 'Visual pipelines that adapt to your process. Auto-route assets between review stages, trigger stakeholder notifications, and keep version control clean.',
      benefit: 'Things move forward. Manually? Never again.'
    },
    {
      icon: FolderKanban,
      title: 'Client Portal',
      description: 'A branded, streamlined space for clients to review deliverables, leave feedback, and approve work. No more email ping-pong.',
      benefit: 'Clients stay informed. You stay focused.'
    },
    {
      icon: BarChart3,
      title: 'Insights Dashboard',
      description: 'AI-generated insights that move you from "what happened" to "what to do next." Project health, team performance, bottleneck detection.',
      benefit: 'Stop reacting. Start optimizing.'
    }
  ];

  const testimonials = [
    {
      quote: "We tried every tool—Asana, Monday, custom Notion setups. Flowline is the first one that actually gets how creative work moves. Our project turnaround improved by 40% in the first quarter.",
      author: "Maria Chen",
      title: "Creative Director, Volt Studio"
    },
    {
      quote: "The AI briefs alone saved us hours every week. It takes our scattered Slack threads and turns them into actual project plans. Unreal.",
      author: "James Okonkwo",
      title: "Head of Production, Hype Beast Collective"
    },
    {
      quote: "Our clients love the portal. They feel involved without flooding our inboxes. That's a win I didn't expect.",
      author: "Sofia Reyes",
      title: "Founder, Studio Mirada"
    }
  ];

  const pricing = [
    {
      name: 'Free',
      price: '$0',
      period: '/month',
      features: [
        'Up to 3 projects',
        '2 team members',
        'Basic task management',
        '1 client portal',
        'Standard support'
      ],
      cta: 'Start Free',
      highlight: false
    },
    {
      name: 'Pro',
      price: '$12',
      period: '/user/month',
      features: [
        'Unlimited projects',
        'Unlimited team members',
        'AI briefs & resource planning',
        'Creative workflow automation',
        'Client portal with branding',
        'Advanced insights dashboard',
        'Priority support'
      ],
      cta: 'Start Free',
      highlight: true
    },
    {
      name: 'Enterprise',
      price: 'Custom',
      period: '',
      features: [
        'Everything in Pro',
        'Custom integrations (Figma, Adobe, Slack, etc.)',
        'SSO & advanced security',
        'Dedicated success manager',
        'Custom AI model training',
        'SLA guarantees',
        'Onboarding & training'
      ],
      cta: 'Contact Sales',
      highlight: false
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-slate-50 font-sans">
      {/* Navbar */}
      <nav className="fixed top-0 w-full z-50 border-b border-slate-800/60 bg-slate-950/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <Link href="/" className="text-2xl font-bold bg-gradient-to-r from-indigo-400 to-violet-400 bg-clip-text text-transparent">
            Flowline
          </Link>
          
          <div className="hidden md:flex items-center space-x-8">
            <Link href="#features" className="text-sm font-medium text-slate-400 hover:text-white transition-colors">
              Features
            </Link>
            <Link href="#pricing" className="text-sm font-medium text-slate-400 hover:text-white transition-colors">
              Pricing
            </Link>
            <button className="bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white px-6 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 shadow-lg shadow-indigo-500/20 hover:shadow-indigo-500/30">
              Start Free
            </button>
          </div>

          <button 
            className="md:hidden text-slate-400 hover:text-white"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <MenuIcon size={24} />}
          </button>
        </div>

        {/* Mobile menu */}
        {isMenuOpen && (
          <div className="md:hidden border-t border-slate-800 bg-slate-950">
            <div className="px-6 py-4 space-y-4">
              <Link href="#features" className="block text-base font-medium text-slate-400 hover:text-white">
                Features
              </Link>
              <Link href="#pricing" className="block text-base font-medium text-slate-400 hover:text-white">
                Pricing
              </Link>
              <button className="w-full bg-gradient-to-r from-indigo-600 to-violet-600 text-white px-6 py-3 rounded-lg text-base font-medium">
                Start Free
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <div className="inline-flex items-center space-x-2 bg-indigo-500/10 border border-indigo-500/20 rounded-full px-4 py-1.5 mb-6">
            <Zap size={16} className="text-indigo-400" />
            <span className="text-sm font-medium text-indigo-300">AI-powered project management</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight leading-tight">
            The project management tool built for <br className="hidden md:block" />
            <span className="bg-gradient-to-r from-indigo-400 via-violet-400 to-pink-400 bg-clip-text text-transparent">
              creative teams—not spreadsheets.
            </span>
          </h1>
          
          <p className="text-xl md:text-2xl text-slate-400 max-w-2xl mx-auto leading-relaxed">
            Flowline uses AI to handle the admin, so your team can focus on the work that matters. From brief to delivery, keep projects moving and clients happy.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4 pt-6">
            <button className="w-full sm:w-auto bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white px-8 py-4 rounded-xl text-lg font-semibold transition-all duration-200 shadow-xl shadow-indigo-500/20 hover:shadow-indigo-500/30 hover:scale-105 flex items-center justify-center space-x-2">
              Start Free
              <ChevronRight size={20} />
            </button>
            <button className="w-full sm:w-auto bg-slate-800/50 hover:bg-slate-800 border border-slate-700 text-white px-8 py-4 rounded-xl text-lg font-medium transition-all duration-200">
              View Demo
            </button>
          </div>

          {/* Hero Visual Deck */}
          <div className="mt-16 relative mx-auto max-w-5xl">
            <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 via-violet-500 to-pink-500 rounded-2xl blur opacity-20"></div>
            <div className="relative bg-slate-900/50 border border-slate-800 rounded-2xl p-2 shadow-2xl">
              <div className="rounded-lg overflow-hidden aspect-video bg-gradient-to-br from-slate-900 to-slate-800 flex items-center justify-center">
                <div className="text-center space-y-2">
                  <div className="inline-flex space-x-1 mb-4">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <div key={i} className={`w-2 h-2 rounded-full ${i === 3 ? 'bg-indigo-500' : 'bg-slate-700'}`}></div>
                    ))}
                  </div>
                  <p className="text-slate-500 text-sm">Flowline Dashboard Preview</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 px-6 bg-slate-900/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-3xl md:text-5xl font-bold">Features that move creative work forward</h2>
            <p className="text-lg text-slate-400 max-w-2xl mx-auto">
              Built specifically for how creative teams actually work—not generic task lists for corporate suits.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div 
                key={index}
                className="group relative p-8 rounded-2xl bg-slate-900 border border-slate-800 hover:border-indigo-500/30 transition-all duration-300 hover:shadow-xl hover:shadow-indigo-500/10"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 to-violet-500/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="relative z-10">
                  <div className="w-12 h-12 rounded-lg bg-indigo-500/10 flex items-center justify-center mb-6 group-hover:bg-indigo-500/20 transition-colors">
                    <feature.icon className="text-indigo-400 group-hover:text-indigo-300" size={24} />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                  <p className="text-slate-400 mb-4 leading-relaxed">{feature.description}</p>
                  <div className="flex items-center text-sm text-indigo-400 font-medium">
                    <span className="mr-2">{feature.benefit}</span>
                    <ChevronRight size={16} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Social Proof Section */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-3xl md:text-5xl font-bold">Trusted by creative teams everywhere</h2>
            <p className="text-lg text-slate-400">Join agencies and studios that have switched from spreadsheets to Flowline.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="p-8 rounded-2xl bg-gradient-to-b from-slate-900 to-slate-900/50 border border-slate-800">
                <div className="flex space-x-1 mb-6">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <svg key={star} className="w-5 h-5 text-amber-500" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-lg text-slate-300 mb-6 italic">"{testimonial.quote}"</p>
                <div>
                  <p className="font-semibold text-white">{testimonial.author}</p>
                  <p className="text-sm text-indigo-400">{testimonial.title}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-24 px-6 bg-slate-900/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-3xl md:text-5xl font-bold">Simple, transparent pricing</h2>
            <p className="text-lg text-slate-400">Start free, upgrade when you grow. No hidden fees.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {pricing.map((plan, index) => (
              <div 
                key={index}
                className={`relative p-8 rounded-2xl border ${plan.highlight ? 'bg-slate-900 border-indigo-500 shadow-2xl shadow-indigo-500/20' : 'bg-slate-900 border-slate-800'}`}
              >
                {plan.highlight && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-indigo-600 to-violet-600 text-white px-4 py-1 rounded-full text-sm font-medium shadow-lg">
                    Most Popular
                  </div>
                )}
                <div className="mb-8">
                  <h3 className="text-xl font-semibold mb-2">{plan.name}</h3>
                  <div className="flex items-baseline space-x-1">
                    <span className="text-4xl font-bold">{plan.price}</span>
                    <span className="text-slate-400">{plan.period}</span>
                  </div>
                </div>
                
                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center space-x-3 text-slate-300">
                    <CheckCircle size={20} className={plan.highlight ? 'text-indigo-400' : 'text-slate-500'} />
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
                
                <button className={`w-full py-3 rounded-lg font-semibold transition-colors ${
                  plan.highlight 
                    ? 'bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white' 
                    : 'bg-slate-800 hover:bg-slate-700 text-white'
                }`}>
                  {plan.cta}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-900 to-slate-900 p-12 text-center">
            <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMiIgY3k9IjIiIHI9IjIiIGZpbGw9InJnYmEoMjU1LDI1NSwyNTUsMC4wNSkiLz48L3N2Zz4=')] [mask-image:linear-gradient(to_bottom,white,transparent)]"></div>
            <h2 className="relative text-3xl md:text-5xl font-bold mb-6">Your team's next great project deserves a tool that keeps up.</h2>
            <p className="relative text-lg text-indigo-200 mb-8 max-w-2xl mx-auto">
              Join thousands of creative teams building better, faster with Flowline. Start your free 14-day trial today.
            </p>
            <button className="relative bg-white text-indigo-900 hover:bg-indigo-50 px-8 py-4 rounded-xl text-lg font-bold transition-colors shadow-lg flex items-center space-x-2 mx-auto">
              Start Free
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-800 bg-slate-950">
        <div className="max-w-7xl mx-auto px-6 py-16">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
            <div className="col-span-1 md:col-span-2">
              <div className="text-2xl font-bold bg-gradient-to-r from-indigo-400 to-violet-400 bg-clip-text text-transparent mb-4">
                Flowline
              </div>
              <p className="text-slate-400 leading-relaxed max-w-md">
                The project management platform built for how creative teams actually work. AI-powered, designed for collaboration, built for speed.
              </p>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4 text-white">Product</h4>
              <ul className="space-y-2">
                {['Features', 'Pricing', 'Enterprise', 'Case Studies'].map((item) => (
                  <li key={item}><Link href="#" className="text-slate-400 hover:text-indigo-400 transition-colors">{item}</Link></li>
                ))}
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4 text-white">Company</h4>
              <ul className="space-y-2">
                {['About', 'Careers', 'Blog', 'Contact'].map((item) => (
                  <li key={item}><Link href="#" className="text-slate-400 hover:text-indigo-400 transition-colors">{item}</Link></li>
                ))}
              </ul>
            </div>
          </div>
          
          <div className="border-t border-slate-800 mt-12 pt-8 flex flex-col md:flex-row items-center justify-between">
            <p className="text-slate-500 text-sm">
              © {new Date().getFullYear()} Flowline Inc. All rights reserved.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              {['Privacy', 'Terms', 'Cookies'].map((item) => (
                <Link key={item} href="#" className="text-slate-500 hover:text-slate-300 text-sm">
                  {item}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
