import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Sparkles,
  ShoppingBag,
  Gift,
  ShieldCheck,
  Truck,
  Percent,
  Flame,
  ArrowRight,
  Phone,
  MessageCircle,
  Award,
  Star,
  ChevronRight,
  CheckCircle2,
  Compass
} from 'lucide-react';
import ProductCard from '../components/ProductCard';
import DiwaliSparkleBanner from '../components/DiwaliSparkleBanner';
import { fetchProducts, fetchCategories, fetchApprovedReviews } from '../services/api';
import { categoriesData } from '../data/categoriesData';

const POPULAR_FILTER_TABS = [
  'All Popular',
  'SPARKLERS',
  'ONE SOUND CRACKERS',
  'GROUND CHAKKAR',
  'MULTIPLE MULTI COLOUR SHOT',
  'SPECIAL FOUNTAIN'
];

const FEATURED_CATEGORY_CARDS = [
  {
    name: 'SPARKLERS',
    slug: 'sparklers',
    title: 'Sparklers',
    subtitle: '7cm to 75cm Electric, Colour & Heart Sparklers',
    image: '/images/sparklers.jpg'
  },
  {
    name: 'SPECIAL FOUNTAIN',
    slug: 'special-fountain',
    title: 'Flower Pots & Fountains',
    subtitle: 'Asoka, Peacock, Megakulfi & Tri-Colour Displays',
    image: '/images/fountains.jpg'
  },
  {
    name: 'MULTIPLE MULTI COLOUR SHOT',
    slug: 'multiple-multi-colour-shot',
    title: 'Multi-Colour Aerial Shots',
    subtitle: '7 to 240 Shot Sky Repeaters & Single Out Pipes',
    image: '/images/aerial-shots.jpg'
  },
  {
    name: 'GROUND CHAKKAR',
    slug: 'ground-chakkar',
    title: 'Ground Spinners & Crackers',
    subtitle: 'Chakkar Deluxe, Disco Wheels, Garlands & Sound Bursts',
    image: '/images/ground-spinners.jpg'
  }
];

const HomePage = () => {
  const [allProducts, setAllProducts] = useState([]);
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [popularProducts, setPopularProducts] = useState([]);
  const [combos, setCombos] = useState([]);
  const [categories, setCategories] = useState(categoriesData);
  const [testimonials, setTestimonials] = useState([]);
  const [activePopularTab, setActivePopularTab] = useState('All Popular');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadHomeData = async () => {
      setLoading(true);
      try {
        const [prodRes, catRes, reviewRes] = await Promise.all([
          fetchProducts({ limit: 125 }),
          fetchCategories(),
          fetchApprovedReviews()
        ]);

        if (prodRes && prodRes.products) {
          const items = prodRes.products;
          setAllProducts(items);
          setFeaturedProducts(items.filter(p => p.isFeatured && !p.isCombo).slice(0, 8));
          setPopularProducts(items.filter(p => p.isBestSeller && !p.isCombo));
          setCombos(items.filter(p => p.isCombo).slice(0, 6));
        }
        if (catRes) setCategories(catRes);
        if (Array.isArray(reviewRes) && reviewRes.length > 0) {
          setTestimonials(reviewRes);
        }
      } catch (err) {
        console.error('Home data load error:', err);
      } finally {
        setLoading(false);
      }
    };
    loadHomeData();
  }, []);

  const displayedPopular = (
    activePopularTab === 'All Popular'
      ? popularProducts
      : allProducts.filter(p => !p.isCombo && p.category === activePopularTab)
  ).slice(0, 8);

  const scrollToExplore = () => {
    const target = document.getElementById('featured-products');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="space-y-16 pb-20">

      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden bg-[#040814] border-b border-amber-500/20">
        {/* Background Fireworks Photography */}
        <div className="absolute inset-0">
          <img
            src="/images/hero-fireworks.jpg"
            alt="Golden fireworks celebration sky"
            className="w-full h-full object-cover object-center opacity-50"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#040814] via-[#040814]/85 to-[#060f26]/65" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#040814] via-transparent to-[#040814]/70" />
        </div>

        {/* Subtle Ambient Glows */}
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-amber-500/15 rounded-full blur-[130px] pointer-events-none" />
        <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-orange-500/15 rounded-full blur-[120px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 lg:py-28 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">

            {/* Left Column: Headline, Description, Actions */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-7 space-y-6 text-center lg:text-left"
            >
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#0b1633]/90 border border-amber-400/40 text-amber-300 text-xs font-extrabold uppercase tracking-[0.16em]">
                <Sparkles className="w-4 h-4 text-orange-400 animate-sparkle" />
                Sivakasi • The Crackers Capital of India
              </div>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-black text-white leading-[1.1] tracking-tight">
                Celebrate Every Moment with{' '}
                <span className="gold-gradient-text">Brighter Joy!</span>
              </h1>

              <p className="text-sm sm:text-base lg:text-lg text-slate-300 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                Welcome to <strong className="text-white">Sri Amar Crackers</strong> — your trusted Sivakasi fireworks store offering 117+ genuine catalog varieties and curated festival combo packs at verified <strong className="text-amber-300">50% special offer</strong> rates with safe All India delivery.
              </p>

              {/* Verified Offer & Delivery Pills */}
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3">
                <div className="px-4 py-2 rounded-xl bg-gradient-to-r from-orange-600/90 to-amber-500/90 text-slate-950 font-black text-xs sm:text-sm tracking-wide flex items-center gap-2 shadow-lg shadow-orange-950/50">
                  <Percent className="w-4 h-4" />
                  50% SPECIAL OFFER
                </div>
                <div className="px-4 py-2 rounded-xl bg-[#0b1633]/90 border border-amber-500/35 text-white font-bold text-xs sm:text-sm flex items-center gap-2">
                  <Truck className="w-4 h-4 text-amber-400" />
                  All India Delivery
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2">
                <Link
                  to="/shop"
                  className="px-7 py-4 rounded-xl btn-gold-orange text-sm sm:text-base flex items-center gap-2.5 shadow-xl shadow-orange-950/50"
                >
                  <ShoppingBag className="w-5 h-5" />
                  Shop Now
                </Link>
                <button
                  onClick={scrollToExplore}
                  className="px-7 py-4 rounded-xl bg-[#0b1633]/90 hover:bg-[#132450] text-white border border-amber-400/40 font-bold text-sm sm:text-base transition-all flex items-center gap-2.5"
                >
                  <Compass className="w-5 h-5 text-amber-400" />
                  Explore Products
                </button>
              </div>
            </motion.div>

            {/* Right Column: Visual Showcase Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.65, delay: 0.1 }}
              className="lg:col-span-5 hidden sm:block"
            >
              <div className="navy-glass-card rounded-3xl p-6 space-y-5 shadow-2xl">
                <div className="relative rounded-2xl overflow-hidden aspect-[16/10] border border-amber-500/25">
                  <img
                    src="/images/aerial-shots.jpg"
                    alt="Aerial Fireworks Showcase"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#040814]/90 via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between">
                    <div>
                      <div className="text-[11px] font-bold text-amber-400 uppercase tracking-wider">
                        2026 Verified Catalog
                      </div>
                      <div className="text-base font-black text-white">
                        Quality Crackers for Every Celebration
                      </div>
                    </div>
                    <Link
                      to="/combos"
                      className="px-3 py-1.5 rounded-lg bg-amber-400 text-slate-950 font-black text-xs shrink-0 hover:bg-amber-300 transition-colors"
                    >
                      Combos
                    </Link>
                  </div>
                </div>

                {/* Verified Catalog Metrics */}
                <div className="grid grid-cols-3 gap-3 text-center">
                  <div className="p-3 rounded-2xl bg-[#040814]/70 border border-slate-800">
                    <div className="font-display text-2xl font-black text-amber-400">117</div>
                    <div className="text-[11px] text-slate-300 font-semibold">Catalog Items</div>
                  </div>
                  <div className="p-3 rounded-2xl bg-[#040814]/70 border border-slate-800">
                    <div className="font-display text-2xl font-black text-orange-400">19</div>
                    <div className="text-[11px] text-slate-300 font-semibold">Categories</div>
                  </div>
                  <div className="p-3 rounded-2xl bg-[#040814]/70 border border-slate-800">
                    <div className="font-display text-2xl font-black text-white">6</div>
                    <div className="text-[11px] text-slate-300 font-semibold">Combo Packs</div>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-slate-800/80 text-xs">
                  <span className="text-slate-300 font-medium">Direct Order Helpline:</span>
                  <a
                    href="tel:7094183836"
                    className="font-bold text-amber-300 hover:text-amber-200 flex items-center gap-1.5"
                  >
                    <Phone className="w-3.5 h-3.5" /> 7094183836
                  </a>
                </div>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* 2. TRUST & SERVICE HIGHLIGHTS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-4 sm:p-5 rounded-2xl navy-glass-card flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-xl bg-amber-500/15 text-amber-400 border border-amber-500/30 flex items-center justify-center shrink-0">
              <Award className="w-6 h-6" />
            </div>
            <div>
              <div className="font-bold text-sm text-white">Direct From Sivakasi</div>
              <div className="text-xs text-slate-400">Genuine Factory Quality</div>
            </div>
          </div>

          <div className="p-4 sm:p-5 rounded-2xl navy-glass-card flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-xl bg-orange-500/15 text-orange-400 border border-orange-500/30 flex items-center justify-center shrink-0">
              <Percent className="w-6 h-6" />
            </div>
            <div>
              <div className="font-bold text-sm text-white">50% Special Offer</div>
              <div className="text-xs text-slate-400">Verified Catalog Discounts</div>
            </div>
          </div>

          <div className="p-4 sm:p-5 rounded-2xl navy-glass-card flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-xl bg-amber-500/15 text-amber-400 border border-amber-500/30 flex items-center justify-center shrink-0">
              <Truck className="w-6 h-6" />
            </div>
            <div>
              <div className="font-bold text-sm text-white">All India Delivery</div>
              <div className="text-xs text-slate-400">Moisture-Proof Packaging</div>
            </div>
          </div>

          <div className="p-4 sm:p-5 rounded-2xl navy-glass-card flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-xl bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <div className="font-bold text-sm text-white">Safe &amp; Reliable</div>
              <div className="text-xs text-slate-400">Quality Tested Fuses</div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. FEATURED PRODUCTS SECTION */}
      <section id="featured-products" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 scroll-mt-24">
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-3 border-b border-slate-800 pb-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-amber-500/15 text-amber-300 border border-amber-500/30 text-[11px] font-bold uppercase tracking-wider mb-1.5">
              <Sparkles className="w-3 h-3" /> Curated Highlights
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-black text-white">
              Featured Products
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 mt-1">
              Handpicked fireworks from our Sivakasi 2026 catalog with verified pricing.
            </p>
          </div>
          <Link
            to="/shop"
            className="text-xs sm:text-sm font-bold text-amber-400 hover:text-amber-300 flex items-center gap-1.5 group shrink-0"
          >
            View All 117 Products <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="h-80 rounded-2xl bg-[#0b1633] animate-pulse" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {featuredProducts.map((product) => (
              <ProductCard key={product.productNumber} product={product} />
            ))}
          </div>
        )}
      </section>

      {/* 4. VISUAL CATEGORY SHOWCASE + ALL 19 CATEGORIES */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-3 border-b border-slate-800 pb-4">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-black text-white">
              Explore Fireworks Categories
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 mt-1">
              Browse across all 19 verified Sivakasi product categories.
            </p>
          </div>
          <Link
            to="/categories"
            className="text-xs sm:text-sm font-bold text-amber-400 hover:text-amber-300 flex items-center gap-1.5 group shrink-0"
          >
            All 19 Categories <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* 4 Rich Photo Category Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {FEATURED_CATEGORY_CARDS.map((card) => (
            <Link
              key={card.slug}
              to={`/shop?category=${encodeURIComponent(card.slug)}`}
              className="group relative rounded-2xl overflow-hidden aspect-[4/3] border border-amber-500/25 hover:border-amber-400 transition-all shadow-lg"
            >
              <img
                src={card.image}
                alt={card.title}
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#040814] via-[#040814]/55 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 space-y-1">
                <h3 className="font-display text-lg font-black text-white group-hover:text-amber-300 transition-colors">
                  {card.title}
                </h3>
                <p className="text-xs text-slate-300 line-clamp-1">{card.subtitle}</p>
                <div className="pt-1 text-[11px] font-bold text-amber-400 flex items-center gap-1">
                  Shop Category <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Compact Pills for All 19 Categories */}
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <Link
              key={cat.slug}
              to={`/shop?category=${encodeURIComponent(cat.slug)}`}
              className="px-3.5 py-2 rounded-xl bg-[#0b1633] hover:bg-amber-500/15 border border-slate-800 hover:border-amber-400/50 text-xs font-semibold text-slate-200 hover:text-amber-300 transition-all flex items-center gap-2"
            >
              <Flame className="w-3.5 h-3.5 text-orange-400" />
              <span>{cat.name}</span>
              {cat.count !== undefined && (
                <span className="text-[10px] text-slate-400 bg-[#040814] px-1.5 py-0.5 rounded">
                  {cat.count}
                </span>
              )}
            </Link>
          ))}
        </div>
      </section>

      {/* 5. SPECIAL OFFERS BANNER */}
      <DiwaliSparkleBanner />

      {/* 6. POPULAR CRACKERS SECTION (WITH INTERACTIVE CATEGORY TABS) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-4 border-b border-slate-800 pb-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-orange-500/15 text-orange-300 border border-orange-500/30 text-[11px] font-bold uppercase tracking-wider mb-1.5">
              Customer Favorites
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-black text-white">
              Popular Crackers
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 mt-1">
              Filter by popular fireworks types and add directly to your cart.
            </p>
          </div>

          <Link
            to="/shop"
            className="text-xs sm:text-sm font-bold text-amber-400 hover:text-amber-300 flex items-center gap-1.5 shrink-0"
          >
            Browse Full Catalog <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Interactive Filter Tabs */}
        <div className="flex flex-wrap gap-2">
          {POPULAR_FILTER_TABS.map((tab) => {
            const active = activePopularTab === tab;
            return (
              <button
                key={tab}
                onClick={() => setActivePopularTab(tab)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                  active
                    ? 'btn-gold-orange shadow-md'
                    : 'bg-[#0b1633] text-slate-300 border border-slate-800 hover:border-amber-500/40 hover:text-white'
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {displayedPopular.map((product) => (
            <ProductCard key={product.productNumber} product={product} />
          ))}
        </div>
      </section>

      {/* 7. VERIFIED SPECIAL OFFERS & COMBO PACKS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-gradient-to-br from-[#0b1838] via-[#070f24] to-[#040814] border border-amber-500/35 p-6 sm:p-10 shadow-2xl space-y-8">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 border-b border-slate-800 pb-6">
            <div className="space-y-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gradient-to-r from-orange-500 to-amber-500 text-slate-950 text-xs font-black uppercase tracking-wider">
                <Gift className="w-3.5 h-3.5" /> Verified 50% Combo Offers
              </span>
              <h2 className="font-display text-2xl sm:text-4xl font-black text-white">
                Special Celebration Combo Packs
              </h2>
              <p className="text-xs sm:text-sm text-slate-300 max-w-xl">
                Official assortment packs featuring balanced varieties of sparklers, flower pots, chakkars, and sound crackers at 50% off.
              </p>
            </div>
            <Link
              to="/combos"
              className="px-6 py-3.5 rounded-xl btn-gold-orange text-sm tracking-wide shrink-0 flex items-center gap-2"
            >
              View All 6 Combos <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {combos.map((combo) => (
              <div
                key={combo.productNumber}
                className="p-5 rounded-2xl bg-[#040814]/85 border border-amber-500/25 hover:border-amber-400/60 transition-all flex flex-col justify-between gap-4"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs font-bold">
                    <span className="text-amber-400">#{combo.productNumber}</span>
                    <span className="bg-orange-500 text-slate-950 px-2 py-0.5 rounded-md text-[10px] font-black uppercase">
                      50% OFF
                    </span>
                  </div>
                  <h3 className="font-display text-lg font-bold text-white">{combo.name}</h3>
                  <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">{combo.description}</p>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-slate-800/80">
                  <div>
                    <span className="text-xl font-black text-amber-400">₹{combo.offerPrice}</span>
                    {combo.originalPrice && (
                      <span className="text-xs text-slate-500 line-through ml-2">₹{combo.originalPrice}</span>
                    )}
                  </div>
                  <div className="flex items-center gap-2">
                    <Link
                      to={`/product/${combo.productNumber}`}
                      className="px-3 py-1.5 rounded-lg bg-[#0b1633] hover:bg-slate-800 text-amber-300 border border-amber-500/30 font-bold text-xs transition-colors"
                    >
                      View Details
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. CUSTOMER TESTIMONIALS (Rendered ONLY when genuine approved reviews exist in database) */}
      {testimonials.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="inline-block px-3 py-1 rounded-full bg-amber-500/15 text-amber-300 border border-amber-500/30 text-xs font-bold uppercase tracking-wider">
              Verified Feedback
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-black text-white">
              What Our Customers Say
            </h2>
            <p className="text-xs sm:text-sm text-slate-400">
              Approved reviews submitted by customers on Sri Amar Crackers products.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.slice(0, 3).map((rev, idx) => (
              <div
                key={rev._id || idx}
                className="p-6 rounded-2xl navy-glass-card flex flex-col justify-between gap-4"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1 text-amber-400">
                      {[...Array(rev.rating || 5)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-amber-400" />
                      ))}
                    </div>
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  </div>
                  <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                    "{rev.comment}"
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs">
                  <span className="font-bold text-amber-300">{rev.userName || 'Verified Customer'}</span>
                  {rev.product?.name && (
                    <span className="text-slate-400 truncate max-w-[140px]">{rev.product.name}</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 9. DIRECT ENQUIRY & CONTACT CALLOUT */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-8 sm:p-12 rounded-3xl navy-glass-card text-center space-y-5 relative overflow-hidden">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-500/15 text-amber-300 border border-amber-500/30 text-xs font-bold">
            Sivakasi Mainroad, Thayilpatti, Sivakasi - 626126
          </div>
          <h2 className="font-display text-2xl sm:text-4xl font-black text-white">
            Need Help with Bulk or Custom Orders?
          </h2>
          <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto">
            Reach out directly to our Sivakasi store team for bulk festival assortments, shipping updates, or instant product enquiries.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <a
              href="tel:7094183836"
              className="px-6 py-3.5 rounded-xl btn-gold-orange text-sm flex items-center gap-2"
            >
              <Phone className="w-4 h-4" /> Call: 7094183836
            </a>
            <a
              href="https://wa.me/917094183836?text=Hello%20Sri%20Amar%20Crackers%2C%20I%20would%20like%20to%20enquire%20about%20ordering."
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm flex items-center gap-2 transition-colors"
            >
              <MessageCircle className="w-4 h-4" /> WhatsApp Enquiry
            </a>
            <Link
              to="/contact"
              className="px-6 py-3.5 rounded-xl bg-[#070e22] hover:bg-slate-800 text-slate-200 border border-slate-700 font-bold text-sm transition-colors"
            >
              Contact Form
            </Link>
          </div>
          <div className="text-amber-400 font-bold text-sm pt-2">
            Let Happiness Sparkle Always!
          </div>
        </div>
      </section>

    </div>
  );
};

export default HomePage;
