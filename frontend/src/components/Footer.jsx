import React from 'react';
import { Link } from 'react-router-dom';
import {
  Sparkles,
  Phone,
  Mail,
  MapPin,
  MessageCircle,
  Globe,
  Share2
} from 'lucide-react';
import { useToast } from './Toast';

const Footer = () => {
  const { showToast } = useToast();

  const handleShareStore = async () => {
    const shareUrl = window.location.origin;
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Sri Amar Crackers — Celebrate Every Moment with Brighter Joy!',
          text: 'Check out Sri Amar Crackers for quality Sivakasi fireworks, 50% special offer, and All India delivery!',
          url: shareUrl
        });
      } catch (e) {
        // User cancelled share
      }
    } else {
      navigator.clipboard.writeText(shareUrl);
      showToast('Store link copied to clipboard!', 'info');
    }
  };

  return (
    <footer className="bg-[#030610] border-t border-amber-500/20 text-slate-300 pt-14 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-slate-800/80">

          {/* Brand Column */}
          <div className="space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-amber-400 to-orange-600 flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-slate-950 stroke-[2.5]" />
              </div>
              <span className="font-display text-xl font-black text-white tracking-wide uppercase">
                Sri Amar Crackers
              </span>
            </div>
            <p className="text-xs font-bold text-amber-400 tracking-wider uppercase">
              Celebrate Every Moment with Brighter Joy!
            </p>
            <p className="text-xs text-slate-400 leading-relaxed">
              Sivakasi — The Crackers Capital of India. Delivering quality sparklers, fountains, aerial shots, sound crackers, and combo packs across India with factory-direct 50% special offer rates.
            </p>

            {/* Working Social & Direct Action Links */}
            <div className="flex items-center gap-2.5 pt-2">
              <a
                href="https://wa.me/917094183836?text=Hello%20Sri%20Amar%20Crackers%2C%20I%20would%20like%20to%20enquire%20about%20crackers."
                target="_blank"
                rel="noopener noreferrer"
                title="WhatsApp"
                aria-label="WhatsApp"
                className="w-9 h-9 rounded-xl bg-[#0b1633] border border-slate-700 hover:border-emerald-400 hover:text-emerald-400 flex items-center justify-center transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
              <a
                href="tel:7094183836"
                title="Call 7094183836"
                aria-label="Call phone"
                className="w-9 h-9 rounded-xl bg-[#0b1633] border border-slate-700 hover:border-amber-400 hover:text-amber-400 flex items-center justify-center transition-colors"
              >
                <Phone className="w-4 h-4" />
              </a>
              <a
                href="mailto:amargobi64@gmail.com"
                title="Email amargobi64@gmail.com"
                aria-label="Send email"
                className="w-9 h-9 rounded-xl bg-[#0b1633] border border-slate-700 hover:border-orange-400 hover:text-orange-400 flex items-center justify-center transition-colors"
              >
                <Mail className="w-4 h-4" />
              </a>
              <a
                href="https://maps.google.com/?q=Thayilpatti,Sivakasi,626126"
                target="_blank"
                rel="noopener noreferrer"
                title="Find us on Google Maps"
                aria-label="Location map"
                className="w-9 h-9 rounded-xl bg-[#0b1633] border border-slate-700 hover:border-amber-400 hover:text-amber-400 flex items-center justify-center transition-colors"
              >
                <MapPin className="w-4 h-4" />
              </a>
              <button
                onClick={handleShareStore}
                title="Share Store Link"
                aria-label="Share website"
                className="w-9 h-9 rounded-xl bg-[#0b1633] border border-slate-700 hover:border-amber-400 hover:text-amber-400 flex items-center justify-center transition-colors"
              >
                <Share2 className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-xs font-bold text-amber-400 uppercase tracking-widest">
              Quick Navigation
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/shop" className="text-slate-300 hover:text-amber-300 transition-colors flex items-center gap-2">
                  <span className="text-amber-500">→</span> All 117 Products
                </Link>
              </li>
              <li>
                <Link to="/combos" className="text-slate-300 hover:text-amber-300 transition-colors flex items-center gap-2">
                  <span className="text-amber-500">→</span> 50% Combo Packs
                </Link>
              </li>
              <li>
                <Link to="/categories" className="text-slate-300 hover:text-amber-300 transition-colors flex items-center gap-2">
                  <span className="text-amber-500">→</span> Product Categories
                </Link>
              </li>
              <li>
                <Link to="/track" className="text-slate-300 hover:text-amber-300 transition-colors flex items-center gap-2">
                  <span className="text-amber-500">→</span> Track Your Order
                </Link>
              </li>
              <li>
                <Link to="/safety" className="text-slate-300 hover:text-amber-300 transition-colors flex items-center gap-2">
                  <span className="text-amber-500">→</span> Safety Guidelines
                </Link>
              </li>
              <li>
                <Link to="/faq" className="text-slate-300 hover:text-amber-300 transition-colors flex items-center gap-2">
                  <span className="text-amber-500">→</span> Ordering FAQs
                </Link>
              </li>
            </ul>
          </div>

          {/* Popular Categories */}
          <div className="space-y-4">
            <h3 className="text-xs font-bold text-amber-400 uppercase tracking-widest">
              Popular Categories
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li>
                <Link to="/shop?category=one-sound-crackers" className="hover:text-white transition-colors">
                  • One Sound Crackers
                </Link>
              </li>
              <li>
                <Link to="/shop?category=sparklers" className="hover:text-white transition-colors">
                  • Electric & Colour Sparklers
                </Link>
              </li>
              <li>
                <Link to="/shop?category=ground-chakkar" className="hover:text-white transition-colors">
                  • Ground Spinners & Wheels
                </Link>
              </li>
              <li>
                <Link to="/shop?category=flower-pots" className="hover:text-white transition-colors">
                  • Flower Pots & Fountains
                </Link>
              </li>
              <li>
                <Link to="/shop?category=multiple-multi-colour-shot" className="hover:text-white transition-colors">
                  • Multi-Colour Aerial Shots
                </Link>
              </li>
              <li>
                <Link to="/shop?category=special-gift-box" className="hover:text-white transition-colors">
                  • Special Gift Boxes
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="space-y-4">
            <h3 className="text-xs font-bold text-amber-400 uppercase tracking-widest">
              Contact Information
            </h3>
            <div className="space-y-3 text-sm">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                <span className="text-slate-300 leading-relaxed">
                  Sivakasi Mainroad, Thayilpatti, Sivakasi - 626126, Tamil Nadu
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-amber-400 shrink-0" />
                <a href="tel:7094183836" className="text-white hover:text-amber-300 font-semibold">
                  7094183836
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-amber-400 shrink-0" />
                <a href="mailto:amargobi64@gmail.com" className="text-slate-300 hover:text-amber-300">
                  amargobi64@gmail.com
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Globe className="w-4 h-4 text-amber-400 shrink-0" />
                <span className="text-slate-400 text-xs">
                  All India Delivery Supported
                </span>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Legal & Brand Closing */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <div className="text-center sm:text-left">
            <span className="text-amber-300 font-bold tracking-wide">
              Let Happiness Sparkle Always!
            </span>
            <p className="mt-1 text-slate-500">
              © {new Date().getFullYear()} Sri Amar Crackers, Sivakasi. All rights reserved.
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-5">
            <Link to="/about" className="hover:text-amber-300 transition-colors">About Us</Link>
            <Link to="/contact" className="hover:text-amber-300 transition-colors">Contact</Link>
            <Link to="/safety" className="hover:text-amber-300 transition-colors">Safety</Link>
            <Link to="/faq" className="hover:text-amber-300 transition-colors">FAQ</Link>
            <Link to="/admin/login" className="text-slate-600 hover:text-slate-400 transition-colors">Admin</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
