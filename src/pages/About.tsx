import React from 'react';
import { motion } from 'motion/react';
import { Target, Eye, Users, History, Award, ShieldCheck } from 'lucide-react';

export const About = () => {
  return (
    <div className="pt-32 pb-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Story Section */}
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-24">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h1 className="text-4xl lg:text-5xl font-bold text-brand-950 mb-6">Our Story</h1>
            <p className="text-lg text-slate-700 mb-6 leading-relaxed">
              St. Mama Nig. Ltd began with a simple yet powerful vision: to ensure that every Nigerian has access to high-quality, authentic, and affordable pharmaceutical products.
            </p>
            <p className="text-lg text-slate-700 mb-8 leading-relaxed">
              What started as a small local distributor has grown into a leading nationwide importer and supply chain partner. Today, we serve thousands of pharmacies, clinics, and hospitals across all 36 states of Nigeria, backed by a robust logistics network and a commitment to excellence.
            </p>
            <div className="grid grid-cols-2 gap-6">
              <div className="p-4 bg-brand-50 rounded-xl border border-brand-100">
                <div className="text-3xl font-bold text-brand-600 mb-1">15+</div>
                <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">Years of Excellence</div>
              </div>
              <div className="p-4 bg-brand-50 rounded-xl border border-brand-100">
                <div className="text-3xl font-bold text-brand-600 mb-1">200+</div>
                <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">Distributor Partners</div>
              </div>
            </div>
          </motion.div>
          <div className="relative">
            <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl bg-white p-12 flex items-center justify-center">
              <img
                src="/logo.jpg"
                alt="St. Mama Logo"
                className="w-full h-auto object-contain"
              />
            </div>
            <div className="absolute -bottom-8 -right-8 bg-white p-8 rounded-2xl shadow-xl border border-slate-100 hidden md:block">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-brand-600 rounded-full flex items-center justify-center text-white">
                  <Award size={24} />
                </div>
                <div>
                  <div className="font-bold text-slate-900">Certified Importer</div>
                  <div className="text-sm text-slate-500">NAFDAC Registered</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Mission & Vision */}
        <div className="grid md:grid-cols-2 gap-8 mb-24">
          <motion.div
            whileHover={{ y: -5 }}
            className="p-10 bg-slate-950 text-white rounded-3xl relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2"></div>
            <Target className="text-brand-400 mb-6" size={40} />
            <h2 className="text-3xl font-bold mb-4">Our Mission</h2>
            <p className="text-slate-300 leading-relaxed">
              To improve the quality of life in Nigeria by providing reliable access to essential, high-quality pharmaceutical products through an efficient and ethical distribution network.
            </p>
          </motion.div>
          <motion.div
            whileHover={{ y: -5 }}
            className="p-10 bg-brand-600 text-white rounded-3xl relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2"></div>
            <Eye className="text-brand-200 mb-6" size={40} />
            <h2 className="text-3xl font-bold mb-4">Our Vision</h2>
            <p className="text-brand-100 leading-relaxed">
              To be the most trusted and preferred pharmaceutical distribution partner in West Africa, recognized for our integrity, innovation, and commitment to public health.
            </p>
          </motion.div>
        </div>

        {/* Core Values */}
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-brand-950 mb-4">Our Core Values</h2>
          <p className="text-slate-700 max-w-2xl mx-auto">These principles guide every decision we make and every partnership we build.</p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-24">
          {[
            { icon: <ShieldCheck size={32} />, title: "Integrity", desc: "Unwavering commitment to ethical business practices." },
            { icon: <Award size={32} />, title: "Quality", desc: "No compromise on the safety and efficacy of our products." },
            { icon: <Users size={32} />, title: "Partnership", desc: "Growing together with our distributors and clients." },
            { icon: <History size={32} />, title: "Reliability", desc: "Consistent supply and dependable logistics nationwide." }
          ].map((value, i) => (
            <div key={i} className="text-center p-6">
              <div className="w-16 h-16 bg-brand-50 text-brand-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
                {value.icon}
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">{value.title}</h3>
              <p className="text-slate-700 text-sm">{value.desc}</p>
            </div>
          ))}
        </div>

        {/* Team Section Placeholder */}
        <div className="bg-slate-50 rounded-3xl p-12 lg:p-20 text-center">
          <h2 className="text-3xl font-bold text-brand-950 mb-6">Led by Experts</h2>
          <p className="text-slate-700 max-w-3xl mx-auto mb-12">
            Our leadership team combines decades of experience in pharmacy, logistics, and international trade to navigate the complexities of the Nigerian healthcare market.
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                <div className="w-24 h-24 bg-slate-200 rounded-full mx-auto mb-6 overflow-hidden">
                  <img src="/executive-portrait.png" alt="Team Member" className="w-full h-full object-cover" />
                </div>
                <h4 className="font-bold text-slate-900">Executive Director</h4>
                <p className="text-xs text-brand-600 font-bold uppercase tracking-wider mb-4">Management</p>
                <p className="text-sm text-slate-700">Expert in pharmaceutical supply chain with 20+ years experience.</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div >
  );
};
