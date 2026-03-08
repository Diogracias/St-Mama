import React from 'react';
import { motion } from 'motion/react';
import { ChevronRight, ShieldCheck, Truck, Users, Activity, PackageSearch } from 'lucide-react';
import { Link } from 'react-router-dom';

const CATEGORIES = ['MULTI-VITAMIN', 'PHARMACEUTICAL', 'VETERINARY'];

export const Home = () => {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative min-h-[85vh] flex items-center overflow-hidden bg-slate-50">
        <div className="absolute inset-0 z-0 opacity-10">
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-brand-500 via-transparent to-transparent"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-100 text-brand-700 text-xs font-bold uppercase tracking-wider mb-6">
              <ShieldCheck size={14} />
              NAFDAC Approved Importer
            </div>
            <h1 className="text-5xl lg:text-7xl font-bold text-brand-950 leading-[1.1] mb-6">
              Empowering Healthcare <br />
              <span className="text-brand-600">Across Nigeria.</span>
            </h1>
            <p className="text-lg text-slate-700 mb-8 max-w-lg leading-relaxed">
              St. Mama Nig. Ltd is your trusted B2B partner for high-quality pharmaceutical importation and nationwide distribution. We bridge the gap between global manufacturers and local healthcare providers.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/products" className="btn-primary flex items-center gap-2">
                Explore Catalogue <ChevronRight size={18} />
              </Link>
              <Link to="/distributor" className="btn-secondary">
                Become a Distributor
              </Link>
            </div>

            <div className="mt-12 grid grid-cols-3 gap-8 border-t border-slate-200 pt-8">
              <div>
                <div className="text-2xl font-bold text-brand-900">500+</div>
                <div className="text-xs text-slate-500 uppercase font-semibold">Products</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-brand-900">36</div>
                <div className="text-xs text-slate-500 uppercase font-semibold">States Covered</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-brand-900">15+</div>
                <div className="text-xs text-slate-500 uppercase font-semibold">Years Experience</div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative hidden lg:block"
          >
            <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl border-8 border-white">
              <img
                src="/mamasea-hero.png.png"
                alt="MamaSea Cod Liver Oil"
                className="w-full h-[600px] object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 z-20 bg-white p-6 rounded-xl shadow-xl flex items-center gap-4 border border-slate-100">
              <div className="w-12 h-12 bg-brand-100 rounded-full flex items-center justify-center text-brand-600">
                <Truck size={24} />
              </div>
              <div>
                <div className="font-bold text-slate-900">Fast Delivery</div>
                <div className="text-sm text-slate-500">Nationwide Logistics</div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Trust Signals */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-brand-950 mb-4">Why Partner With Us?</h2>
            <p className="text-slate-700 max-w-2xl mx-auto">We maintain the highest standards in the pharmaceutical supply chain to ensure patient safety and business reliability.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: <ShieldCheck className="text-brand-600" size={32} />,
                title: "Quality Guaranteed",
                desc: "All products are NAFDAC registered and sourced from WHO-GMP certified manufacturers."
              },
              {
                icon: <Truck className="text-brand-600" size={32} />,
                title: "Efficient Logistics",
                desc: "Temperature-controlled storage and a robust distribution network covering all 36 states."
              },
              {
                icon: <Users className="text-brand-600" size={32} />,
                title: "Dedicated Support",
                desc: "Personalized account management for pharmacies, hospitals, and sub-distributors."
              }
            ].map((item, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -8, shadow: "0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)" }}
                className="p-8 rounded-2xl bg-slate-50 border border-slate-100 hover:border-brand-200 transition-all cursor-default"
              >
                <div className="mb-6">{item.icon}</div>
                <h3 className="text-xl font-bold text-brand-900 mb-3">{item.title}</h3>
                <p className="text-slate-700 leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Category Preview */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
            <div>
              <h2 className="text-3xl font-bold text-brand-950 mb-4">Our Therapeutic Areas</h2>
              <p className="text-slate-700 max-w-xl">We import a wide range of essential medicines across various therapeutic categories.</p>
            </div>
            <Link to="/products" className="text-brand-600 font-semibold flex items-center gap-1 hover:gap-2 transition-all">
              View Full Catalogue <ChevronRight size={20} />
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {CATEGORIES.slice(0, 8).map((cat, i) => (
              <Link
                key={i}
                to={`/products?cat=${cat}`}
                className="group relative h-40 rounded-xl overflow-hidden bg-white border border-slate-200 p-6 flex flex-col justify-between hover:border-brand-300 hover:shadow-md transition-all"
              >
                <div className="w-10 h-10 bg-brand-50 rounded-lg flex items-center justify-center text-brand-600 group-hover:bg-brand-600 group-hover:text-white transition-colors">
                  <Activity size={20} />
                </div>
                <span className="font-bold text-slate-900 group-hover:text-brand-600 transition-colors">{cat}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-brand-900 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-brand-800 skew-x-12 translate-x-1/2"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-2xl">
            <h2 className="text-4xl font-bold mb-6">Ready to expand your pharmaceutical business?</h2>
            <p className="text-brand-100 text-lg mb-10 leading-relaxed">
              Join our network of over 200 successful distributors across Nigeria. Get access to premium products, marketing support, and reliable supply.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/distributor" className="bg-white text-brand-900 px-8 py-4 rounded-lg font-bold hover:bg-brand-50 transition-colors">
                Apply as a Distributor
              </Link>
              <Link to="/contact" className="border border-brand-400 text-white px-8 py-4 rounded-lg font-bold hover:bg-brand-800 transition-colors">
                Contact Sales
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
