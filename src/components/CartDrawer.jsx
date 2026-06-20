import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Plus, Minus, ShoppingBag, Trash2, ArrowRight } from 'lucide-react'
import { useCart } from '../context/CartContext'
import { Link } from 'react-router-dom'

export default function CartDrawer() {
  const { cartItems, cartOpen, setCartOpen, updateQuantity, removeFromCart, total, clearCart } = useCart()
  const [isCheckout, setIsCheckout] = useState(false)
  const [formData, setFormData] = useState({ name: '', phone: '', address: '' })

  const handleWhatsAppCheckout = () => {
    if (!formData.name || !formData.phone || !formData.address) return

    const orderDetails = cartItems.map(item => `${item.name} (${item.weight}) x ${item.quantity}`).join('%0A')
    const customerDetails = `*Customer Details:*%0AName: ${formData.name}%0APhone: ${formData.phone}%0AAddress: ${formData.address}`
    
    const message = `*New Order Enquiry!*%0A%0A*Enquiry Details:*%0A${orderDetails}%0A%0A${customerDetails}`
    
    window.open(`https://wa.me/919292493930?text=${message}`, '_blank')
    clearCart()
    setFormData({ name: '', phone: '', address: '' })
    setIsCheckout(false)
    setCartOpen(false)
  }

  // Reset checkout state when drawer closes
  if (!cartOpen && isCheckout) {
    setIsCheckout(false)
  }

  return (
    <AnimatePresence>
      {cartOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setCartOpen(false)}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
          />
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            className="fixed right-0 top-0 h-full w-full sm:w-96 bg-white z-50 flex flex-col shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100 bg-brand-cream">
              <div className="flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 text-brand-red" />
                <h2 className="font-serif text-lg font-bold text-slate-800">Enquiry List</h2>
                {cartItems.length > 0 && (
                  <span className="bg-brand-red text-white text-[11px] px-2 py-0.5 rounded-full font-bold">{cartItems.length}</span>
                )}
              </div>
              <button id="cart-close-btn" onClick={() => setCartOpen(false)} className="p-2 rounded-full hover:bg-white transition-colors">
                <X className="w-5 h-5 text-slate-500" />
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto p-5">
              {cartItems.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-center gap-5">
                  <div className="w-24 h-24 bg-brand-cream rounded-full flex items-center justify-center">
                    <ShoppingBag className="w-10 h-10 text-slate-200" />
                  </div>
                  <div>
                    <p className="font-serif text-xl text-slate-600 font-semibold mb-1">Your enquiry list is empty</p>
                    <p className="text-sm text-slate-400">Add your favourite Kerala products</p>
                  </div>
                  <Link to="/products" onClick={() => setCartOpen(false)}
                    className="bg-brand-red text-white px-7 py-2.5 rounded-full text-sm font-semibold hover:bg-brand-redDark transition-colors">
                    Shop Now
                  </Link>
                </div>
              ) : isCheckout ? (
                <div className="space-y-4">
                  <h3 className="font-serif text-xl font-bold text-slate-800 mb-4">Delivery Details</h3>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-500 mb-1">Full Name *</label>
                      <input type="text" required value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full border border-slate-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-brand-red focus:ring-1 focus:ring-brand-red bg-white" placeholder="John Doe" />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-500 mb-1">Phone Number *</label>
                      <input type="tel" required value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} className="w-full border border-slate-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-brand-red focus:ring-1 focus:ring-brand-red bg-white" placeholder="+91 92924 93930" />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-500 mb-1">Full Address *</label>
                      <textarea required value={formData.address} onChange={e => setFormData({...formData, address: e.target.value})} rows="4" className="w-full border border-slate-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-brand-red focus:ring-1 focus:ring-brand-red bg-white" placeholder="House/Flat No., Street, City, PIN" />
                    </div>
                  </div>
                </div>
              ) : (
                <AnimatePresence mode="popLayout">
                  <div className="space-y-3">
                    {cartItems.map((item) => (
                      <motion.div key={item.id} layout initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, x: 60 }}
                        className="flex gap-3 p-3 bg-brand-cream rounded-2xl border border-slate-100">
                        <div className="w-16 h-16 bg-white rounded-xl overflow-hidden shrink-0 flex items-center justify-center border border-slate-100">
                          <img src={item.image} alt={item.name} className="w-full h-full object-contain p-1"
                            onError={(e) => { e.target.src = 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" fill="%23f3f4f6"/><text x="50" y="60" text-anchor="middle" font-size="30">🌾</text></svg>' }} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-semibold text-slate-800 leading-snug">{item.nameShort || item.name}</p>
                          <p className="text-xs text-slate-400 mb-2">{item.weight}</p>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center bg-white rounded-full border border-slate-200 overflow-hidden">
                              <button onClick={() => updateQuantity(item.id, item.quantity - 1)} id={`qty-dec-${item.id}`}
                                className="px-2.5 py-1.5 hover:bg-slate-50 transition-colors text-slate-500 hover:text-brand-red">
                                <Minus className="w-3 h-3" />
                              </button>
                              <span className="text-sm font-bold text-slate-800 px-2">{item.quantity}</span>
                              <button onClick={() => updateQuantity(item.id, item.quantity + 1)} id={`qty-inc-${item.id}`}
                                className="px-2.5 py-1.5 hover:bg-slate-50 transition-colors text-slate-500 hover:text-brand-green">
                                <Plus className="w-3 h-3" />
                              </button>
                            </div>
                            <div className="flex items-center gap-2">
                              <button onClick={() => removeFromCart(item.id)} id={`remove-${item.id}`}
                                className="p-1 text-slate-300 hover:text-red-400 transition-colors">
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </AnimatePresence>
              )}
            </div>

            {/* Footer */}
            {cartItems.length > 0 && (
              <div className="border-t border-slate-100 p-5 space-y-3 bg-white">
                <div className="flex items-center justify-between py-1">
                  <span className="text-slate-500 text-sm">Total Items</span>
                  <span className="font-bold text-xl text-slate-800">{cartItems.reduce((s, i) => s + i.quantity, 0)}</span>
                </div>
                {isCheckout ? (
                  <>
                    <button onClick={handleWhatsAppCheckout} disabled={!formData.name || !formData.phone || !formData.address}
                      className="w-full bg-[#25D366] hover:bg-[#128C7E] disabled:opacity-50 text-white font-bold py-3.5 rounded-full flex items-center justify-center gap-2 transition-all shadow-lg shadow-green-200 text-sm">
                      Send to WhatsApp <ArrowRight className="w-4 h-4" />
                    </button>
                    <button onClick={() => setIsCheckout(false)}
                      className="w-full text-xs text-slate-400 hover:text-slate-600 py-1 transition-colors">
                      Back to Enquiry List
                    </button>
                  </>
                ) : (
                  <>
                    <p className="text-xs text-slate-400 flex items-center gap-1">
                      <span className="text-green-500">✓</span> Delivery available across India
                    </p>
                    <button onClick={() => setIsCheckout(true)} id="checkout-btn"
                      className="w-full bg-brand-red hover:bg-brand-redDark text-white font-bold py-3.5 rounded-full flex items-center justify-center gap-2 transition-all hover:shadow-xl hover:shadow-red-200 text-sm">
                      Proceed to Enquiry <ArrowRight className="w-4 h-4" />
                    </button>
                    <button onClick={clearCart} id="clear-cart-btn"
                      className="w-full text-xs text-slate-400 hover:text-slate-600 py-1 transition-colors">
                      Clear all items
                    </button>
                  </>
                )}
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
