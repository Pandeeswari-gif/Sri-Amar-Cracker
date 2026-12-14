import React, { useState, useEffect } from 'react';
import { ArrowUp, MessageCircle } from 'lucide-react';

const FloatingActions = () => {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowTop(window.scrollY > 320);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="fixed bottom-5 left-5 z-40 flex items-center gap-3">
      {/* Back to Top Button */}
      {showTop && (
        <button
          onClick={scrollToTop}
          aria-label="Back to top"
          title="Back to top"
          className="w-11 h-11 rounded-full bg-[#0a162e]/95 hover:bg-amber-500 text-amber-400 hover:text-slate-950 border border-amber-400/50 shadow-xl shadow-black/50 backdrop-blur-md flex items-center justify-center transition-all duration-300 hover:-translate-y-0.5"
        >
          <ArrowUp className="w-5 h-5" />
        </button>
      )}

      {/* Floating WhatsApp Quick Enquiry Button */}
      <a
        href="https://wa.me/917094183836?text=Hello%20Sri%20Amar%20Crackers%2C%20I%20would%20like%20to%20enquire%20about%20firecrackers."
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp Enquiry"
        title="Enquire on WhatsApp: 7094183836"
        className="flex items-center gap-2 px-4 py-2.5 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-xl shadow-black/50 border border-emerald-400/40 transition-all duration-300 hover:-translate-y-0.5"
      >
        <MessageCircle className="w-4 h-4 shrink-0" />
        <span className="hidden sm:inline">WhatsApp Enquiry</span>
      </a>
    </div>
  );
};

export default FloatingActions;
