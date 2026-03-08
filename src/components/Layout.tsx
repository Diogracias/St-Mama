import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone, MessageSquare, ChevronRight, Mail, MapPin, Facebook, Linkedin, Twitter } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../types';
import { AIAssistant } from './AIAssistant';

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Products', path: '/products' },
    { name: 'Quality', path: '/quality' },
    { name: 'Distributor', path: '/distributor' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <nav className={cn(
      "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
      scrolled ? "bg-white shadow-md py-3" : "bg-transparent py-5"
    )}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <Link to="/" className="flex items-center gap-3">
            <div className="w-20 h-20 rounded-full overflow-hidden border-2 border-slate-100 bg-white shadow-sm flex items-center justify-center">
              <img src="/logo.jpg" alt="St. Mama Logo" className="w-full h-full object-contain p-1" />
            </div>
            <div className="flex flex-col">
              <span className={cn("font-bold text-xl leading-none", scrolled ? "text-brand-900" : "text-brand-900")}>ST. MAMA</span>
              <span className="text-[12px] uppercase tracking-[0.2em] text-brand-600 font-bold mt-1">Nig. Ltd</span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={cn(
                  "text-sm font-medium transition-colors hover:text-brand-600",
                  location.pathname === link.path ? "text-brand-600" : "text-slate-600"
                )}
              >
                {link.name}
              </Link>
            ))}
            <Link to="/products" className="btn-primary py-2 px-5 text-sm">
              Request Pricing
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden p-2 text-slate-600 hover:text-brand-600 transition-colors focus:ring-2 focus:ring-brand-500 rounded-md outline-none"
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-white shadow-xl border-t border-slate-100 md:hidden"
          >
            <div className="flex flex-col p-4 gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className={cn(
                    "text-base font-medium p-2 rounded-lg",
                    location.pathname === link.path ? "bg-brand-50 text-brand-600" : "text-slate-600"
                  )}
                >
                  {link.name}
                </Link>
              ))}
              <Link to="/products" onClick={() => setIsOpen(false)} className="btn-primary text-center">
                Request Pricing
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export const Footer = () => {
  return (
    <footer className="bg-slate-950 text-slate-300 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div className="space-y-6">
            <Link to="/" className="flex items-center gap-3">
              <div className="w-16 h-16 rounded-full overflow-hidden bg-white flex items-center justify-center p-1">
                <img src="/logo.jpg" alt="St. Mama Logo" className="w-full h-full object-contain" />
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-xl leading-none text-white">ST. MAMA</span>
                <span className="text-[12px] uppercase tracking-[0.2em] text-brand-400 font-bold mt-1">Nig. Ltd</span>
              </div>
            </Link>
            <p className="text-sm leading-relaxed">
              Leading pharmaceutical importer and distributor in Nigeria. Committed to providing high-quality, affordable healthcare solutions nationwide.
            </p>
            <div className="flex gap-4">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Follow us on Facebook" className="p-2 bg-slate-900 rounded-full hover:bg-brand-600 transition-all hover:scale-110 focus:ring-2 focus:ring-brand-500 outline-none"><Facebook size={18} /></a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" aria-label="Follow us on LinkedIn" className="p-2 bg-slate-900 rounded-full hover:bg-brand-600 transition-all hover:scale-110 focus:ring-2 focus:ring-brand-500 outline-none"><Linkedin size={18} /></a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" aria-label="Follow us on Twitter" className="p-2 bg-slate-900 rounded-full hover:bg-brand-600 transition-all hover:scale-110 focus:ring-2 focus:ring-brand-500 outline-none"><Twitter size={18} /></a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-6">Quick Links</h4>
            <ul className="space-y-4 text-sm">
              <li><Link to="/about" className="hover:text-brand-400 transition-colors">About Us</Link></li>
              <li><Link to="/products" className="hover:text-brand-400 transition-colors">Product Catalogue</Link></li>
              <li><Link to="/quality" className="hover:text-brand-400 transition-colors">Quality Assurance</Link></li>
              <li><Link to="/distributor" className="hover:text-brand-400 transition-colors">Become a Distributor</Link></li>
              <li><Link to="/contact" className="hover:text-brand-400 transition-colors">Contact & Branches</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-6">Product Categories</h4>
            <ul className="space-y-4 text-sm">
              <li><Link to="/products?cat=MULTI-VITAMIN" className="hover:text-brand-400 transition-colors">Multi-Vitamin</Link></li>
              <li><Link to="/products?cat=PHARMACEUTICAL" className="hover:text-brand-400 transition-colors">Pharmaceutical</Link></li>
              <li><Link to="/products?cat=VETERINARY" className="hover:text-brand-400 transition-colors">Veterinary</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-6">Contact Info</h4>
            <ul className="space-y-4 text-sm">
              <li className="flex gap-3">
                <MapPin size={18} className="text-brand-500 shrink-0" />
                <span>22 Palmer Street Fegge, Onitsha, Anambra, Nigeria</span>
              </li>
              <li className="flex gap-3">
                <Phone size={18} className="text-brand-500 shrink-0" />
                <span>08034229494, 07054223236</span>
              </li>
              <li className="flex gap-3">
                <Mail size={18} className="text-brand-500 shrink-0" />
                <span>Stmamanigltdhappy@gmail.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-900 flex flex-col md:flex-row justify-between items-center gap-4 text-xs">
          <p>© {new Date().getFullYear()} St. Mama Nig. Ltd. All rights reserved.</p>
          <div className="flex gap-6">
            <Link to="/privacy" className="hover:text-white">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-white">Terms of Service</Link>
            <Link to="/regulatory" className="hover:text-white">Regulatory Compliance</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export const StickyContact = () => {
  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-3">
      <motion.a
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        href="tel:+2348034229494"
        aria-label="Call us"
        className="w-14 h-14 bg-brand-600 text-white rounded-full shadow-lg flex items-center justify-center hover:bg-brand-700 transition-all focus:ring-4 focus:ring-brand-300 outline-none"
      >
        <Phone size={28} />
      </motion.a>
      <AIAssistant />
    </div>
  );
};
