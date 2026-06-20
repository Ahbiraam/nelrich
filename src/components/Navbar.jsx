import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ShoppingCart, Search, Menu, X, ChevronDown } from 'lucide-react'
import { useCart } from '../context/CartContext'
import { motion, AnimatePresence } from 'framer-motion'

const navLinks = [
  { label: 'Home', path: '/' },
  { label: 'About Us', path: '/about' },
  {
    label: 'Products', path: '/products',
    dropdown: [
      { label: 'White Puttu Podi Normal', path: '/products' },
      { label: 'White Puttu Podi Steamed', path: '/products' },
      { label: 'Appam Idiyappam Pathiri Podi', path: '/products' },
    ],
  },
  { label: 'Recipes', path: '/recipes' },
  { label: 'Contact Us', path: '/contact' },
]

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [activeDropdown, setActiveDropdown] = useState(null)
  const [searchOpen, setSearchOpen] = useState(false)
  const { cartCount, setCartOpen } = useCart()
  const location = useLocation()

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => { setMobileOpen(false) }, [location])

  return (
    <>
      {/* Announcement bar */}
      <div className="bg-brand-green text-white text-xs py-2 text-center tracking-widest font-medium">
        <span className="hidden sm:inline">
          <span className="mr-6">🌿 100% Natural</span>
          <span className="mr-6">🚫 No Preservatives</span>
          <span className="mr-8">📦 Hygienically Packed</span>
        </span>
        <span>Made with ❤️ in Kerala</span>
      </div>

      {/* Main Navbar */}
      <nav className={`sticky top-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white/95 backdrop-blur-md shadow-md' : 'bg-white'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">

            {/* Logo */}
            <Link to="/" className="flex items-center group shrink-0">
              <img 
                src="/images/logo.jpg" 
                alt="Nel Rich Logo" 
                className="h-12 sm:h-14 w-auto object-contain group-hover:scale-105 transition-transform duration-200" 
              />
            </Link>

            {/* Desktop Nav */}
            <div className="hidden lg:flex items-center gap-0.5">
              {navLinks.map((link) => (
                <div
                  key={link.label}
                  className="relative"
                  onMouseEnter={() => link.dropdown && setActiveDropdown(link.label)}
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  <Link
                    to={link.path}
                    className={`relative flex items-center gap-1 px-3 py-2 text-sm font-medium rounded-md transition-colors duration-200 ${
                      location.pathname === link.path
                        ? 'text-brand-red'
                        : 'text-slate-700 hover:text-brand-red'
                    }`}
                  >
                    {link.label}
                    {link.dropdown && <ChevronDown className="w-3 h-3 opacity-60" />}
                    {location.pathname === link.path && (
                      <span className="absolute bottom-0 left-3 right-3 h-0.5 bg-brand-red rounded-full" />
                    )}
                  </Link>

                  {link.dropdown && (
                    <div className={`absolute top-full left-0 mt-1 bg-white rounded-xl shadow-2xl border border-slate-100 py-2 w-60 transition-all duration-200 ${
                      activeDropdown === link.label ? 'opacity-100 visible translate-y-0' : 'opacity-0 invisible -translate-y-2'
                    }`}>
                      {link.dropdown.map((item) => (
                        <Link
                          key={item.label}
                          to={item.path}
                          className="flex items-center gap-2 px-4 py-2.5 text-sm text-slate-600 hover:text-brand-red hover:bg-brand-cream transition-colors"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-brand-gold shrink-0" />
                          {item.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Actions */}
            <div className="flex items-center gap-2">
              <button
                id="search-btn"
                onClick={() => setSearchOpen(!searchOpen)}
                className="p-2 text-slate-600 hover:text-brand-red transition-colors hidden sm:flex rounded-full hover:bg-brand-cream"
              >
                <Search className="w-5 h-5" />
              </button>

              <button
                id="cart-btn"
                onClick={() => setCartOpen(true)}
                className="relative p-2 text-slate-600 hover:text-brand-red transition-colors rounded-full hover:bg-brand-cream"
              >
                <ShoppingCart className="w-5 h-5" />
                {cartCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 bg-brand-red text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold leading-none">
                    {cartCount}
                  </span>
                )}
              </button>

              <Link
                to="/products"
                id="shop-now-btn"
                className="hidden sm:flex bg-brand-red hover:bg-brand-redDark text-white text-sm font-semibold px-5 py-2 rounded-full transition-all duration-200 hover:shadow-lg hover:shadow-red-200 hover:-translate-y-0.5"
              >
                Shop Now
              </Link>

              <button
                id="mobile-menu-btn"
                onClick={() => setMobileOpen(!mobileOpen)}
                className="lg:hidden p-2 text-slate-600 rounded-full hover:bg-brand-cream"
              >
                {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>

          {/* Search Bar */}
          <AnimatePresence>
            {searchOpen && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="overflow-hidden border-t border-slate-100"
              >
                <div className="py-3 flex gap-2">
                  <input
                    id="search-input"
                    type="text"
                    placeholder="Search products, recipes..."
                    autoFocus
                    className="flex-1 px-4 py-2 border border-slate-200 rounded-full text-sm focus:outline-none focus:border-brand-red focus:ring-2 focus:ring-brand-red/10 transition-all"
                  />
                  <button className="bg-brand-red text-white px-5 py-2 rounded-full text-sm font-semibold hover:bg-brand-redDark transition-colors">
                    Search
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
              className="lg:hidden bg-white border-t border-slate-100 overflow-hidden shadow-lg"
            >
              <div className="px-4 py-4 space-y-1">
                {navLinks.map((link) => (
                  <div key={link.label}>
                    <Link
                      to={link.path}
                      className={`flex items-center justify-between px-4 py-3 text-sm font-medium rounded-xl transition-colors ${
                        location.pathname === link.path
                          ? 'bg-red-50 text-brand-red'
                          : 'text-slate-700 hover:bg-brand-cream'
                      }`}
                    >
                      {link.label}
                      {link.dropdown && <ChevronDown className="w-4 h-4 opacity-50" />}
                    </Link>
                    {link.dropdown && (
                      <div className="pl-4 mt-1 space-y-0.5">
                        {link.dropdown.map((item) => (
                          <Link
                            key={item.label}
                            to={item.path}
                            className="flex items-center gap-2 px-4 py-2 text-xs text-slate-500 hover:text-brand-red rounded-lg transition-colors"
                          >
                            <span className="w-1 h-1 rounded-full bg-brand-gold" />
                            {item.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
                <div className="pt-2 border-t border-slate-100">
                  <Link
                    to="/products"
                    className="flex items-center justify-center bg-brand-red text-white text-sm font-semibold px-4 py-3 rounded-xl hover:bg-brand-redDark transition-colors"
                  >
                    Shop Now →
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </>
  )
}
