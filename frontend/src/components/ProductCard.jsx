import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ShoppingBag,
  Heart,
  Phone,
  Plus,
  Minus,
  Eye,
  MessageCircle
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useToast } from './Toast';
import { getProductImage, getCategoryFallbackImage } from '../utils/productImages';

const ProductCard = ({ product }) => {
  const { cart, addToCart, updateQuantity } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const { showToast } = useToast();

  const [imgSrc, setImgSrc] = useState(() => getProductImage(product));

  const isFavorited = isInWishlist(product.productNumber || product._id);
  const cartItem = cart.find(
    item => item.productNumber === product.productNumber || item._id === product._id
  );
  const inCartQty = cartItem ? cartItem.quantity : 0;

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, 1);
    showToast(`Added ${product.name} to cart!`, 'success');
  };

  const handleWishlistToggle = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product);
    showToast(
      isFavorited ? `Removed ${product.name} from wishlist` : `Saved ${product.name} to wishlist`,
      'info'
    );
  };

  const enquiryMessage = encodeURIComponent(
    `Hello AMARNATH CRACKERS, I would like to enquire about #${product.productNumber} ${product.name} (${product.category}).`
  );
  const whatsappUrl = `https://wa.me/917094183836?text=${enquiryMessage}`;
  const detailsPath = `/product/${product._id || product.productNumber}`;

  return (
    <div className="group relative navy-glass-card rounded-2xl overflow-hidden flex flex-col justify-between h-full">

      {/* Media Section */}
      <div className="relative aspect-[4/3] overflow-hidden bg-[#040814]">
        <Link to={detailsPath} className="block w-full h-full">
          <img
            src={imgSrc}
            alt={product.name}
            loading="lazy"
            onError={() => setImgSrc(getCategoryFallbackImage(product.category))}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        </Link>

        {/* Subtle Dark Navy Bottom Overlay */}
        <div className="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#040814] via-[#040814]/60 to-transparent pointer-events-none" />

        {/* Catalog Number Badge */}
        <div className="absolute top-2.5 left-2.5 bg-[#040814]/85 backdrop-blur-md text-amber-300 border border-amber-500/35 text-[11px] font-extrabold px-2.5 py-0.5 rounded-lg">
          #{product.productNumber}
        </div>

        {/* Verified 50% Offer Badge */}
        {!product.isCall && !product.isNetNet && product.originalPrice && product.offerPrice && (
          <div className="absolute top-2.5 right-11 bg-gradient-to-r from-orange-500 to-amber-500 text-slate-950 text-[10px] font-black px-2 py-0.5 rounded-lg shadow-md uppercase tracking-wider">
            50% OFF
          </div>
        )}

        {/* Wishlist Toggle */}
        <button
          onClick={handleWishlistToggle}
          className={`absolute top-2.5 right-2.5 p-1.5 rounded-full backdrop-blur-md transition-all ${
            isFavorited
              ? 'bg-orange-500 text-white shadow-lg shadow-orange-500/30'
              : 'bg-[#040814]/75 text-slate-300 hover:text-orange-400 hover:bg-[#040814]'
          }`}
          title="Save to Wishlist"
          aria-label="Toggle Wishlist"
        >
          <Heart className={`w-4 h-4 ${isFavorited ? 'fill-current' : ''}`} />
        </button>

        {/* Pack Specification */}
        <div className="absolute bottom-2 left-2.5 right-2.5 flex justify-between items-center text-[11px] pointer-events-none">
          <span className="bg-[#070e22]/90 backdrop-blur-md px-2 py-0.5 rounded-md border border-slate-700/80 text-slate-200 font-medium">
            {product.packQuantity || product.packType || '1 Box'}
          </span>
          {product.isCombo && (
            <span className="bg-amber-400 text-slate-950 font-black px-2 py-0.5 rounded-md text-[10px] uppercase">
              Combo
            </span>
          )}
        </div>
      </div>

      {/* Content Section */}
      <div className="p-4 flex-1 flex flex-col justify-between gap-3">
        <div className="space-y-1.5">
          <div className="text-[10px] font-bold text-amber-400 uppercase tracking-widest line-clamp-1">
            {product.category}
          </div>

          <Link
            to={detailsPath}
            className="block font-display text-sm sm:text-base font-bold text-white hover:text-amber-300 transition-colors line-clamp-1"
          >
            {product.name}
          </Link>

          <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed min-h-[2rem]">
            {product.description || 'Quality Sivakasi fireworks direct from AMARNATH CRACKERS.'}
          </p>
        </div>

        {/* Verified Price Block */}
        <div className="pt-2.5 border-t border-slate-800/80">
          {product.isCall ? (
            <div className="flex items-center justify-between gap-2">
              <span className="text-sm font-black text-amber-400">CALL FOR PRICE</span>
              <a
                href="tel:7094183836"
                className="px-2.5 py-1 text-[11px] bg-amber-500/15 text-amber-300 border border-amber-500/30 rounded-lg hover:bg-amber-500/25 flex items-center gap-1 font-bold"
              >
                <Phone className="w-3 h-3" /> Call
              </a>
            </div>
          ) : product.isNetNet ? (
            <div className="flex items-center justify-between gap-2">
              <span className="text-sm font-black text-amber-400">NET NET RATE</span>
              <span className="text-[10px] bg-amber-500/15 text-amber-300 border border-amber-500/30 px-2 py-0.5 rounded-md font-bold">
                Special Rate
              </span>
            </div>
          ) : (
            <div className="flex items-baseline justify-between gap-2 flex-wrap">
              <div className="flex items-baseline gap-2">
                <span className="text-lg sm:text-xl font-black text-amber-400">
                  ₹{product.offerPrice}
                </span>
                {product.originalPrice && (
                  <span className="text-xs text-slate-500 line-through">
                    ₹{product.originalPrice}
                  </span>
                )}
              </div>
              {product.originalPrice && (
                <span className="text-[10px] text-emerald-400 font-bold bg-emerald-950/60 px-2 py-0.5 rounded-md border border-emerald-700/50">
                  Save ₹{product.originalPrice - product.offerPrice}
                </span>
              )}
            </div>
          )}
        </div>

        {/* Interactive Actions: Add to Cart / Quantity + View Details & Enquiry */}
        <div className="space-y-2 pt-1">
          {!product.isCall && (
            inCartQty > 0 ? (
              <div className="flex items-center justify-between bg-[#060d1f] border border-amber-500/40 rounded-xl p-1">
                <button
                  onClick={(e) => {
                    e.preventDefault();
                    updateQuantity(product.productNumber || product._id, inCartQty - 1);
                  }}
                  className="w-8 h-8 rounded-lg bg-slate-800 hover:bg-slate-700 text-white flex items-center justify-center transition-colors"
                  aria-label="Decrease quantity"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="text-xs font-extrabold text-amber-300 px-2">
                  {inCartQty} in Cart
                </span>
                <button
                  onClick={(e) => {
                    e.preventDefault();
                    updateQuantity(product.productNumber || product._id, inCartQty + 1);
                  }}
                  className="w-8 h-8 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 flex items-center justify-center transition-colors font-bold"
                  aria-label="Increase quantity"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>
            ) : (
              <button
                onClick={handleAddToCart}
                className="w-full py-2.5 px-3 rounded-xl btn-gold-orange text-xs sm:text-sm flex items-center justify-center gap-2 active:scale-[0.98]"
              >
                <ShoppingBag className="w-4 h-4" />
                Add to Cart
              </button>
            )
          )}

          {/* View Details & Enquiry Action Row */}
          <div className="grid grid-cols-2 gap-2">
            <Link
              to={detailsPath}
              className="py-2 px-2.5 rounded-xl bg-[#070e22] hover:bg-slate-800 text-slate-200 hover:text-amber-300 border border-slate-700/80 text-[11px] font-bold flex items-center justify-center gap-1.5 transition-colors"
            >
              <Eye className="w-3.5 h-3.5 text-amber-400" />
              View Details
            </Link>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="py-2 px-2.5 rounded-xl bg-emerald-950/60 hover:bg-emerald-900/70 text-emerald-300 border border-emerald-700/60 text-[11px] font-bold flex items-center justify-center gap-1.5 transition-colors"
            >
              <MessageCircle className="w-3.5 h-3.5 text-emerald-400" />
              Enquiry
            </a>
          </div>
        </div>

      </div>
    </div>
  );
};

export default ProductCard;
