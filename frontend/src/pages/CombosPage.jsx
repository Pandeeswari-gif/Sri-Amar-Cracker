import React from 'react';
import { Link } from 'react-router-dom';
import { Gift, ShoppingBag, Check, Phone, MessageCircle } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useToast } from '../components/Toast';

const COMBOS_DATA = [
  {
    productNumber: 118,
    name: '21 Item',
    itemsCount: 21,
    originalPrice: 310,
    offerPrice: 155,
    tag: 'Starter Assortment',
    description: 'Celebration starter assortment containing 21 essential items including sparklers, chakkars, flower pots and ground sound crackers.'
  },
  {
    productNumber: 119,
    name: '35 Item',
    itemsCount: 35,
    originalPrice: 460,
    offerPrice: 230,
    tag: 'Popular Choice',
    description: 'Generous 35-piece celebration pack with diverse aerial and ground fireworks for families.'
  },
  {
    productNumber: 120,
    name: '45 Item',
    itemsCount: 45,
    originalPrice: 660,
    offerPrice: 330,
    tag: 'Celebration Standard',
    description: 'Comprehensive 45-item celebration box packed with colourful fountains, twinkling stars, deluxe crackers and bright sparklers.'
  },
  {
    productNumber: 121,
    name: '55 Item',
    itemsCount: 55,
    originalPrice: 910,
    offerPrice: 455,
    tag: 'Grand Hamper',
    description: 'Mega 55-piece assortment providing wide variety for joyful evening celebrations.'
  },
  {
    productNumber: 122,
    name: 'Family Combo Pack',
    itemsCount: 65,
    originalPrice: 3010,
    offerPrice: 1505,
    tag: 'Family Assortment',
    description: 'Complete Family Combo Pack assembled with a balanced mix of dazzling night sky displays, ground spinners, sparklers, and garlands.'
  },
  {
    productNumber: 123,
    name: 'Kids Combo Pack',
    itemsCount: 80,
    originalPrice: 5010,
    offerPrice: 2505,
    tag: 'Kids Special Treasure',
    description: 'Deluxe Kids Combo Pack filled with child-friendly novelty fountains, cartoon crackers, magic snakes, electric stones, and giant sparklers.'
  }
];

const CombosPage = () => {
  const { addToCart } = useCart();
  const { showToast } = useToast();

  const handleAddCombo = (combo) => {
    addToCart({
      _id: `combo-${combo.productNumber}`,
      productNumber: combo.productNumber,
      name: combo.name,
      category: 'COMBO PACKS',
      packType: '1 Combo Box',
      packQuantity: `${combo.itemsCount} Items`,
      originalPrice: combo.originalPrice,
      offerPrice: combo.offerPrice,
      images: ['/images/gift-boxes.jpg'],
      isCombo: true
    }, 1);
    showToast(`Added ${combo.name} to cart!`, 'success');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">

      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-orange-500/15 text-orange-300 border border-orange-500/40 text-xs font-black uppercase tracking-wider">
          <Gift className="w-4 h-4" /> Official 2026 Catalog Combos
        </div>
        <h1 className="font-display text-3xl sm:text-5xl font-black text-white">
          Celebration Combo Packs
        </h1>
        <p className="text-sm sm:text-base text-amber-300 font-bold">
          Verified 50% Special Offer • Direct Sivakasi Factory Packaging
        </p>
        <p className="text-xs sm:text-sm text-slate-400">
          Carefully curated assortment packs designed for families and celebrations, featuring genuine Sivakasi quality fireworks.
        </p>
      </div>

      {/* Combos Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
        {COMBOS_DATA.map((combo) => {
          const savings = combo.originalPrice - combo.offerPrice;
          const whatsappUrl = `https://wa.me/917094183836?text=${encodeURIComponent(
            `Hello Sri Amar Crackers, I would like to enquire about Combo #${combo.productNumber} (${combo.name} - ₹${combo.offerPrice}).`
          )}`;

          return (
            <div
              key={combo.productNumber}
              className="navy-glass-card rounded-3xl overflow-hidden flex flex-col justify-between group"
            >
              <div className="relative aspect-[16/9] overflow-hidden bg-[#040814]">
                <img
                  src="/images/gift-boxes.jpg"
                  alt={combo.name}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#070e22] via-transparent to-transparent" />
                <div className="absolute top-3 left-3 bg-[#040814]/85 text-amber-300 border border-amber-500/35 text-xs font-bold px-2.5 py-1 rounded-lg">
                  #{combo.productNumber} • {combo.tag}
                </div>
                <div className="absolute top-3 right-3 bg-gradient-to-r from-orange-500 to-amber-500 text-slate-950 text-xs font-black px-2.5 py-1 rounded-lg uppercase tracking-wider">
                  50% OFF
                </div>
              </div>

              <div className="p-6 space-y-4 flex-1">
                <div>
                  <h2 className="font-display text-2xl font-black text-white group-hover:text-amber-300 transition-colors">
                    {combo.name}
                  </h2>
                  <div className="text-xs font-bold text-amber-400 mt-1">
                    Contains {combo.itemsCount} Celebration Items
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {combo.description}
                </p>

                <div className="space-y-1.5 pt-2 border-t border-slate-800 text-xs text-slate-300">
                  <div className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-amber-400" />
                    <span>Includes sparklers, chakkars, pots &amp; sound crackers</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-amber-400" />
                    <span>Heavy-duty moisture-proof packaging</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-amber-400" />
                    <span>All India delivery supported</span>
                  </div>
                </div>
              </div>

              <div className="p-6 bg-[#040814]/80 border-t border-slate-800 space-y-4">
                <div className="flex items-baseline justify-between">
                  <div>
                    <span className="text-2xl sm:text-3xl font-black text-amber-400">
                      ₹{combo.offerPrice.toLocaleString()}
                    </span>
                    <span className="text-sm text-slate-500 line-through ml-2">
                      ₹{combo.originalPrice.toLocaleString()}
                    </span>
                  </div>
                  <span className="text-xs font-bold text-emerald-400 bg-emerald-950/70 px-2.5 py-0.5 rounded-md border border-emerald-700/50">
                    Save ₹{savings.toLocaleString()}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => handleAddCombo(combo)}
                    className="py-3 px-4 rounded-xl btn-gold-orange text-xs flex items-center justify-center gap-1.5"
                  >
                    <ShoppingBag className="w-4 h-4" /> Add to Cart
                  </button>
                  <Link
                    to={`/product/${combo.productNumber}`}
                    className="py-3 px-4 rounded-xl bg-[#0b1633] hover:bg-slate-800 text-amber-300 border border-amber-500/35 font-bold text-xs flex items-center justify-center transition-colors"
                  >
                    View Details
                  </Link>
                </div>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2.5 px-4 rounded-xl bg-emerald-950/60 hover:bg-emerald-900/70 text-emerald-300 border border-emerald-700/60 font-bold text-xs flex items-center justify-center gap-1.5 transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5" /> WhatsApp Enquiry
                </a>
              </div>
            </div>
          );
        })}
      </div>

      {/* Custom Order Callout */}
      <div className="p-8 rounded-3xl navy-glass-card text-center space-y-4">
        <h3 className="font-display text-xl sm:text-2xl font-black text-amber-300">
          Planning a Wedding, Corporate Event, or Bulk Order?
        </h3>
        <p className="text-xs sm:text-sm text-slate-300 max-w-xl mx-auto">
          We prepare custom order packages for weddings, community events, and family gatherings. Contact our Sivakasi office directly.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <a
            href="tel:7094183836"
            className="px-6 py-3 rounded-xl btn-gold-orange text-xs flex items-center gap-2"
          >
            <Phone className="w-4 h-4" /> Call 7094183836
          </a>
          <a
            href="https://wa.me/917094183836?text=Hello%20Sri%20Amar%20Crackers%2C%20I%20would%20like%20to%20enquire%20about%20a%20custom%20combo%20order."
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center gap-2 transition-colors"
          >
            <MessageCircle className="w-4 h-4" /> WhatsApp Enquiry
          </a>
        </div>
      </div>

    </div>
  );
};

export default CombosPage;
