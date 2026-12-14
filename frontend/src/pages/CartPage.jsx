import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ShoppingBag,
  Trash2,
  Plus,
  Minus,
  MessageCircle,
  ArrowRight,
  Ticket,
  Truck
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../components/Toast';
import { getProductImage, getCategoryFallbackImage } from '../utils/productImages';

const CartPage = () => {
  const {
    cart,
    totalItems,
    subtotal,
    deliveryCharge,
    discount,
    total,
    appliedCoupon,
    updateQuantity,
    removeFromCart,
    clearCart,
    applyCoupon,
    removeCoupon,
    openWhatsAppOrder
  } = useCart();

  const { user } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [couponInput, setCouponInput] = useState('');
  const [applyingCoupon, setApplyingCoupon] = useState(false);

  const handleApplyCoupon = async (e) => {
    e.preventDefault();
    if (!couponInput.trim()) return;

    setApplyingCoupon(true);
    try {
      const res = await applyCoupon(couponInput.trim());
      showToast(res.message || 'Coupon applied!', 'success');
      setCouponInput('');
    } catch (err) {
      showToast(err.message || 'Failed to apply coupon', 'error');
    } finally {
      setApplyingCoupon(false);
    }
  };

  const handleWhatsAppCheckout = () => {
    openWhatsAppOrder(user?.name, user?.addresses?.[0]?.city);
  };

  if (cart.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center space-y-6">
        <div className="w-20 h-20 rounded-full bg-amber-500/10 text-amber-400 flex items-center justify-center mx-auto border border-amber-500/30">
          <ShoppingBag className="w-10 h-10" />
        </div>
        <h2 className="font-display text-2xl sm:text-3xl font-black text-white">
          Your Shopping Cart is Empty
        </h2>
        <p className="text-xs sm:text-sm text-slate-400 max-w-md mx-auto">
          Explore our catalog of 117 Sivakasi crackers and 6 combo packs at 50% special offer rates.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
          <Link
            to="/shop"
            className="px-6 py-3 rounded-xl btn-gold-orange text-sm flex items-center gap-2"
          >
            Browse 117 Crackers
          </Link>
          <Link
            to="/combos"
            className="px-6 py-3 rounded-xl bg-[#0b1633] border border-amber-500/40 text-amber-300 font-bold text-sm"
          >
            View 50% Combos
          </Link>
        </div>
      </div>
    );
  }

  const freeDeliveryThreshold = 3000;
  const remainingForFreeDelivery = Math.max(0, freeDeliveryThreshold - subtotal);
  const freeDeliveryPercent = Math.min(100, Math.round((subtotal / freeDeliveryThreshold) * 100));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">

      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div>
          <h1 className="font-display text-2xl sm:text-4xl font-black text-white flex items-center gap-3">
            <ShoppingBag className="w-8 h-8 text-amber-400" />
            Shopping Cart ({totalItems} Items)
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            All India Delivery • Direct Sivakasi 50% Special Offer
          </p>
        </div>
        <button
          onClick={clearCart}
          className="text-xs text-orange-400 hover:text-orange-300 flex items-center gap-1.5 font-semibold"
        >
          <Trash2 className="w-4 h-4" /> Clear Cart
        </button>
      </div>

      {/* Free Delivery Meter */}
      <div className="p-4 rounded-2xl navy-glass-card space-y-2">
        <div className="flex items-center justify-between text-xs font-bold">
          <span className="flex items-center gap-2 text-slate-200">
            <Truck className="w-4 h-4 text-amber-400" />
            {remainingForFreeDelivery === 0 ? (
              <span className="text-emerald-400">You unlocked FREE All India Delivery!</span>
            ) : (
              <span>Add ₹{remainingForFreeDelivery} more to unlock FREE Delivery!</span>
            )}
          </span>
          <span className="text-amber-400">{freeDeliveryPercent}%</span>
        </div>
        <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-amber-500 to-emerald-500 transition-all duration-500 rounded-full"
            style={{ width: `${freeDeliveryPercent}%` }}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-4">
          {cart.map((item) => {
            const isPriced = !item.isCall && !item.isNetNet && item.offerPrice != null;
            const lineTotal = isPriced ? item.offerPrice * item.quantity : 0;
            const imageUrl = getProductImage(item);

            return (
              <div
                key={item.productNumber}
                className="p-4 sm:p-5 rounded-2xl navy-glass-card flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
              >
                <div className="flex items-center gap-4">
                  <img
                    src={imageUrl}
                    alt={item.name}
                    onError={(e) => {
                      e.currentTarget.src = getCategoryFallbackImage(item.category);
                    }}
                    className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl object-cover border border-amber-500/25 shrink-0"
                  />
                  <div className="space-y-1">
                    <div className="text-[11px] font-bold text-amber-400 uppercase">
                      #{item.productNumber} • {item.category}
                    </div>
                    <Link
                      to={`/product/${item._id || item.productNumber}`}
                      className="text-sm sm:text-base font-bold text-white hover:text-amber-300 transition-colors line-clamp-1"
                    >
                      {item.name}
                    </Link>
                    <div className="text-xs text-slate-400">
                      Pack: {item.packQuantity || item.packType || '1 Box'}
                    </div>
                    <div className="text-xs font-semibold text-amber-300 sm:hidden">
                      {item.isCall ? 'CALL FOR PRICE' : (item.isNetNet ? 'NET NET RATE' : `₹${item.offerPrice} / unit`)}
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between sm:justify-end gap-6 w-full sm:w-auto pt-2 sm:pt-0 border-t sm:border-0 border-slate-800">
                  <div className="flex items-center bg-[#040814] border border-amber-500/35 rounded-xl p-1">
                    <button
                      onClick={() => updateQuantity(item.productNumber, item.quantity - 1)}
                      className="w-7 h-7 rounded-lg bg-slate-800 hover:bg-slate-700 text-white flex items-center justify-center font-bold"
                      aria-label="Decrease"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="w-8 text-center text-xs font-black text-amber-300">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => updateQuantity(item.productNumber, item.quantity + 1)}
                      className="w-7 h-7 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 flex items-center justify-center font-bold"
                      aria-label="Increase"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="text-right min-w-[80px]">
                    <div className="text-base font-black text-amber-400">
                      {item.isCall ? 'CALL' : (item.isNetNet ? 'NET NET' : `₹${lineTotal}`)}
                    </div>
                    {item.originalPrice && isPriced && (
                      <div className="text-[11px] text-slate-500 line-through">
                        ₹{item.originalPrice * item.quantity}
                      </div>
                    )}
                  </div>

                  <button
                    onClick={() => removeFromCart(item.productNumber)}
                    className="p-2 text-slate-500 hover:text-orange-400 transition-colors"
                    title="Remove item"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Summary */}
        <div className="space-y-6">
          <div className="p-6 rounded-3xl navy-glass-card space-y-6">
            <h2 className="font-display text-lg font-black text-white uppercase tracking-wider pb-3 border-b border-slate-800">
              Order Summary
            </h2>

            <div className="space-y-3 text-xs sm:text-sm">
              <div className="flex justify-between text-slate-300">
                <span>Subtotal ({totalItems} items):</span>
                <span className="font-bold text-white">₹{subtotal}</span>
              </div>

              <div className="flex justify-between text-slate-300">
                <span>All India Delivery:</span>
                <span className="font-bold">
                  {deliveryCharge === 0 ? (
                    <span className="text-emerald-400">FREE</span>
                  ) : (
                    `₹${deliveryCharge}`
                  )}
                </span>
              </div>

              {discount > 0 && (
                <div className="flex justify-between text-emerald-400">
                  <span>Coupon Discount ({appliedCoupon?.code}):</span>
                  <span className="font-bold">-₹{discount}</span>
                </div>
              )}

              <div className="pt-3 border-t border-slate-800 flex justify-between items-baseline text-base sm:text-lg font-black">
                <span className="text-white">Estimated Total:</span>
                <span className="text-2xl font-black text-amber-400">₹{total}</span>
              </div>
            </div>

            <div className="pt-2 border-t border-slate-800 space-y-2">
              {appliedCoupon ? (
                <div className="flex items-center justify-between p-2.5 rounded-xl bg-emerald-950/60 border border-emerald-700/60 text-xs">
                  <div className="flex items-center gap-2 text-emerald-300 font-bold">
                    <Ticket className="w-4 h-4" />
                    <span>Applied: {appliedCoupon.code} ({appliedCoupon.discountPercentage}%)</span>
                  </div>
                  <button
                    onClick={removeCoupon}
                    className="text-xs text-orange-400 hover:underline font-bold"
                  >
                    Remove
                  </button>
                </div>
              ) : (
                <form onSubmit={handleApplyCoupon} className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Coupon (e.g. DIWALI50)"
                    value={couponInput}
                    onChange={(e) => setCouponInput(e.target.value.toUpperCase())}
                    className="flex-1 bg-[#040814] text-xs text-white uppercase placeholder-slate-500 px-3 py-2.5 rounded-xl border border-slate-800 focus:border-amber-400 focus:outline-none"
                  />
                  <button
                    type="submit"
                    disabled={applyingCoupon}
                    className="px-4 py-2.5 rounded-xl btn-gold-orange text-xs"
                  >
                    Apply
                  </button>
                </form>
              )}
            </div>

            <div className="space-y-3 pt-2">
              <button
                onClick={() => navigate('/checkout')}
                className="w-full py-3.5 px-6 rounded-xl btn-gold-orange text-sm flex items-center justify-center gap-2"
              >
                Proceed to Checkout <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={handleWhatsAppCheckout}
                className="w-full py-3.5 px-6 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm flex items-center justify-center gap-2 transition-colors"
              >
                <MessageCircle className="w-4 h-4" /> Order via WhatsApp (7094183836)
              </button>
            </div>

            <div className="text-[11px] text-slate-400 text-center space-y-1">
              <div>Safe Sivakasi Packing • Moisture-Proof Protection</div>
              <div>Cash on Delivery (COD) &amp; WhatsApp Orders Supported</div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default CartPage;
