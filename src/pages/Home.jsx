import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight, Check, Leaf, Shield, Clock, ChefHat, Package } from 'lucide-react'
import { useCart } from '../context/CartContext'
import { products } from '../data/products'
import { recipes } from '../data/recipes'
import aboutImg from '../assets/about.jpeg'

const fadeUp = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } } }
const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.1 } } }

const features = [
  { icon: Leaf,    label: '100% Natural',      desc: 'Made from premium quality rice',           color: 'text-emerald-300' },
  { icon: Shield,  label: 'No Preservatives',  desc: 'Absolutely no harmful additives',          color: 'text-sky-300' },
  { icon: Package, label: 'Hygienically Packed', desc: "Packed with care for your family's health", color: 'text-amber-300' },
  { icon: ChefHat, label: 'Traditional Taste', desc: 'Authentic taste of Kerala',                color: 'text-rose-300' },
  { icon: Clock,   label: 'Easy to Cook',      desc: 'Save time in kitchen, enjoy more',         color: 'text-purple-300' },
]

const recipeGrads = [
  'from-emerald-700 to-emerald-900',
  'from-amber-700 to-orange-900',
  'from-teal-700 to-teal-900',
  'from-rose-800 to-rose-950',
]

function ProductCard({ product, onAdd }) {
  return (
    <motion.div variants={fadeUp} whileHover={{ y: -10 }}
      className="group relative flex flex-col justify-between p-5 rounded-3xl transition-all duration-500 hover:bg-white/50 hover:shadow-[0_20px_40px_-15px_rgba(0,0,0,0.05)]">
      <div className="relative h-56 flex items-center justify-center mb-6 overflow-visible z-10">
        <div className="absolute inset-0 bg-brand-gold/10 rounded-full blur-2xl group-hover:bg-brand-red/15 transition-colors duration-500 scale-75" />
        <motion.img 
          src={product.image} 
          alt={product.name}
          className="relative h-full w-full object-contain mix-blend-multiply group-hover:scale-110 group-hover:-translate-y-3 transition-all duration-500 ease-out"
          onError={(e) => { e.target.style.display = 'none'; e.target.parentElement.insertAdjacentHTML('beforeend', '<div class="flex flex-col items-center gap-2"><span style="font-size:3rem">🌾</span></div>') }} 
        />
        {product.badge && (
          <span className="absolute top-0 right-0 bg-brand-red text-white text-[10px] font-bold px-3 py-1.5 rounded-full shadow-lg shadow-red-200/50 z-20">
            {product.badge}
          </span>
        )}
      </div>
      <div className="relative z-20">
        <h3 className="font-serif text-[17px] font-bold text-slate-800 leading-snug mb-1 group-hover:text-brand-red transition-colors">{product.name}</h3>
        <p className="text-sm text-slate-500 mb-5 font-medium">{product.weight}</p>
        <div className="flex items-center justify-end">
          <motion.button 
            whileTap={{ scale: 0.85 }}
            onClick={() => onAdd(product)} 
            id={`home-add-${product.id}`}
            className="w-11 h-11 bg-slate-900 group-hover:bg-brand-red text-white rounded-full flex items-center justify-center transition-colors duration-300 shadow-lg shadow-slate-200 group-hover:shadow-red-200">
            <ArrowRight className="w-4 h-4 group-hover:-rotate-45 transition-transform duration-300" />
          </motion.button>
        </div>
      </div>
    </motion.div>
  )
}

export default function Home() {
  const { addToCart } = useCart()
  const [activeHeroIdx, setActiveHeroIdx] = useState(0)

  const heroShowcase = [
    { id: 1, image: '/images/products/puttu-normal.png', name: 'White Puttu Podi' },
    { id: 2, image: '/images/products/puttu-steamed.png', name: 'Steamed Puttu Podi' },
    { id: 3, image: '/images/products/appam-podi.png', name: 'Appam & Pathiri Podi' },
  ]

  return (
    <div className="overflow-hidden">

      {/* ── HERO ─────────────────────────────────────────── */}
      <section className="relative bg-gradient-to-br from-[#FAF8F5] via-white to-amber-50/60 min-h-[88vh] flex items-center">
        <div className="absolute -top-40 -left-40 w-[500px] h-[500px] rounded-full bg-brand-gold/8 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-20 right-0 w-96 h-96 rounded-full bg-brand-red/5 blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20 w-full">
          <div className="grid lg:grid-cols-2 gap-12 items-center">

            {/* Left — Text */}
            <motion.div initial="hidden" animate="visible" variants={stagger} className="space-y-7">
              <motion.div variants={fadeUp}>
                <span className="inline-flex items-center gap-2 border border-brand-red/25 bg-brand-red/5 text-brand-red text-[11px] font-bold tracking-[0.2em] px-4 py-2 rounded-full uppercase">
                  <Leaf className="w-3.5 h-3.5" /> Authentic Taste of Kerala
                </span>
              </motion.div>
              <motion.h1 variants={fadeUp} className="font-serif text-5xl sm:text-6xl xl:text-7xl font-bold text-slate-800 leading-[1.05]">
                Tradition in<br /><em className="text-brand-red not-italic">Every Grain</em>
              </motion.h1>
              <motion.p variants={fadeUp} className="text-slate-500 text-lg leading-relaxed max-w-md">
                Premium quality rice powders crafted for your everyday Kerala breakfast. Taste the heritage of God's Own Country in every bite.
              </motion.p>
              <motion.div variants={fadeUp} className="flex flex-wrap gap-3 pt-1">
                <Link to="/products" id="hero-shop-btn"
                  className="flex items-center gap-2 bg-brand-red hover:bg-brand-redDark text-white font-bold px-8 py-3.5 rounded-full transition-all hover:shadow-2xl hover:shadow-red-200 hover:-translate-y-0.5">
                  Shop Now <ArrowRight className="w-4 h-4" />
                </Link>
                <Link to="/products" id="hero-explore-btn"
                  className="flex items-center gap-2 border-2 border-brand-red text-brand-red hover:bg-brand-red hover:text-white font-bold px-8 py-3.5 rounded-full transition-all">
                  Explore Products
                </Link>
              </motion.div>
              <motion.div variants={fadeUp} className="flex flex-wrap gap-x-6 gap-y-2">
                {['100% Natural', 'No Preservatives', 'Hygienically Packed'].map((tag) => (
                  <span key={tag} className="flex items-center gap-2 text-sm text-slate-600">
                    <span className="w-5 h-5 rounded-full bg-brand-green flex items-center justify-center shrink-0">
                      <Check className="w-3 h-3 text-white" strokeWidth={3} />
                    </span>
                    {tag}
                  </span>
                ))}
              </motion.div>
            </motion.div>

            {/* Right — Interactive Product Showcase */}
            <motion.div initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.9, delay: 0.2 }}
              className="relative hidden lg:flex flex-col items-center justify-center h-[520px]">
              
              <div className="relative w-full h-[400px] flex items-center justify-center mb-4">
                <div className="absolute w-[380px] h-[380px] rounded-full border-2 border-dashed border-brand-gold/20 animate-[spin_40s_linear_infinite]" />
                <div className="absolute w-[260px] h-[260px] rounded-full bg-brand-red/5" />
                
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeHeroIdx}
                    initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
                    animate={{ opacity: 1, scale: 1, rotate: 0 }}
                    exit={{ opacity: 0, scale: 0.8, rotate: 5 }}
                    transition={{ duration: 0.4, ease: 'easeOut' }}
                    className="relative z-10 flex flex-col items-center justify-center w-full h-full cursor-pointer"
                    onClick={() => setActiveHeroIdx((prev) => (prev + 1) % heroShowcase.length)}
                  >
                    <img 
                      src={heroShowcase[activeHeroIdx].image} 
                      alt={heroShowcase[activeHeroIdx].name} 
                      className="h-80 object-contain mix-blend-multiply"
                    />
                    <motion.div 
                      initial={{ y: 10, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ delay: 0.2 }}
                      className="absolute bottom-2 bg-white/90 backdrop-blur-md px-6 py-2 rounded-full shadow-lg border border-brand-red/10"
                    >
                      <p className="font-serif font-bold text-slate-800 text-[15px]">{heroShowcase[activeHeroIdx].name}</p>
                    </motion.div>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Thumbnails */}
              <div className="flex items-center gap-5 z-20">
                {heroShowcase.map((item, idx) => (
                  <button
                    key={item.id}
                    onClick={() => setActiveHeroIdx(idx)}
                    className={`relative w-20 h-20 rounded-2xl p-2 transition-all duration-300 ${
                      activeHeroIdx === idx 
                        ? 'bg-white shadow-xl shadow-brand-red/20 border-2 border-brand-red scale-110 -translate-y-2' 
                        : 'bg-white/60 hover:bg-white border border-slate-200 hover:-translate-y-1 hover:shadow-md'
                    }`}
                  >
                    <img 
                      src={item.image} 
                      alt={item.name} 
                      className="w-full h-full object-contain mix-blend-multiply"
                    />
                  </button>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── TRUST STRIP ──────────────────────────────────── */}
      <section className="bg-white border-y border-slate-100 py-4">
        <div className="max-w-5xl mx-auto px-4">
          <div className="flex flex-wrap justify-center items-center gap-x-10 gap-y-3">
            {[['🌿','100% Natural'],['🚫','No Preservatives'],['🛡️','Hygienically Packed'],['🌾','Traditional Process'],['⭐','Premium Quality']].map(([icon, text]) => (
              <div key={text} className="flex items-center gap-2 text-sm text-slate-500 font-medium"><span>{icon}</span>{text}</div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FEATURED PRODUCTS ────────────────────────────── */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-12">
            <div>
              <div className="flex items-center gap-3 mb-3">
                <span className="w-10 h-px bg-brand-red" />
                <span className="text-brand-red text-xs font-bold tracking-[0.25em] uppercase">Our Products</span>
              </div>
              <h2 className="font-serif text-4xl sm:text-5xl font-bold text-slate-800">Made for Your<br />Traditional Delights</h2>
            </div>
            <Link to="/products" id="view-all-products-btn"
              className="hidden sm:flex items-center gap-2 text-sm font-semibold text-brand-red border border-brand-red/30 px-5 py-2.5 rounded-full hover:bg-brand-red hover:text-white transition-all">
              View All Products <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}
            className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} onAdd={addToCart} />
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── FEATURES STRIP ───────────────────────────────── */}
      <section className="bg-brand-green py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-8 lg:gap-4">
            {features.map(({ icon: Icon, label, desc, color }, i) => (
              <motion.div key={label} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08, duration: 0.5 }} viewport={{ once: true }}
                className="flex flex-col items-center text-center gap-3">
                <div className={`w-14 h-14 rounded-2xl bg-white/10 flex items-center justify-center ${color}`}>
                  <Icon className="w-7 h-7" />
                </div>
                <div>
                  <p className="text-white font-semibold text-sm leading-snug">{label}</p>
                  <p className="text-white/50 text-xs mt-1 leading-relaxed">{desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── RECIPES ──────────────────────────────────────── */}
      <section className="py-20 bg-[#FAF8F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-12">
            <div>
              <div className="flex items-center gap-3 mb-3">
                <span className="w-10 h-px bg-brand-red" />
                <span className="text-brand-red text-xs font-bold tracking-[0.25em] uppercase">Taste of Kerala</span>
              </div>
              <h2 className="font-serif text-4xl sm:text-5xl font-bold text-slate-800">The Perfect Start<br />to Your Day</h2>
            </div>
            <Link to="/recipes" id="explore-recipes-home-btn"
              className="hidden sm:flex items-center gap-2 text-sm font-semibold text-brand-red border border-brand-red/30 px-5 py-2.5 rounded-full hover:bg-brand-red hover:text-white transition-all">
              Explore Recipes <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}
            className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {recipes.map((recipe, i) => (
              <motion.div key={recipe.id} variants={fadeUp}
                className="group relative rounded-2xl overflow-hidden h-64 cursor-pointer">
                <div className={`absolute inset-0 bg-gradient-to-br ${recipeGrads[i % 4]}`}>
                  <img src={recipe.image} alt={recipe.name}
                    className="w-full h-full object-cover mix-blend-overlay group-hover:scale-110 transition-transform duration-500 opacity-80"
                    onError={(e) => { e.target.style.display = 'none' }} />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-5 text-white">
                  <p className="text-[10px] font-bold tracking-widest uppercase text-white/55 mb-1">{recipe.time} · Serves {recipe.servings}</p>
                  <h3 className="font-serif text-xl font-bold leading-tight mb-1">{recipe.name}</h3>
                  <p className="text-xs text-white/65 line-clamp-2 leading-relaxed">{recipe.description}</p>
                </div>
                <Link to="/recipes" className="absolute inset-0" id={`recipe-card-${recipe.id}`} />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── ABOUT TEASER ─────────────────────────────────── */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
              className="relative rounded-3xl overflow-hidden h-[420px] order-2 lg:order-1">
              <div className="absolute inset-0 bg-gradient-to-br from-brand-green to-brand-greenDark flex items-center justify-center">
                <span className="text-9xl opacity-20">🌾</span>
              </div>
              <img src={aboutImg} alt="About Nel Rich"
                className="absolute inset-0 w-full h-full object-cover opacity-90"
                onError={(e) => { e.target.style.display = 'none' }} />
              <div className="absolute inset-0 bg-gradient-to-tr from-brand-greenDark/60 to-transparent" />
              <div className="absolute bottom-6 left-6 text-white">
                <p className="font-serif text-2xl font-bold drop-shadow">God's Own Country</p>
                <p className="text-white/70 text-sm">Kerala, India — Since 2004</p>
              </div>
            </motion.div>

            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}
              className="space-y-6 order-1 lg:order-2">
              <motion.div variants={fadeUp} className="flex items-center gap-3">
                <span className="w-10 h-px bg-brand-red" />
                <span className="text-brand-red text-xs font-bold tracking-[0.25em] uppercase">About Nel Rich</span>
              </motion.div>
              <motion.h2 variants={fadeUp} className="font-serif text-4xl sm:text-5xl font-bold text-slate-800 leading-tight">
                Rooted in Kerala,<br />Made for You.
              </motion.h2>
              <motion.p variants={fadeUp} className="text-slate-500 leading-relaxed">
                Nel Rich brings you the goodness of carefully selected rice, processed with traditional methods and modern hygiene. Every pack carries the rich heritage of Kerala to your kitchen.
              </motion.p>
              <motion.ul variants={stagger} className="space-y-2.5">
                {['Carefully selected rice', 'Traditional processing', 'Modern hygienic packing', 'Consistent quality'].map((item) => (
                  <motion.li key={item} variants={fadeUp} className="flex items-center gap-3 text-sm text-slate-600">
                    <span className="w-5 h-5 rounded-full bg-brand-red/10 flex items-center justify-center shrink-0">
                      <Check className="w-3 h-3 text-brand-red" strokeWidth={3} />
                    </span>
                    {item}
                  </motion.li>
                ))}
              </motion.ul>
              <motion.div variants={fadeUp} className="pt-2">
                <p className="italic text-brand-gold font-serif text-sm mb-4">— Nel Rich Promise</p>
                <Link to="/about" id="know-more-about-btn"
                  className="inline-flex items-center gap-2 border-2 border-brand-red text-brand-red hover:bg-brand-red hover:text-white font-bold px-7 py-3 rounded-full transition-all">
                  Know More About Us <ArrowRight className="w-4 h-4" />
                </Link>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  )
}
