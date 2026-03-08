import React from 'react';
import { Gavel, ShieldCheck, ClipboardCheck, BookOpen, UserCheck, Search } from 'lucide-react';
import { motion } from 'motion/react';

export const Regulatory = () => {
    return (
        <div className="pt-32 pb-20 bg-white min-h-screen">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-slate-50 p-8 lg:p-12 rounded-3xl border border-slate-100 shadow-sm"
                >
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-100 text-brand-700 text-xs font-bold uppercase tracking-wider mb-6">
                        <Gavel size={14} />
                        Strict Compliance Support
                    </div>
                    <h1 className="text-4xl font-bold text-brand-950 mb-6">Regulatory Compliance</h1>
                    <p className="text-lg text-slate-700 mb-10 leading-relaxed">
                        St. Mama Nig. Ltd. operates under the strict oversight of several national regulatory bodies. Our commitment to compliance ensures that every drug in our distribution network meets safety and efficacy benchmarks.
                    </p>

                    <div className="grid md:grid-cols-2 gap-8 mb-16">
                        {[
                            {
                                icon: <ShieldCheck className="text-brand-600" />,
                                title: "NAFDAC Approval",
                                desc: "All products we import are registered and approved by the National Agency for Food and Drug Administration and Control (NAFDAC)."
                            },
                            {
                                icon: <ClipboardCheck className="text-brand-600" />,
                                title: "PCN Licensing",
                                desc: "Our facilities and professional staff are licensed by the Pharmacy Council of Nigeria (PCN)."
                            },
                            {
                                icon: <BookOpen className="text-brand-600" />,
                                title: "Pharmacovigilance",
                                desc: "We maintain active systems for monitoring and reporting medication safety issues to national regulators."
                            },
                            {
                                icon: <UserCheck className="text-brand-600" />,
                                title: "Ethical Marketing",
                                desc: "Our engagement with healthcare providers follows international standards for the ethical promotion of medicinal products."
                            }
                        ].map((item, i) => (
                            <div key={i} className="bg-white p-6 rounded-2xl border border-slate-200">
                                <div className="w-10 h-10 bg-brand-50 rounded-lg flex items-center justify-center mb-4">
                                    {item.icon}
                                </div>
                                <h3 className="text-lg font-bold text-brand-900 mb-2">{item.title}</h3>
                                <p className="text-sm text-slate-600 leading-relaxed">{item.desc}</p>
                            </div>
                        ))}
                    </div>

                    <div className="bg-brand-950 text-white p-8 lg:p-10 rounded-2xl relative overflow-hidden">
                        <div className="absolute top-0 right-0 p-8 opacity-10">
                            <ClipboardCheck size={120} />
                        </div>
                        <div className="relative z-10">
                            <h2 className="text-2xl font-bold mb-4">Verification Search</h2>
                            <p className="text-brand-200 mb-8 max-w-2xl">
                                We encourage all our partners to verify product registration numbers via the official NAFDAC Greenbook or PCN registered premises list.
                            </p>
                            <div className="flex flex-wrap gap-4">
                                <a href="https://nafdac.gov.ng" target="_blank" rel="noopener noreferrer" className="btn-primary flex items-center gap-2 text-sm">
                                    Visit NAFDAC Portal <Search size={16} />
                                </a>
                                <a href="https://pcn.gov.ng" target="_blank" rel="noopener noreferrer" className="btn-secondary !bg-white/10 !border-white/20 !text-white flex items-center gap-2 text-sm">
                                    Visit PCN Portal <Search size={16} />
                                </a>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};
