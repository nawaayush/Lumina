import React, { useState, useEffect } from 'react';
    import { Link, useLocation } from 'react-router-dom';
    import { BookOpen, Menu, X, Sparkles, LayoutDashboard, PenTool } from 'lucide-react';
    import { motion, AnimatePresence } from 'framer-motion';

    const Header = () => {
      const [isScrolled, setIsScrolled] = useState(false);
      const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
      const location = useLocation();

      useEffect(() => {
        const handleScroll = () => setIsScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
      }, []);

      const navLinks = [
        { name: 'Home', path: '/', icon: BookOpen },
        { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
        { name: 'Generate', path: '/generator', icon: Sparkles },
        { name: 'Collections', path: '/collections', icon: PenTool },
      ];

      return (
        <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white/80 backdrop-blur-md border-b border-slate-200 py-3' : 'bg-transparent py-5'}`}>
          <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
            <Link to="/" className="flex items-center gap-2 group">
              <div className="bg-indigo-600 p-2 rounded-lg group-hover:rotate-12 transition-transform">
                <Sparkles className="text-white w-6 h-6" />
              </div>
              <span className="text-2xl font-bold font-serif tracking-tight text-slate-900">Lumina</span>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`text-sm font-medium transition-colors hover:text-indigo-600 ${location.pathname === link.path ? 'text-indigo-600' : 'text-slate-600'}`}
                >
                  {link.name}
                </Link>
              ))}
              <button className="bg-indigo-600 text-white px-6 py-2.5 rounded-full text-sm font-semibold hover:bg-indigo-700 hover:scale-105 transition-all shadow-lg shadow-indigo-200">
                Get Started
              </button>
            </nav>

            {/* Mobile Toggle */}
            <button className="md:hidden p-2 text-slate-600" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
              {isMobileMenuOpen ? <X /> : <Menu />}
            </button>
          </div>

          {/* Mobile Menu */}
          <AnimatePresence>
            {isMobileMenuOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="md:hidden bg-white border-b border-slate-100 overflow-hidden"
              >
                <div className="px-6 py-8 flex flex-col gap-6">
                  {navLinks.map((link) => (
                    <Link
                      key={link.path}
                      to={link.path}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="flex items-center gap-4 text-lg font-medium text-slate-700"
                    >
                      <link.icon className="w-5 h-5 text-indigo-600" />
                      {link.name}
                    </Link>
                  ))}
                  <button className="w-full bg-indigo-600 text-white py-4 rounded-xl font-bold">
                    Sign In
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </header>
      );
    };

    export default Header;