import React from 'react';
import { Scale, FileText, AlertCircle, CheckCircle2, Truck, Briefcase } from 'lucide-react';
import { motion } from 'motion/react';

export const TermsOfService = () => {
    return (
        <div className="pt-32 pb-20 bg-white min-h-screen">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-slate-50 p-8 lg:p-12 rounded-3xl border border-slate-100 shadow-sm"
                >
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-100 text-brand-700 text-xs font-bold uppercase tracking-wider mb-6">
                        <Scale size={14} />
                        Operating with Integrity
                    </div>
                    <h1 className="text-4xl font-bold text-brand-950 mb-6">Terms of Service</h1>
                    <p className="text-sm text-slate-500 mb-10 italic">Last Updated: March 6, 2026</p>

                    <div className="space-y-10 prose prose-slate max-w-none">
                        <section>
                            <h2 className="text-2xl font-bold text-slate-900 flex items-center gap-3 mb-4">
                                <FileText className="text-brand-600" size={24} />
                                1. Acceptance of Terms
                            </h2>
                            <p className="text-slate-700 leading-relaxed">
                                By accessing and using the St. Mama Nig. Ltd. website and services, you agree to be bound by these Terms of Service, all applicable laws, and regulations governing the pharmaceutical industry in Nigeria.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-bold text-slate-900 flex items-center gap-3 mb-4">
                                <Briefcase className="text-brand-600" size={24} />
                                2. B2B Relationship
                            </h2>
                            <p className="text-slate-700 leading-relaxed">
                                This website is a B2B platform designed for healthcare professionals, pharmacies, clinics, and authorized distributors. Our services are not intended for individual retail drug purchases by the general public.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-bold text-slate-900 flex items-center gap-3 mb-4">
                                <Truck className="text-brand-600" size={24} />
                                3. Distribution & Supply
                            </h2>
                            <p className="text-slate-700 leading-relaxed">
                                Supply of pharmaceutical products is subject to verification of professional licenses (PCN, etc.) and availability. We reserve the right to limit quantities or refuse service to any entity that does not meet the regulatory criteria defined by NAFDAC or the Pharmacy Council of Nigeria.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-bold text-slate-900 flex items-center gap-3 mb-4">
                                <AlertCircle className="text-brand-600" size={24} />
                                4. Liability Disclaimer
                            </h2>
                            <p className="text-slate-700 leading-relaxed">
                                While we strive for accuracy, pharmaceutical information on this site is for professional reference only. It does not constitute medical advice. Actual product packaging and materials should be consulted before use.
                            </p>
                        </section>

                        <section className="bg-white border-l-4 border-brand-500 p-6 rounded-r-xl">
                            <h3 className="text-lg font-bold text-slate-900 mb-2">Governing Law</h3>
                            <p className="text-slate-600 text-sm">
                                These terms are governed by and construed in accordance with the laws of the Federal Republic of Nigeria.
                            </p>
                        </section>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};
