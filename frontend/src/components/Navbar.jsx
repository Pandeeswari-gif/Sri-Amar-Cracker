import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import {
  Sparkles,
  ShoppingBag,
  Heart,
  User,
  Search,
  Menu,
  X,
  Phone,
  MessageCircle,
  ShieldCheck,
  ChevronDown,
  LogOut,
  PackageCheck
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useAuth } from '../context/AuthContext';
import { searchProductsInstant } from '../services/api';

const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [accountMenuOpen, setAccountMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [searchOpen, setSearchOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const { totalItems } = useCart();
  const { wishlistCount } = useWishlist();
  const { user, isAuthenticated, isAdmin, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const searchRef = useRef(null);
  const accountRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close menus on route change
  useEffect(() => {
    setMobileMenuOpen(false);
    setAccountMenuOpen(false);
    setSearchOpen(false);
  }, [location.pathname]);

  // Handle instant search
  useEffect(() => {
    if (!searchQuery.trim()) {
      setSearchResults([]);
      return;
    }
    const timer = setTimeout(async () => {
      try {
        const results = await searchProductsInstant(searchQuery);
        setSearchResults(results || []);
      } catch (e) {
        setSearchResults([]);
      }
    }, 220);
    return () => clearTimeout(timer);
  }, [searchQuery]);

  // Click outside search/account dropdowns to close
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (searchRef.current && !searchRef.current.contains(e.target)) {
        setSearchOpen(false);
      }
      if (accountRef.current && !accountRef.current.contains(e.target)) {
        setAccountMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/shop?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchOpen(false);
      setSearchQuery('');
    }
  };

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Shop', path: '/shop' },
    { name: 'Categories', path: '/categories' },
    { name: 'Offers', path: '/combos', badge: '50% OFF' },
    { name: 'Track Order', path: '/track' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' }
  ];

  return (
    <>
      {/* Top Announcement Bar */}
      <div className="bg-gradient-to-r from-[#040814] via-[#0a1938] to-[#040814] text-slate-200 text-xs py-2 px-4 border-b border-amber-500/20">
        <div className="max-w-7xl mx-auto flex justify-between items-center gap-3">
          <div className="flex items-center gap-2.5 overflow-hidden whitespace-nowrap">
            <span className="bg-gradient-to-r from-amber-400 to-orange-500 text-slate-950 font-extrabold px-2.5 py-0.5 rounded-full text-[10px] tracking-wider uppercase shrink-0">
              50% SPECIAL OFFER
            </span>
            <span className="hidden sm:inline text-slate-300 font-medium">
              Direct from Sivakasi — Quality Crackers with All India Delivery
            </span>
            <span className="sm:hidden text-slate-300 font-medium">
              All India Delivery
            </span>
          </div>
          <div className="flex items-center gap-4 text-xs shrink-0">
            <a
              href="tel:7094183836"
              className="flex items-center gap-1.5 text-slate-200 hover:text-amber-400 font-semibold transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-amber-400" />
              <span>7094183836</span>
            </a>
            <a
              href="https://wa.me/917094183836?text=Hello%20Sri%20Amar%20Crackers%2C%20I%20have%20an%20enquiry%20regarding%20firecrackers"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:flex items-center gap-1.5 text-emerald-400 hover:text-emerald-300 font-semibold transition-colors"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>WhatsApp Enquiry</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Sticky Header */}
      <header
        className={`sticky top-0 z-40 transition-all duration-300 border-b ${
          scrolled
            ? 'bg-[#040814]/95 backdrop-blur-lg border-amber-500/30 shadow-2xl shadow-black/60'
            : 'bg-[#060d1f]/95 backdrop-blur-md border-slate-800/80'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20 gap-2 sm:gap-4">

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-xl text-amber-400 hover:bg-slate-800/70 focus:outline-none transition-colors"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>

            {/* Brand Logo */}
            <Link to="/" className="flex items-center gap-3 group py-1 shrink-0">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-400 via-amber-500 to-orange-600 flex items-center justify-center shadow-lg shadow-orange-500/20 group-hover:scale-105 transition-transform">
                <Sparkles className="w-5 h-5 text-slate-950 stroke-[2.5]" />
              </div>
              <div className="flex flex-col">
                <span className="font-display text-lg sm:text-xl font-black tracking-wide text-white group-hover:text-amber-300 transition-colors uppercase leading-none">
                  Sri Amar Crackers
                </span>
                <span className="text-[10px] font-bold text-amber-400 tracking-[0.18em] uppercase mt-1">
                  Sivakasi • Quality Fireworks
                </span>
              </div>
            </Link>

            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => {
                const isActive = location.pathname === link.path;
                return (
                  <Link
                    key={link.path}
                    to={link.path}
                    className={`relative px-3 py-2 rounded-xl text-sm font-semibold transition-all duration-200 flex items-center gap-1.5 ${
                      isActive
                        ? 'text-amber-400 bg-amber-500/10 border border-amber-500/25'
                        : 'text-slate-300 hover:text-white hover:bg-slate-800/50'
                    }`}
                  >
                    <span>{link.name}</span>
                    {link.badge && (
                      <span className="px-1.5 py-0.5 text-[9px] font-black bg-gradient-to-r from-amber-400 to-orange-500 text-slate-950 rounded-full">
                        {link.badge}
                      </span>
                    )}
                  </Link>
                );
              })}
            </nav>

            {/* Search Bar (Desktop) */}
            <div className="hidden md:block relative flex-1 max-w-xs" ref={searchRef}>
              <form onSubmit={handleSearchSubmit} className="relative">
                <input
                  type="text"
                  placeholder="Search crackers, sparklers, shots..."
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setSearchOpen(true);
                  }}
                  onFocus={() => setSearchOpen(true)}
                  className="w-full bg-[#0b1633] text-sm text-white placeholder-slate-400 pl-9 pr-4 py-2.5 rounded-full border border-slate-700/80 focus:border-amber-400 focus:outline-none focus:ring-2 focus:ring-amber-500/20 transition-all"
                />
                <Search className="w-4 h-4 text-amber-400 absolute left-3 top-3" />
              </form>

              {/* Instant Search Results Dropdown */}
              {searchOpen && searchQuery.trim() && (
                <div className="absolute left-0 right-0 mt-2 bg-[#0b1633] border border-amber-500/40 rounded-2xl shadow-2xl overflow-hidden z-50 max-h-96 overflow-y-auto">
                  {searchResults.length > 0 ? (
                    <>
                      <div className="px-3 py-2 border-b border-slate-800 text-[11px] font-bold text-amber-400 uppercase tracking-wider">
                        Matching Products ({searchResults.length})
                      </div>
                      {searchResults.map((item) => (
                        <Link
                          key={item.productNumber}
                          to={`/product/${item._id || item.productNumber}`}
                          onClick={() => setSearchOpen(false)}
                          className="flex items-center gap-3 p-3 hover:bg-amber-500/10 border-b border-slate-800/60 transition-colors"
                        >
                          <span className="w-7 h-7 flex items-center justify-center text-xs font-bold rounded-lg bg-amber-500/15 text-amber-300 border border-amber-500/30 shrink-0">
                            #{item.productNumber}
                          </span>
                          <div className="flex-1 min-w-0">
                            <div className="text-sm font-semibold text-white truncate">{item.name}</div>
                            <div className="text-[11px] text-slate-400 truncate">{item.category}</div>
                          </div>
                          <div className="text-right shrink-0">
                            <div className="text-sm font-bold text-amber-400">
                              {item.isCall ? 'CALL' : (item.isNetNet ? 'NET NET' : `₹${item.offerPrice}`)}
                            </div>
                            {item.originalPrice && !item.isCall && !item.isNetNet && (
                              <div className="text-[11px] text-slate-500 line-through">₹{item.originalPrice}</div>
                            )}
                          </div>
                        </Link>
                      ))}
                      <div className="p-2.5 bg-[#070e22] text-center">
                        <button
                          onClick={handleSearchSubmit}
                          className="text-xs text-amber-400 hover:underline font-bold"
                        >
                          View all results for "{searchQuery}" →
                        </button>
                      </div>
                    </>
                  ) : (
                    <div className="p-4 text-center text-xs text-slate-400">
                      No products found for "{searchQuery}".
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Right Utility Icons */}
            <div className="flex items-center gap-1.5 sm:gap-2.5">
              <button
                onClick={() => navigate('/shop')}
                className="md:hidden p-2 text-slate-300 hover:text-amber-400 rounded-xl hover:bg-slate-800/50"
                aria-label="Search products"
              >
                <Search className="w-5 h-5" />
              </button>

              {/* Wishlist */}
              <Link
                to="/wishlist"
                className="relative p-2 text-slate-300 hover:text-orange-400 transition-colors rounded-xl hover:bg-slate-800/50"
                title="Wishlist"
                aria-label="Wishlist"
              >
                <Heart className="w-5 h-5" />
                {wishlistCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-orange-500 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                    {wishlistCount}
                  </span>
                )}
              </Link>

              {/* Cart */}
              <Link
                to="/cart"
                className="relative flex items-center gap-2 px-3 py-2 bg-gradient-to-r from-amber-500/15 to-orange-500/15 border border-amber-500/40 hover:border-amber-400 text-amber-300 rounded-xl transition-all"
                title="Shopping Cart"
                aria-label="Shopping Cart"
              >
                <ShoppingBag className="w-5 h-5" />
                <span className="hidden sm:inline text-xs font-bold text-white">Cart</span>
                <span className="bg-gradient-to-r from-amber-400 to-orange-500 text-slate-950 text-xs font-black px-1.5 py-0.5 rounded-full min-w-[20px] text-center">
                  {totalItems}
                </span>
              </Link>

              {/* Account Dropdown */}
              <div className="relative" ref={accountRef}>
                <button
                  onClick={() => setAccountMenuOpen(!accountMenuOpen)}
                  className="flex items-center gap-1 p-2 text-slate-300 hover:text-amber-300 rounded-xl hover:bg-slate-800/50 transition-colors"
                  aria-label="Account menu"
                >
                  <User className="w-5 h-5" />
                  <ChevronDown className="w-3.5 h-3.5 hidden sm:block" />
                </button>

                {accountMenuOpen && (
                  <div className="absolute right-0 mt-2 w-56 bg-[#0b1633] border border-amber-500/30 rounded-2xl shadow-2xl py-2 z-50 divide-y divide-slate-800">
                    <div className="px-4 py-2.5">
                      <div className="text-[11px] text-slate-400">Signed in as</div>
                      <div className="text-sm font-bold text-amber-300 truncate">
                        {isAuthenticated ? user?.name : 'Guest Shopper'}
                      </div>
                      {isAdmin && (
                        <span className="inline-block mt-1 px-2 py-0.5 text-[10px] font-bold bg-amber-500/20 text-amber-300 border border-amber-500/40 rounded">
                          Store Admin
                        </span>
                      )}
                    </div>

                    <div className="py-1">
                      {isAuthenticated ? (
                        <>
                          <Link
                            to="/account"
                            className="flex items-center gap-2 px-4 py-2 text-sm text-slate-200 hover:bg-amber-500/10 hover:text-amber-300"
                          >
                            <User className="w-4 h-4 text-amber-400" />
                            My Profile
                          </Link>
                          <Link
                            to="/account/orders"
                            className="flex items-center gap-2 px-4 py-2 text-sm text-slate-200 hover:bg-amber-500/10 hover:text-amber-300"
                          >
                            <PackageCheck className="w-4 h-4 text-amber-400" />
                            My Orders
                          </Link>
                          {isAdmin && (
                            <Link
                              to="/admin"
                              className="flex items-center gap-2 px-4 py-2 text-sm text-amber-400 hover:bg-amber-500/10 font-semibold"
                            >
                              <ShieldCheck className="w-4 h-4 text-amber-400" />
                              Admin Dashboard
                            </Link>
                          )}
                        </>
                      ) : (
                        <>
                          <Link
                            to="/login"
                            className="block px-4 py-2 text-sm text-amber-300 font-bold hover:bg-amber-500/10"
                          >
                            Customer Login
                          </Link>
                          <Link
                            to="/register"
                            className="block px-4 py-2 text-sm text-slate-300 hover:bg-amber-500/10"
                          >
                            Create Account
                          </Link>
                          <Link
                            to="/admin/login"
                            className="flex items-center gap-2 px-4 py-2 text-xs text-slate-400 hover:bg-amber-500/10 hover:text-amber-300"
                          >
                            <ShieldCheck className="w-3.5 h-3.5" />
                            Admin Portal
                          </Link>
                        </>
                      )}
                    </div>

                    {isAuthenticated && (
                      <div className="py-1">
                        <button
                          onClick={logout}
                          className="flex items-center gap-2 w-full text-left px-4 py-2 text-sm text-orange-400 hover:bg-slate-800/70"
                        >
                          <LogOut className="w-4 h-4" />
                          Sign Out
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>

          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-[#060d1f] border-b border-amber-500/30 px-4 pt-3 pb-6 space-y-3">
            <form onSubmit={handleSearchSubmit} className="relative mb-3">
              <input
                type="text"
                placeholder="Search crackers by name or number..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-[#0b1633] text-sm text-white placeholder-slate-400 pl-9 pr-4 py-2.5 rounded-xl border border-slate-700 focus:border-amber-400 focus:outline-none"
              />
              <Search className="w-4 h-4 text-amber-400 absolute left-3 top-3.5" />
            </form>

            <div className="grid grid-cols-2 gap-2 pb-2">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`p-3 rounded-xl text-sm font-semibold flex items-center justify-between ${
                    location.pathname === link.path
                      ? 'bg-amber-500/15 text-amber-300 border border-amber-500/40'
                      : 'bg-[#0b1633] text-slate-200 hover:bg-slate-800'
                  }`}
                >
                  <span>{link.name}</span>
                  {link.badge && (
                    <span className="text-[9px] bg-gradient-to-r from-amber-400 to-orange-500 text-slate-950 px-1.5 py-0.5 rounded-full font-black">
                      {link.badge}
                    </span>
                  )}
                </Link>
              ))}
            </div>

            <div className="pt-3 border-t border-slate-800 flex items-center justify-between text-xs">
              <a
                href="tel:7094183836"
                className="flex items-center gap-1.5 text-amber-300 font-bold"
              >
                <Phone className="w-4 h-4" /> Call: 7094183836
              </a>
              <a
                href="https://wa.me/917094183836"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-emerald-400 font-bold"
              >
                <MessageCircle className="w-4 h-4" /> WhatsApp Enquiry
              </a>
            </div>
          </div>
        )}
      </header>
    </>
  );
};

export default Navbar;
