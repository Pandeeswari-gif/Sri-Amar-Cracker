import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, Trash2, ArrowRight } from 'lucide-react';
import { useWishlist } from '../context/WishlistContext';
import { useCart } from '../context/CartContext';
import { useToast } from '../components/Toast';
import { getProductImage, getCategoryFallbackImage } from '../utils/productImages';

const WishlistPage = () => {
  const { wishlist, removeFromWishlist } = useWishlist();
  const { addToCart } = useCart();
  const { showToast } = useToast();

  const handleMoveToCart = (product) => {
    addToCart(product, 1);
    removeFromWishlist(product.productNumber || product._id);
    showToast(`Moved ${product.name} to cart!`, 'success');
  };

  if (wishlist.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center space-y-6">
        <div className="w-20 h-20 rounded-full bg-orange-500/15 text-orange-400 border border-orange-500/30 flex items-center justify-center mx-auto">
          <Heart className="w-10 h-10" />
        </div>
        <h2 className="font-display text-2xl sm:text-3xl font-black text-white">
          Your Wishlist is Empty
        </h2>
        <p className="text-xs sm:text-sm text-slate-400 max-w-md mx-auto">
          Save your favorite Sivakasi crackers here so you can easily review and order them anytime!
        </p>
        <Link
          to="/shop"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl btn-gold-orange text-sm"
        >
          Explore Catalog <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="border-b border-slate-800 pb-4">
        <h1 className="font-display text-2xl sm:text-4xl font-black text-white flex items-center gap-3">
          <Heart className="w-8 h-8 text-orange-500 fill-current" />
          My Wishlist ({wishlist.length} Items)
        </h1>
        <p className="text-xs text-slate-400 mt-1">
          Saved Sivakasi crackers ready for your celebration.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {wishlist.map((item) => {
          const imageUrl = getProductImage(item);

          return (
            <div
              key={item.productNumber || item._id}
              className="p-4 rounded-3xl navy-glass-card flex flex-col justify-between gap-4"
            >
              <div className="relative aspect-square rounded-2xl overflow-hidden bg-[#040814]">
                <img
                  src={imageUrl}
                  alt={item.name}
                  onError={(e) => {
                    e.currentTarget.src = getCategoryFallbackImage(item.category);
                  }}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-2 left-2 bg-[#040814]/85 px-2 py-0.5 rounded text-xs font-bold text-amber-300 border border-amber-500/30">
                  #{item.productNumber}
                </div>
                <button
                  onClick={() => removeFromWishlist(item.productNumber || item._id)}
                  className="absolute top-2 right-2 p-1.5 bg-[#040814]/85 text-slate-300 hover:text-orange-400 rounded-full"
                  title="Remove"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              <div>
                <div className="text-[11px] font-bold text-amber-400 uppercase line-clamp-1">
                  {item.category}
                </div>
                <Link
                  to={`/product/${item._id || item.productNumber}`}
                  className="text-sm font-bold text-white hover:text-amber-300 line-clamp-2"
                >
                  {item.name}
                </Link>
                <div className="text-xs text-slate-400 mt-1">
                  Pack: {item.packQuantity || item.packType || '1 Box'}
                </div>
              </div>

              <div className="pt-2 border-t border-slate-800 flex items-center justify-between gap-2">
                <div>
                  <span className="text-lg font-black text-amber-400">
                    {item.isCall ? 'CALL' : (item.isNetNet ? 'NET NET' : `₹${item.offerPrice}`)}
                  </span>
                  {item.originalPrice && !item.isCall && !item.isNetNet && (
                    <span className="text-xs text-slate-500 line-through ml-2">
                      ₹{item.originalPrice}
                    </span>
                  )}
                </div>
                <button
                  onClick={() => handleMoveToCart(item)}
                  className="px-3 py-1.5 rounded-xl btn-gold-orange text-xs flex items-center gap-1"
                >
                  <ShoppingBag className="w-3.5 h-3.5" /> Move to Cart
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default WishlistPage;
