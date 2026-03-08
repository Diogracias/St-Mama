import React from 'react';
import { ShieldCheck, Award, CheckCircle2, FlaskConical, ClipboardCheck, Globe, Truck } from 'lucide-react';
import { motion } from 'motion/react';

export const Quality = () => {
  return (
    <div className="pt-32 pb-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-100 text-brand-700 text-xs font-bold uppercase tracking-wider mb-6">
            <ShieldCheck size={14} />
            Patient Safety First
          </div>
          <h1 className="text-4xl lg:text-5xl font-bold text-brand-950 mb-6">Quality & Compliance</h1>
          <p className="text-lg text-slate-700 leading-relaxed">
            At St. Mama Nig. Ltd, quality is not just a requirement—it's our core commitment. We adhere to stringent international and local regulatory standards to ensure every medicine we distribute is safe, effective, and of the highest quality.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {[
            {
              icon: <Award className="text-brand-600" size={32} />,
              title: "NAFDAC Compliance",
              desc: "All our imported products undergo rigorous testing and registration with the National Agency for Food and Drug Administration and Control (NAFDAC)."
            },
            {
              icon: <FlaskConical className="text-brand-600" size={32} />,
              title: "WHO-GMP Standards",
              desc: "We only partner with manufacturers who strictly follow World Health Organization Good Manufacturing Practices (WHO-GMP)."
            },
            {
              icon: <ClipboardCheck className="text-brand-600" size={32} />,
              title: "Batch Verification",
              desc: "Every shipment is verified for batch consistency, expiration dates, and physical integrity before entering our distribution network."
            },
            {
              icon: <Truck className="text-brand-600" size={32} />,
              title: "Cold Chain Management",
              desc: "Specialized temperature-controlled storage and transport for heat-sensitive medications to maintain potency."
            },
            {
              icon: <Globe className="text-brand-600" size={32} />,
              title: "Pharmacovigilance",
              desc: "Active monitoring and reporting systems for adverse drug reactions to ensure ongoing patient safety."
            },
            {
              icon: <ShieldCheck className="text-brand-600" size={32} />,
              title: "Anti-Counterfeit",
              desc: "Implementation of Mobile Authentication Service (MAS) codes and secure packaging to prevent counterfeiting."
            }
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-8 rounded-2xl bg-slate-50 border border-slate-100"
            >
              <div className="mb-6">{item.icon}</div>
              <h3 className="text-xl font-bold text-brand-900 mb-3">{item.title}</h3>
              <p className="text-slate-700 text-sm leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>

        <div className="bg-brand-950 rounded-3xl overflow-hidden relative">
          <div className="absolute inset-0 opacity-20">
            <img
              src="/quality-lab.png"
              alt="Laboratory"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="relative z-10 p-8 lg:p-16 flex flex-col lg:flex-row items-center gap-12">
            <div className="flex-1">
              <h2 className="text-3xl font-bold text-white mb-6">Our Regulatory Partners</h2>
              <p className="text-brand-200 mb-8 leading-relaxed">
                We work closely with national and international bodies to maintain the integrity of the Nigerian pharmaceutical market.
              </p>
              <div className="grid grid-cols-2 gap-6">
                <div className="bg-white/10 backdrop-blur-md p-6 rounded-xl border border-white/20">
                  <div className="font-bold text-white mb-1">NAFDAC</div>
                  <div className="text-xs text-brand-300 uppercase tracking-wider">Primary Regulator</div>
                </div>
                <div className="bg-white/10 backdrop-blur-md p-6 rounded-xl border border-white/20">
                  <div className="font-bold text-white mb-1">PCN</div>
                  <div className="text-xs text-brand-300 uppercase tracking-wider">Professional Body</div>
                </div>
              </div>
            </div>
            <div className="lg:w-1/3">
              <div className="bg-white p-8 rounded-2xl shadow-2xl">
                <h4 className="text-brand-900 font-bold mb-4">Quality Policy</h4>
                <ul className="space-y-4">
                  {[
                    "Zero tolerance for substandard drugs",
                    "Continuous staff training",
                    "Ethical marketing practices",
                    "Transparent supply chain"
                  ].map((text, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm text-slate-700">
                      <CheckCircle2 size={18} className="text-brand-600 shrink-0" />
                      {text}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
