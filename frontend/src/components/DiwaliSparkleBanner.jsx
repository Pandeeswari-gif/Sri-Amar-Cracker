import React from 'react';
import { Sparkles, Percent, Gift } from 'lucide-react';
import { Link } from 'react-router-dom';

const DiwaliSparkleBanner = () => {
  return (
    <div className="relative overflow-hidden bg-gradient-to-r from-[#040814] via-[#0d1d42] to-[#040814] border-y border-amber-500/30 py-10 px-4 sm:px-6 my-8">
      {/* Subtle Ambient Gold/Orange Glows */}
      <div className="absolute top-0 left-1/4 w-72 h-72 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-72 h-72 bg-orange-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">

        {/* Left Offer Copy */}
        <div className="text-center md:text-left space-y-2.5">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-500/15 text-amber-300 border border-amber-500/40 text-xs font-extrabold uppercase tracking-wider">
            <Percent className="w-3.5 h-3.5 text-orange-400" />
            Factory-Direct Wholesale Rates
          </div>
          <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-black gold-gradient-text uppercase">
            50% Special Offer Across Catalog
          </h2>
          <p className="text-xs sm:text-sm font-semibold tracking-wider text-slate-300 uppercase flex flex-wrap items-center justify-center md:justify-start gap-2.5">
            <span>Best Quality</span>
            <span className="text-amber-400">•</span>
            <span>Best Price</span>
            <span className="text-amber-400">•</span>
            <span>Safe &amp; Reliable</span>
            <span className="text-amber-400">•</span>
            <span>All India Delivery</span>
          </p>
        </div>

        {/* Right Action Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-3 shrink-0">
          <Link
            to="/shop"
            className="px-6 py-3.5 rounded-xl btn-gold-orange text-sm tracking-wide flex items-center gap-2"
          >
            <Sparkles className="w-4 h-4" />
            Shop All 117 Products
          </Link>
          <Link
            to="/combos"
            className="px-5 py-3.5 rounded-xl bg-[#0b1633] hover:bg-[#11224d] text-amber-300 border border-amber-500/40 font-bold text-sm tracking-wide transition-all flex items-center gap-2"
          >
            <Gift className="w-4 h-4 text-orange-400" />
            View Combo Packs
          </Link>
        </div>

      </div>
    </div>
  );
};

export default DiwaliSparkleBanner;
