import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Star, Check, Plus, Minus, ShoppingCart, ArrowRight, Leaf } from 'lucide-react'
import { Link } from 'react-router-dom'
import { products, categories } from '../data/products'
import { useCart } from '../context/CartContext'

const fadeUp = { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5 } } }
const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.08 } } }

function StarRating({ rating }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => (
        <Star key={i} className={`w-3.5 h-3.5 ${i <= Math.floor(rating) ? 'text-amber-400 fill-amber-400' : 'text-slate-200 fill-slate-200'}`} />
      ))}
    </div>
  )
}

function ProductModal({ product, onClose, onAdd }) {
  const [selectedSize, setSelectedSize] = useState(product.sizes[0])
  const [quantity, setQuantity] = useState(1)
  const price = product.prices?.[selectedSize] ?? product.price

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
      onClick={onClose}>
      <motion.div initial={{ scale: 0.92, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.92, opacity: 0 }}
        transition={{ type: 'spring', stiffness: 300, damping: 28 }}
        onClick={(e) => e.stopPropagation()}
        className="bg-white rounded-3xl max-w-3xl w-full max-h-[92vh] overflow-y-auto shadow-2xl">
        <div className="grid md:grid-cols-2">
          {/* Image */}
          <div className="relative bg-gradient-to-br from-[#FAF8F5] to-white p-8 flex items-center justify-center rounded-t-3xl md:rounded-l-3xl md:rounded-tr-none min-h-[300px]">
            <button onClick={onClose} id="modal-close-btn"
              className="absolute top-4 right-4 w-8 h-8 bg-white shadow-md rounded-full flex items-center justify-center hover:bg-slate-100 transition-colors">
              <X className="w-4 h-4 text-slate-500" />
            </button>
            <img src={product.image} alt={product.name} className="h-56 object-contain drop-shadow-2xl"
              onError={(e) => { e.target.style.display = 'none'; e.target.parentElement.insertAdjacentHTML('beforeend', '<div style="font-size:5rem">🌾</div>') }} />
          </div>
          {/* Details */}
          <div className="p-6 lg:p-8">
            <span className="inline-block text-xs font-bold text-brand-red tracking-widest uppercase bg-brand-red/10 px-3 py-1 rounded-full mb-3">{product.badge}</span>
            <h2 className="font-serif text-2xl font-bold text-slate-800 mb-2 leading-tight">{product.name}</h2>
            <div className="flex items-center gap-2 mb-4">
              <StarRating rating={product.rating} />
              <span className="text-sm font-semibold text-slate-700">{product.rating}</span>
              <span className="text-xs text-slate-400">({product.reviews} reviews)</span>
            </div>
            <p className="text-sm text-slate-500 leading-relaxed mb-5">{product.longDescription}</p>

            {/* Size selector */}
            <div className="mb-4">
              <p className="text-xs font-bold text-slate-600 uppercase tracking-wider mb-2.5">Select Size</p>
              <div className="flex gap-2 flex-wrap">
                {product.sizes.map((size) => (
                  <button key={size} onClick={() => setSelectedSize(size)} id={`size-${product.id}-${size}`}
                    className={`px-4 py-1.5 rounded-full text-sm font-bold border-2 transition-all ${selectedSize === size ? 'border-brand-red bg-brand-red text-white' : 'border-slate-200 text-slate-600 hover:border-brand-red hover:text-brand-red'}`}>
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Qty */}
            <div className="flex items-center gap-4 mb-5">
              <div className="flex items-center bg-slate-100 rounded-full overflow-hidden">
                <button onClick={() => setQuantity(q => Math.max(1, q - 1))} id={`modal-dec-${product.id}`}
                  className="px-3 py-2 hover:bg-slate-200 transition-colors"><Minus className="w-4 h-4 text-slate-600" /></button>
                <span className="px-4 font-bold text-slate-800 text-base">{quantity}</span>
                <button onClick={() => setQuantity(q => q + 1)} id={`modal-inc-${product.id}`}
                  className="px-3 py-2 hover:bg-slate-200 transition-colors"><Plus className="w-4 h-4 text-slate-600" /></button>
              </div>
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-1.5 mb-5">
              {product.tags.map((tag) => (
                <span key={tag} className="flex items-center gap-1 text-xs bg-emerald-50 text-emerald-700 font-semibold px-3 py-1 rounded-full">
                  <Check className="w-3 h-3" /> {tag}
                </span>
              ))}
            </div>

            {/* Nutrition */}
            <div className="bg-[#FAF8F5] rounded-xl p-3 mb-5">
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">Nutrition per 100g</p>
              <div className="grid grid-cols-5 gap-1 text-center">
                {Object.entries(product.nutritionPer100g).map(([k, v]) => (
                  <div key={k}>
                    <p className="text-xs font-bold text-slate-800">{v}</p>
                    <p className="text-[9px] text-slate-400 capitalize mt-0.5">{k}</p>
                  </div>
                ))}
              </div>
            </div>

            <button
              id={`modal-add-${product.id}`}
              onClick={() => {
                for (let i = 0; i < quantity; i++) onAdd({ ...product, price, weight: selectedSize })
                onClose()
              }}
              className="w-full bg-brand-red hover:bg-brand-redDark text-white font-bold py-3.5 rounded-full flex items-center justify-center gap-2 transition-all hover:shadow-xl hover:shadow-red-200 text-sm">
              <ShoppingCart className="w-4 h-4" /> Add to Order List
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}

function ProductCard({ product, onView }) {
  return (
    <motion.div variants={fadeUp} whileHover={{ y: -8 }}
      className="group bg-white rounded-2xl p-4 border border-slate-100 hover:shadow-2xl hover:shadow-slate-200/80 transition-all duration-300 cursor-pointer"
      onClick={() => onView(product)} id={`product-card-${product.id}`}>
      <div className="relative bg-gradient-to-b from-[#FAF8F5] to-white rounded-xl h-56 flex items-center justify-center mb-4 overflow-hidden">
        <img src={product.image} alt={product.name}
          className="h-48 object-contain group-hover:scale-105 transition-transform duration-500"
          onError={(e) => { e.target.style.display = 'none'; e.target.parentElement.insertAdjacentHTML('beforeend', '<div style="font-size:3.5rem">🌾</div>') }} />
        {product.badge && (
          <span className="absolute top-3 right-3 bg-brand-red text-white text-[10px] font-bold px-2.5 py-1 rounded-full">{product.badge}</span>
        )}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
          <span className="bg-white/95 shadow-lg text-brand-red text-xs font-bold px-4 py-2 rounded-full">Quick View</span>
        </div>
      </div>
      <div className="flex items-center gap-2 mb-1.5">
        <StarRating rating={product.rating} />
        <span className="text-xs text-slate-400">({product.reviews})</span>
      </div>
      <h3 className="font-serif text-[15px] font-semibold text-slate-800 leading-snug mb-1">{product.name}</h3>
      <p className="text-xs text-slate-400 mb-4">{product.weight}</p>
      <div className="flex items-center justify-end">
        <div className="w-10 h-10 bg-brand-red text-white rounded-full flex items-center justify-center shadow-md group-hover:shadow-lg group-hover:scale-110 transition-all">
          <ArrowRight className="w-4 h-4" />
        </div>
      </div>
    </motion.div>
  )
}

export default function Products() {
  const [activeFilter, setActiveFilter] = useState('all')
  const [selectedProduct, setSelectedProduct] = useState(null)
  const { addToCart } = useCart()

  const filtered = activeFilter === 'all' ? products : products.filter(p => p.category === activeFilter)

  return (
    <div>
      {/* Banner */}
      <section className="relative bg-brand-green py-24 overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-white/5 blur-3xl" />
        <div className="absolute bottom-0 left-0 w-64 h-64 rounded-full bg-brand-gold/10 blur-2xl" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <span className="inline-flex items-center gap-2 bg-white/10 text-white/80 text-xs font-bold tracking-[0.2em] px-4 py-2 rounded-full uppercase mb-6">
              <Leaf className="w-3.5 h-3.5" /> Premium Rice Powders
            </span>
            <h1 className="font-serif text-5xl sm:text-6xl font-bold text-white mb-4">Our Products</h1>
            <p className="text-white/60 text-lg max-w-xl mx-auto">Crafted with tradition, packed with purity — your perfect Kerala breakfast companion.</p>
          </motion.div>
          <div className="flex items-center justify-center gap-2 mt-8 text-white/40 text-sm">
            <Link to="/" className="hover:text-white/70 transition-colors">Home</Link>
            <span>/</span><span className="text-white/70">Products</span>
          </div>
        </div>
      </section>

      {/* Grid */}
      <section className="py-16 bg-[#FAF8F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Filter tabs */}
          <div className="flex flex-wrap gap-3 mb-10 justify-center">
            {categories.map((cat) => (
              <button key={cat.id} onClick={() => setActiveFilter(cat.id)} id={`filter-${cat.id}`}
                className={`px-6 py-2.5 rounded-full text-sm font-bold transition-all ${
                  activeFilter === cat.id
                    ? 'bg-brand-red text-white shadow-lg shadow-red-200'
                    : 'bg-white text-slate-600 border border-slate-200 hover:border-brand-red hover:text-brand-red'
                }`}>
                {cat.label}
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div key={activeFilter} initial="hidden" animate="visible" variants={stagger}
              className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {filtered.map((product) => (
                <ProductCard key={product.id} product={product} onView={setSelectedProduct} />
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Quality strip */}
      <section className="bg-brand-green py-12">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <p className="font-serif text-3xl font-bold text-white mb-6">Every Pack — A Promise of Purity</p>
          <div className="flex flex-wrap justify-center gap-8">
            {['🌿 100% Natural', '🚫 No Preservatives', '📦 Hygienically Packed', '⭐ Premium Quality'].map((item) => (
              <span key={item} className="text-white/70 font-medium text-sm">{item}</span>
            ))}
          </div>
        </div>
      </section>

      {/* Modal */}
      <AnimatePresence>
        {selectedProduct && (
          <ProductModal product={selectedProduct} onClose={() => setSelectedProduct(null)} onAdd={addToCart} />
        )}
      </AnimatePresence>
    </div>
  )
}
