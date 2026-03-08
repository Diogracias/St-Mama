import React from 'react';
import { Shield, Lock, Eye, FileText, Globe, Bell } from 'lucide-react';
import { motion } from 'motion/react';

export const PrivacyPolicy = () => {
    return (
        <div className="pt-32 pb-20 bg-white min-h-screen">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-slate-50 p-8 lg:p-12 rounded-3xl border border-slate-100 shadow-sm"
                >
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-100 text-brand-700 text-xs font-bold uppercase tracking-wider mb-6">
                        <Lock size={14} />
                        Your Privacy Matters
                    </div>
                    <h1 className="text-4xl font-bold text-brand-950 mb-6">Privacy Policy</h1>
                    <p className="text-sm text-slate-500 mb-10 italic">Last Updated: March 6, 2026</p>

                    <div className="space-y-10 prose prose-slate max-w-none">
                        <section>
                            <h2 className="text-2xl font-bold text-slate-900 flex items-center gap-3 mb-4">
                                <Eye className="text-brand-600" size={24} />
                                1. Information We Collect
                            </h2>
                            <p className="text-slate-700 leading-relaxed">
                                St. Mama Nig. Ltd. ("we", "us", or "our") is committed to protecting your privacy. We collect information you provide directly to us through our website, including:
                            </p>
                            <ul className="list-disc pl-6 text-slate-700 space-y-2 mt-4">
                                <li>Professional contact details (Name, Email, Phone Number).</li>
                                <li>Business registration information for distributor applications.</li>
                                <li>Inquiry details regarding our pharmaceutical products.</li>
                                <li>Usage data collected automatically via cookies and similar technologies.</li>
                            </ul>
                        </section>

                        <section>
                            <h2 className="text-2xl font-bold text-slate-900 flex items-center gap-3 mb-4">
                                <Shield className="text-brand-600" size={24} />
                                2. How We Use Your Information
                            </h2>
                            <p className="text-slate-700 leading-relaxed">
                                We use the information we collect to:
                            </p>
                            <ul className="list-disc pl-6 text-slate-700 space-y-2 mt-4">
                                <li>Process and verify distributor applications.</li>
                                <li>Respond to product inquiries and price requests.</li>
                                <li>Send pharmaceutical updates and regulatory notifications.</li>
                                <li>Improve our website performance and user experience.</li>
                            </ul>
                        </section>

                        <section>
                            <h2 className="text-2xl font-bold text-slate-900 flex items-center gap-3 mb-4">
                                <Globe className="text-brand-600" size={24} />
                                3. Data Security
                            </h2>
                            <p className="text-slate-700 leading-relaxed">
                                We implement strict technical and organizational security measures to protect your professional and business data. Access to pharmaceutical inquiry data is restricted to authorized personnel who need the information to serve you.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-bold text-slate-900 flex items-center gap-3 mb-4">
                                <Bell className="text-brand-600" size={24} />
                                4. Your Rights
                            </h2>
                            <p className="text-slate-700 leading-relaxed">
                                You have the right to request access to, correction of, or deletion of your professional information stored in our systems. Please contact our data privacy officer at Stmamanigltdhappy@gmail.com for any requests.
                            </p>
                        </section>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};
