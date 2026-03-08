import React, { useState } from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, Building2, Truck, ShieldCheck, Info, Loader2 } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { trackEvent } from '../lib/analytics';

export const Distributor = () => {
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const [formData, setFormData] = useState({
    company_name: '',
    rc_number: '',
    business_address: '',
    state: 'Anambra',
    years_in_business: '',
    full_name: '',
    email: '',
    phone: '',
    tin_number: '',
    warehouse_capacity: ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (step === 1) {
      setStep(2);
      window.scrollTo(0, 0);
      return;
    }

    setIsSubmitting(true);
    try {
      const { error } = await supabase.from('distributor_applications').insert([
        {
          full_name: formData.full_name,
          email: formData.email,
          phone: formData.phone,
          company_name: formData.company_name,
          tin_number: formData.tin_number || null,
          warehouse_capacity: formData.warehouse_capacity || null,
        }
      ]);

      if (error) throw error;

      trackEvent({ event_type: 'form_submit', metadata: { form: 'distributor' } });
      setSubmitted(true);
    } catch (err) {
      console.error('Submission error:', err);
      alert('Failed to submit application. Please try again or contact us directly.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="pt-32 pb-20 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <div>
            <h1 className="text-4xl font-bold text-brand-950 mb-6">Become a Distributor</h1>
            <p className="text-lg text-slate-700 mb-10 leading-relaxed">
              Join Nigeria's fastest-growing pharmaceutical distribution network. We partner with licensed pharmacies and wholesale distributors to ensure essential medicines reach every corner of the country.
            </p>

            <div className="space-y-8 mb-12">
              {[
                {
                  icon: <Building2 className="text-brand-600" />,
                  title: "Business Growth",
                  desc: "Access a diverse portfolio of high-demand pharmaceutical products with competitive margins."
                },
                {
                  icon: <Truck className="text-brand-600" />,
                  title: "Logistics Support",
                  desc: "Priority delivery and supply chain management assistance for your warehouse."
                },
                {
                  icon: <ShieldCheck className="text-brand-600" />,
                  title: "Marketing Materials",
                  desc: "Get professional brochures, product displays, and digital marketing assets."
                }
              ].map((item, i) => (
                <div key={i} className="flex gap-6">
                  <div className="w-12 h-12 bg-white rounded-xl shadow-sm border border-slate-100 flex items-center justify-center shrink-0">
                    {item.icon}
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 mb-1">{item.title}</h3>
                    <p className="text-slate-700 text-sm">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-brand-900 text-white p-8 rounded-2xl shadow-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-brand-800 rounded-full -translate-y-1/2 translate-x-1/2 opacity-50"></div>
              <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                <Info size={20} className="text-brand-400" />
                Minimum Requirements
              </h3>
              <ul className="space-y-3 text-sm text-brand-100">
                <li className="flex items-center gap-2"><CheckCircle2 size={16} className="text-brand-400" /> Valid PCN (Pharmacists Council of Nigeria) License</li>
                <li className="flex items-center gap-2"><CheckCircle2 size={16} className="text-brand-400" /> Corporate Affairs Commission (CAC) Registration</li>
                <li className="flex items-center gap-2"><CheckCircle2 size={16} className="text-brand-400" /> Minimum Warehouse Storage Capacity (Optional)</li>
                <li className="flex items-center gap-2"><CheckCircle2 size={16} className="text-brand-400" /> Tax Identification Number (TIN) (Optional)</li>
              </ul>
            </div>
          </div>

          <div className="bg-white rounded-3xl shadow-xl border border-slate-100 overflow-hidden">
            <div className="bg-slate-50 p-8 border-b border-slate-100">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-slate-900">Application Form</h2>
                <span className="text-xs font-bold text-brand-600 bg-brand-50 px-3 py-1 rounded-full uppercase tracking-wider">
                  {submitted ? 'COMPLETED' : `Step ${step} of 2`}
                </span>
              </div>
              <div className="flex gap-2">
                <div className={`h-1.5 flex-1 rounded-full transition-all duration-500 ${step >= 1 || submitted ? 'bg-brand-600' : 'bg-slate-200'}`}></div>
                <div className={`h-1.5 flex-1 rounded-full transition-all duration-500 ${step >= 2 || submitted ? 'bg-brand-600' : 'bg-slate-200'}`}></div>
              </div>
            </div>

            {submitted ? (
              <div className="p-12 text-center">
                <div className="w-20 h-20 bg-brand-100 text-brand-600 rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckCircle2 size={40} />
                </div>
                <h3 className="text-3xl font-bold text-slate-900 mb-4">Application Received!</h3>
                <p className="text-slate-600 mb-8 leading-relaxed">
                  Thank you for your interest in partnering with St. Mama Nig. Ltd. Our distribution management team will review your application and contact you within 3-5 business days.
                </p>
                <button
                  onClick={() => { setSubmitted(false); setStep(1); }}
                  className="btn-secondary px-8 py-3"
                >
                  Start New Application
                </button>
              </div>
            ) : (
              <form className="p-8 space-y-6" onSubmit={handleSubmit}>
                {step === 1 ? (
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="space-y-6"
                  >
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-xs font-bold text-slate-500 uppercase">Company Name</label>
                        <input
                          type="text"
                          className="input-field"
                          required
                          value={formData.company_name}
                          onChange={(e) => setFormData({ ...formData, company_name: e.target.value })}
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-xs font-bold text-slate-500 uppercase">RC Number</label>
                        <input
                          type="text"
                          className="input-field"
                          required
                          value={formData.rc_number}
                          onChange={(e) => setFormData({ ...formData, rc_number: e.target.value })}
                        />
                      </div>
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs font-bold text-slate-500 uppercase">Business Address</label>
                      <input
                        type="text"
                        className="input-field"
                        required
                        value={formData.business_address}
                        onChange={(e) => setFormData({ ...formData, business_address: e.target.value })}
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-xs font-bold text-slate-500 uppercase">State</label>
                        <select
                          className="input-field"
                          value={formData.state}
                          onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                        >
                          <option>Anambra</option>
                          <option>Lagos</option>
                          <option>Abuja (FCT)</option>
                          <option>Kano</option>
                          <option>Rivers</option>
                          <option>Oyo</option>
                        </select>
                      </div>
                      <div className="space-y-1">
                        <label className="text-xs font-bold text-slate-500 uppercase">Years in Business</label>
                        <input
                          type="number"
                          className="input-field"
                          required
                          value={formData.years_in_business}
                          onChange={(e) => setFormData({ ...formData, years_in_business: e.target.value })}
                        />
                      </div>
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs font-bold text-slate-500 uppercase">Contact Person Name</label>
                      <input
                        type="text"
                        className="input-field"
                        required
                        value={formData.full_name}
                        onChange={(e) => setFormData({ ...formData, full_name: e.target.value })}
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-xs font-bold text-slate-500 uppercase">Email</label>
                        <input
                          type="email"
                          className="input-field"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-xs font-bold text-slate-500 uppercase">Phone Number</label>
                        <input
                          type="tel"
                          className="input-field"
                          required
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        />
                      </div>
                    </div>
                    <button type="submit" className="btn-primary w-full py-4">
                      Next Step
                    </button>
                  </motion.div>
                ) : (
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="space-y-6"
                  >
                    <div className="p-6 bg-brand-50 rounded-2xl border border-brand-100 mb-8">
                      <h4 className="font-bold text-brand-900 mb-2 flex items-center gap-2">
                        <CheckCircle2 size={18} />
                        Final Details
                      </h4>
                      <p className="text-xs text-brand-700">Please provide your tax information to complete the registration.</p>
                    </div>

                    <div className="space-y-4">
                      <div className="space-y-1">
                        <label className="text-xs font-bold text-slate-500 uppercase">TIN Number (Optional)</label>
                        <input
                          type="text"
                          className="input-field"
                          placeholder="Tax Identification Number"
                          value={formData.tin_number}
                          onChange={(e) => setFormData({ ...formData, tin_number: e.target.value })}
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-xs font-bold text-slate-500 uppercase">Warehouse Capacity (Optional)</label>
                        <input
                          type="text"
                          className="input-field"
                          placeholder="e.g. 5000 sq ft"
                          value={formData.warehouse_capacity}
                          onChange={(e) => setFormData({ ...formData, warehouse_capacity: e.target.value })}
                        />
                      </div>
                    </div>

                    <div className="pt-6 flex gap-4">
                      <button type="button" onClick={() => setStep(1)} className="btn-secondary flex-1 py-4">
                        Back
                      </button>
                      <button type="submit" disabled={isSubmitting} className="btn-primary flex-[2] py-4 flex items-center justify-center gap-3">
                        {isSubmitting ? (
                          <>
                            <Loader2 className="animate-spin" size={20} /> Submitting...
                          </>
                        ) : 'Submit Application'}
                      </button>
                    </div>
                  </motion.div>
                )}
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
