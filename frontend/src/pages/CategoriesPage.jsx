import React from 'react';
import { Link } from 'react-router-dom';
import { Flame, ArrowRight } from 'lucide-react';
import { categoriesData } from '../data/categoriesData';
import { getCategoryFallbackImage } from '../utils/productImages';

const CategoriesPage = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">

      <div className="text-center max-w-3xl mx-auto space-y-3">
        <span className="inline-block px-3.5 py-1 rounded-full bg-amber-500/15 text-amber-300 border border-amber-500/35 text-xs font-black uppercase tracking-wider">
          Complete Sivakasi Range
        </span>
        <h1 className="font-display text-3xl sm:text-5xl font-black text-white">
          All 19 Cracker Categories
        </h1>
        <p className="text-sm text-slate-400">
          From traditional sound crackers to multi-colour aerial shots, sparklers, and special gift boxes.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {categoriesData.map((cat) => (
          <Link
            key={cat.slug}
            to={`/shop?category=${encodeURIComponent(cat.slug)}`}
            className="navy-glass-card rounded-3xl overflow-hidden group flex flex-col justify-between"
          >
            <div className="relative h-40 overflow-hidden bg-[#040814]">
              <img
                src={getCategoryFallbackImage(cat.name)}
                alt={cat.name}
                loading="lazy"
                className="w-full h-full object-cover opacity-75 group-hover:scale-105 group-hover:opacity-90 transition-all duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#070e22] via-[#070e22]/30 to-transparent" />
              <div className="absolute bottom-3 left-4 w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-400/40 text-amber-300 flex items-center justify-center backdrop-blur-md">
                <Flame className="w-5 h-5" />
              </div>
            </div>

            <div className="p-6 flex-1 flex flex-col justify-between gap-4">
              <div className="space-y-2">
                <h2 className="font-display text-lg font-black text-white group-hover:text-amber-300 transition-colors">
                  {cat.name}
                </h2>
                <p className="text-xs text-slate-400 leading-relaxed">
                  {cat.description}
                </p>
              </div>

              <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs font-bold text-amber-400">
                <span>Browse Products</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
              </div>
            </div>
          </Link>
        ))}
      </div>

    </div>
  );
};

export default CategoriesPage;
