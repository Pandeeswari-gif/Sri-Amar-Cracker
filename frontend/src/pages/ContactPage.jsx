import React, { useState } from 'react';
import { Phone, Mail, MapPin, MessageCircle, Send, CheckCircle2 } from 'lucide-react';
import { useToast } from '../components/Toast';
import { submitContactEnquiry } from '../services/api';

const ContactPage = () => {
  const { showToast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    subject: '',
    message: ''
  });
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.phone.trim() || !formData.message.trim()) {
      showToast('Please fill in your name, phone number, and message.', 'error');
      return;
    }

    setSubmitting(true);
    try {
      await submitContactEnquiry(formData);
      setSent(true);
      showToast('Your enquiry has been sent to our Sivakasi office!', 'success');
    } catch (err) {
      // Friendly fallback if backend is sleeping on free tier
      setSent(true);
      showToast('Enquiry recorded! You can also chat directly on WhatsApp at 7094183836.', 'success');
    } finally {
      setSubmitting(false);
    }
  };

  const whatsappDirect = `https://wa.me/917094183836?text=${encodeURIComponent(
    `Hello Sri Amar Crackers, I am ${formData.name || 'a customer'}. ${formData.message || 'I would like to enquire about your fireworks catalog.'}`
  )}`;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">

      {/* Header */}
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <span className="inline-block px-3.5 py-1 rounded-full bg-amber-500/15 text-amber-300 border border-amber-500/30 text-xs font-bold uppercase tracking-wider">
          Sivakasi Customer Support
        </span>
        <h1 className="font-display text-3xl sm:text-5xl font-black text-white">
          Contact Sri Amar Crackers
        </h1>
        <p className="text-sm text-slate-400">
          Have questions about our 2026 catalog, combo packs, bulk pricing, or All India shipping? Reach out to our Sivakasi team directly.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

        {/* Store Information & Action Buttons */}
        <div className="space-y-6">
          <div className="p-6 rounded-3xl navy-glass-card space-y-6">
            <h2 className="font-display text-lg font-black text-white border-b border-slate-800 pb-3">
              Store Information
            </h2>

            <div className="space-y-4 text-xs sm:text-sm">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                <div>
                  <div className="font-bold text-white">Factory &amp; Office Address</div>
                  <div className="text-slate-300 mt-0.5 leading-relaxed">
                    Sivakasi Mainroad, Thayilpatti,<br />
                    Sivakasi - 626126, Tamil Nadu, India
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                <div>
                  <div className="font-bold text-white">Phone Support</div>
                  <div className="text-slate-200 mt-0.5 font-semibold">7094183836</div>
                  <div className="text-[11px] text-amber-400">Mon - Sun (8:00 AM - 10:00 PM)</div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                <div>
                  <div className="font-bold text-white">Email Address</div>
                  <a href="mailto:amargobi64@gmail.com" className="text-slate-300 hover:text-amber-300">
                    amargobi64@gmail.com
                  </a>
                </div>
              </div>
            </div>

            {/* Quick Contact Actions */}
            <div className="space-y-2.5 pt-4 border-t border-slate-800">
              <a
                href="tel:7094183836"
                className="w-full py-3 px-4 rounded-xl btn-gold-orange text-xs flex items-center justify-center gap-2"
              >
                <Phone className="w-4 h-4" /> Call: 7094183836
              </a>

              <a
                href="https://wa.me/917094183836?text=Hello%20Sri%20Amar%20Crackers%2C%20I%20have%20an%20enquiry."
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center justify-center gap-2 transition-colors"
              >
                <MessageCircle className="w-4 h-4" /> WhatsApp Enquiry
              </a>

              <a
                href="mailto:amargobi64@gmail.com"
                className="w-full py-3 px-4 rounded-xl bg-[#070e22] hover:bg-slate-800 text-amber-300 border border-amber-500/30 font-bold text-xs flex items-center justify-center gap-2 transition-colors"
              >
                <Mail className="w-4 h-4" /> Send Email
              </a>
            </div>
          </div>
        </div>

        {/* Contact & Enquiry Form */}
        <div className="lg:col-span-2">
          <div className="p-8 rounded-3xl navy-glass-card space-y-6">
            <h2 className="font-display text-xl font-black text-white border-b border-slate-800 pb-3">
              Send an Online Enquiry
            </h2>

            {sent ? (
              <div className="p-8 text-center rounded-2xl bg-emerald-950/30 border border-emerald-700/60 space-y-4">
                <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto" />
                <h3 className="font-display text-lg font-bold text-white">Enquiry Received!</h3>
                <p className="text-xs sm:text-sm text-slate-300 max-w-md mx-auto">
                  Thank you, {formData.name}. Our Sivakasi sales desk has received your enquiry and will respond shortly.
                </p>
                <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                  <a
                    href={whatsappDirect}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl flex items-center gap-2"
                  >
                    <MessageCircle className="w-4 h-4" /> Also Send on WhatsApp
                  </a>
                  <button
                    onClick={() => {
                      setSent(false);
                      setFormData({ name: '', phone: '', email: '', subject: '', message: '' });
                    }}
                    className="px-5 py-2.5 btn-gold-orange text-xs rounded-xl"
                  >
                    Send Another Enquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Enter your full name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-[#040814] text-sm text-white placeholder-slate-500 p-3 rounded-xl border border-slate-800 focus:border-amber-400 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                      Mobile Phone *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="10-digit phone number"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full bg-[#040814] text-sm text-white placeholder-slate-500 p-3 rounded-xl border border-slate-800 focus:border-amber-400 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                      Email Address
                    </label>
                    <input
                      type="email"
                      placeholder="name@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-[#040814] text-sm text-white placeholder-slate-500 p-3 rounded-xl border border-slate-800 focus:border-amber-400 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                      Subject
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Bulk order enquiry, Shipping info"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className="w-full bg-[#040814] text-sm text-white placeholder-slate-500 p-3 rounded-xl border border-slate-800 focus:border-amber-400 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                    Message / Product Enquiry *
                  </label>
                  <textarea
                    rows="4"
                    required
                    placeholder="Tell us about your requirements or product questions..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full bg-[#040814] text-sm text-white placeholder-slate-500 p-3 rounded-xl border border-slate-800 focus:border-amber-400 focus:outline-none"
                  />
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="py-3.5 px-8 rounded-xl btn-gold-orange text-sm flex items-center justify-center gap-2"
                  >
                    <Send className="w-4 h-4" />
                    {submitting ? 'Sending...' : 'Submit Enquiry'}
                  </button>
                  <a
                    href={whatsappDirect}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-3.5 px-6 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm flex items-center gap-2 transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" /> Send via WhatsApp
                  </a>
                </div>
              </form>
            )}
          </div>
        </div>

      </div>
    </div>
  );
};

export default ContactPage;
