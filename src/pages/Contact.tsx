import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, ChevronRight, Loader2 } from 'lucide-react';
import { motion } from 'motion/react';
import { supabase } from '../lib/supabase';
import { trackEvent } from '../lib/analytics';

export const Contact = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    const formData = new FormData(e.currentTarget);
    const data = {
      name: formData.get('name') as string,
      email: formData.get('email') as string,
      subject: formData.get('subject') as string,
      message: formData.get('message') as string,
      type: 'contact',
    };

    try {
      const { error } = await supabase.from('inquiries').insert([data]);
      if (error) throw error;

      trackEvent({ event_type: 'form_submit', metadata: { form: 'contact' } });
      setSubmitted(true);
    } catch (err) {
      console.error('Submission error:', err);
      alert('Failed to send message. Please try again or contact us directly.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const branches = [
    {
      city: "Onitsha (Head Office)",
      address: "22 Palmer Street Fegge, Onitsha, Anambra State",
      phone: "08034229494",
      email: "Stmamanigltdhappy@gmail.com",
      hours: "Mon - Sat: 8:00 AM - 6:00 PM"
    }
  ];

  return (
    <div className="pt-32 pb-20 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-3 gap-12 mb-20">
          <div className="lg:col-span-1">
            <h1 className="text-4xl font-bold text-brand-950 mb-6">Contact Us</h1>
            <p className="text-slate-700 mb-8 leading-relaxed">
              Have questions about our products or distribution services? Our team is here to help you. Reach out to any of our branches nationwide.
            </p>

            <div className="space-y-6">
              <div className="flex items-center gap-4 p-4 bg-white rounded-xl border border-slate-200 shadow-sm">
                <div className="w-12 h-12 bg-brand-50 rounded-lg flex items-center justify-center text-brand-600">
                  <Phone size={24} />
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-400 uppercase">General Inquiries</div>
                  <div className="font-bold text-slate-900">08034229494</div>
                </div>
              </div>
              <div className="flex items-center gap-4 p-4 bg-white rounded-xl border border-slate-200 shadow-sm">
                <div className="w-12 h-12 bg-brand-50 rounded-lg flex items-center justify-center text-brand-600">
                  <Mail size={24} />
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-400 uppercase">Email Support</div>
                  <div className="font-bold text-slate-900">Stmamanigltdhappy@gmail.com</div>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-2 bg-white rounded-3xl shadow-xl border border-slate-100 p-8 lg:p-12">
            <h2 className="text-2xl font-bold text-slate-900 mb-8">Send us a Message</h2>

            {submitted ? (
              <div className="text-center py-12 bg-brand-50 rounded-2xl border border-brand-100">
                <div className="w-16 h-16 bg-brand-600 rounded-full flex items-center justify-center text-white mx-auto mb-6 shadow-lg shadow-brand-200">
                  <ChevronRight className="rotate-[-90deg]" size={32} />
                </div>
                <h3 className="text-2xl font-bold text-brand-950 mb-2">Message Sent!</h3>
                <p className="text-slate-600">Thank you for reaching out. Our team will get back to you shortly.</p>
                <button onClick={() => setSubmitted(false)} className="mt-8 text-brand-600 font-bold hover:underline">
                  Send another message
                </button>
              </div>
            ) : (
              <form className="space-y-6" onSubmit={handleSubmit}>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-500 uppercase">Full Name</label>
                    <input name="name" type="text" aria-label="Full Name" className="input-field" required />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-500 uppercase">Email Address</label>
                    <input name="email" type="email" aria-label="Email Address" className="input-field" required />
                  </div>
                </div>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-500 uppercase">Phone Number</label>
                    <input name="phone" type="tel" aria-label="Phone Number" className="input-field" required />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-500 uppercase">Subject</label>
                    <select name="subject" className="input-field">
                      <option>Product Inquiry</option>
                      <option>Distribution Partnership</option>
                      <option>Quality & Compliance</option>
                      <option>Other</option>
                    </select>
                  </div>
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-500 uppercase">Your Message</label>
                  <textarea name="message" aria-label="Your Message" className="input-field min-h-[150px]" required></textarea>
                </div>
                <button type="submit" disabled={isSubmitting} className="btn-primary w-full py-4 flex items-center justify-center gap-3">
                  {isSubmitting ? (
                    <>
                      <Loader2 className="animate-spin" size={20} /> Sending...
                    </>
                  ) : 'Send Message'}
                </button>
              </form>
            )}
          </div>
        </div>

        <div className="mb-12">
          <h2 className="text-3xl font-bold text-brand-950 mb-8">Our Branches</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {branches.map((branch, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -5 }}
                className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all"
              >
                <h3 className="text-lg font-bold text-brand-900 mb-4">{branch.city}</h3>
                <div className="space-y-4 text-sm text-slate-700">
                  <div className="flex gap-3">
                    <MapPin size={18} className="text-brand-500 shrink-0" />
                    <span>{branch.address}</span>
                  </div>
                  <div className="flex gap-3">
                    <Phone size={18} className="text-brand-500 shrink-0" />
                    <span>{branch.phone}</span>
                  </div>
                  <div className="flex gap-3">
                    <Mail size={18} className="text-brand-500 shrink-0" />
                    <span className="break-all">{branch.email}</span>
                  </div>
                  <div className="flex gap-3">
                    <Clock size={18} className="text-brand-500 shrink-0" />
                    <span>{branch.hours}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="h-[450px] bg-slate-200 rounded-3xl overflow-hidden relative border border-slate-300 shadow-inner">
          <iframe
            src="https://maps.google.com/maps?q=22%20Palmer%20Street%20Fegge,%20Onitsha&t=&z=16&ie=UTF8&iwloc=&output=embed"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen={true}
            loading="lazy"
            title="St. Mama Onitsha Head Office"
            referrerPolicy="no-referrer-when-downgrade"
            className="grayscale hover:grayscale-0 transition-all duration-700"
          ></iframe>
        </div>
      </div>
    </div>
  );
};
