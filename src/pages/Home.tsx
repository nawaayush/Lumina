import React from 'react';
    import { motion } from 'framer-motion';
    import { Sparkles, BookOpen, Share2, Download, CheckCircle2, ArrowRight } from 'lucide-react';
    import { Link } from 'react-router-dom';
    import Header from '../components/Header';

    export default function Home() {
      const features = [
        {
          title: "AI-Powered Generation",
          desc: "Transform complex questions into structured study notes using state-of-the-art language models.",
          icon: Sparkles,
          color: "text-indigo-600",
          bg: "bg-indigo-50"
        },
        {
          title: "Smart Categorization",
          desc: "Organize your learning by topics, units, or modules with our intuitive collection system.",
          icon: BookOpen,
          color: "text-emerald-600",
          bg: "bg-emerald-50"
        },
        {
          title: "Collaborative Learning",
          desc: "Share your notes with classmates and collaborate in real-time to master difficult subjects.",
          icon: Share2,
          color: "text-amber-600",
          bg: "bg-amber-50"
        },
        {
          title: "Multi-Format Export",
          desc: "Download your notes as PDF, DOCX, or Markdown to study anywhere, anytime.",
          icon: Download,
          color: "text-rose-600",
          bg: "bg-rose-50"
        }
      ];

      return (
        <div className="min-h-screen bg-slate-50">
          <Header />
          
          {/* Hero Section */}
          <section className="relative pt-32 pb-20 overflow-hidden">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10">
              <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-100/50 rounded-full blur-3xl" />
              <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-emerald-100/50 rounded-full blur-3xl" />
            </div>

            <div className="max-w-7xl mx-auto px-6 text-center">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-50 text-indigo-700 text-sm font-bold mb-6">
                  <Sparkles className="w-4 h-4" />
                  Next-Gen Study Assistant
                </span>
                <h1 className="text-5xl md:text-7xl font-serif font-bold text-slate-900 mb-8 leading-tight">
                  Master Any Subject with <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-violet-600">AI-Generated Notes</span>
                </h1>
                <p className="text-xl text-slate-600 max-w-2xl mx-auto mb-12 leading-relaxed">
                  Stop spending hours transcribing. Input your questions or topics, and let Lumina create comprehensive, structured study guides in seconds.
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                  <Link to="/generator" className="w-full sm:w-auto bg-indigo-600 text-white px-8 py-4 rounded-2xl font-bold text-lg hover:bg-indigo-700 hover:scale-105 transition-all shadow-xl shadow-indigo-200 flex items-center justify-center gap-2">
                    Start Generating <ArrowRight className="w-5 h-5" />
                  </Link>
                  <Link to="/dashboard" className="w-full sm:w-auto bg-white text-slate-900 border border-slate-200 px-8 py-4 rounded-2xl font-bold text-lg hover:bg-slate-50 transition-all flex items-center justify-center gap-2">
                    View Dashboard
                  </Link>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3, duration: 0.8 }}
                className="mt-20 relative"
              >
                <div className="bg-white p-4 rounded-3xl shadow-2xl border border-slate-100 max-w-5xl mx-auto overflow-hidden">
                  <img 
                    src="https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&q=80&w=2000" 
                    alt="App Preview" 
                    className="rounded-2xl w-full h-[500px] object-cover"
                  />
                </div>
              </motion.div>
            </div>
          </section>

          {/* Features Grid */}
          <section className="py-24 bg-white">
            <div className="max-w-7xl mx-auto px-6">
              <div className="text-center mb-16">
                <h2 className="text-3xl md:text-4xl font-serif font-bold text-slate-900 mb-4">Everything you need to excel</h2>
                <p className="text-slate-600 max-w-xl mx-auto">Powerful tools designed to streamline your learning process and boost retention.</p>
              </div>
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                {features.map((f, i) => (
                  <motion.div
                    key={i}
                    whileHover={{ y: -10 }}
                    className="p-8 rounded-3xl border border-slate-100 bg-slate-50/50 hover:bg-white hover:shadow-xl transition-all"
                  >
                    <div className={`${f.bg} ${f.color} w-14 h-14 rounded-2xl flex items-center justify-center mb-6`}>
                      <f.icon className="w-7 h-7" />
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 mb-3">{f.title}</h3>
                    <p className="text-slate-600 leading-relaxed">{f.desc}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          {/* Social Proof */}
          <section className="py-24 bg-indigo-600 text-white overflow-hidden relative">
            <div className="max-w-7xl mx-auto px-6 relative z-10">
              <div className="grid lg:grid-cols-2 gap-16 items-center">
                <div>
                  <h2 className="text-4xl md:text-5xl font-serif font-bold mb-8">Join 50,000+ students studying smarter</h2>
                  <div className="space-y-6">
                    {[
                      "98% improvement in study efficiency",
                      "Support for 50+ academic subjects",
                      "Instant generation of flashcards and summaries",
                      "Seamless integration with your existing workflow"
                    ].map((item, i) => (
                      <div key={i} className="flex items-center gap-4">
                        <div className="bg-white/20 p-1 rounded-full">
                          <CheckCircle2 className="w-5 h-5 text-white" />
                        </div>
                        <span className="text-lg font-medium text-indigo-100">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="bg-white/10 backdrop-blur-lg p-8 rounded-3xl border border-white/20">
                  <p className="text-2xl font-serif italic mb-8">"Lumina changed how I prepare for finals. I can generate a whole semester's worth of structured notes in minutes. It's like having a personal tutor 24/7."</p>
                  <div className="flex items-center gap-4">
                    <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=100" className="w-12 h-12 rounded-full object-cover" alt="User" />
                    <div>
                      <p className="font-bold">Sarah Jenkins</p>
                      <p className="text-indigo-200 text-sm">Medical Student, Stanford</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <footer className="bg-slate-900 text-slate-400 py-20">
            <div className="max-w-7xl mx-auto px-6">
              <div className="grid md:grid-cols-4 gap-12 mb-16">
                <div className="col-span-2">
                  <div className="flex items-center gap-2 mb-6">
                    <Sparkles className="text-indigo-500 w-8 h-8" />
                    <span className="text-2xl font-bold font-serif text-white">Lumina</span>
                  </div>
                  <p className="max-w-sm mb-8">Empowering students worldwide with AI-driven learning tools. Study smarter, not harder.</p>
                  <div className="flex gap-4">
                    {['Twitter', 'LinkedIn', 'GitHub'].map(s => (
                      <a key={s} href="#" className="hover:text-white transition-colors">{s}</a>
                    ))}
                  </div>
                </div>
                <div>
                  <h4 className="text-white font-bold mb-6">Product</h4>
                  <ul className="space-y-4">
                    <li><Link to="/generator" className="hover:text-white transition-colors">AI Generator</Link></li>
                    <li><Link to="/dashboard" className="hover:text-white transition-colors">Dashboard</Link></li>
                    <li><a href="#" className="hover:text-white transition-colors">Pricing</a></li>
                  </ul>
                </div>
                <div>
                  <h4 className="text-white font-bold mb-6">Legal</h4>
                  <ul className="space-y-4">
                    <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
                    <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
                    <li><a href="#" className="hover:text-white transition-colors">Cookie Policy</a></li>
                  </ul>
                </div>
              </div>
              <div className="pt-8 border-t border-slate-800 text-sm flex flex-col md:flex-row justify-between items-center gap-4">
                <p>© 2026 Lumina Study AI. All rights reserved.</p>
                <p>Built with passion for education.</p>
              </div>
            </div>
          </footer>
        </div>
      );
    }