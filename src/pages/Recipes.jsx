import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight, ArrowLeft, Clock, Users, ChefHat, Leaf, Check, ShoppingCart } from 'lucide-react'
import { Link } from 'react-router-dom'
import { recipes } from '../data/recipes'
import { useCart } from '../context/CartContext'
import { products } from '../data/products'

const fadeUp = { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5 } } }
const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.08 } } }

const recipeGrads = [
  'from-emerald-700 to-emerald-900',
  'from-amber-700 to-orange-900',
  'from-teal-700 to-teal-900',
  'from-rose-800 to-rose-950',
]
const filters = [
  { id: 'all', label: 'All Recipes' },
  { id: 'breakfast', label: 'Breakfast' },
  { id: 'dinner', label: 'Dinner' },
]

function RecipeDetail({ recipe, onBack }) {
  const { addToCart } = useCart()
  const linkedProduct = products.find(p => p.id === recipe.productId)
  const [activeStep, setActiveStep] = useState(0)

  return (
    <motion.div initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -40 }} className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <button onClick={onBack} id="back-to-recipes-btn"
        className="flex items-center gap-2 text-brand-green font-semibold text-sm mb-8 hover:text-brand-red transition-colors group">
        <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" /> Back to all recipes
      </button>

      {/* Header */}
      <div className="grid lg:grid-cols-2 gap-12 mb-12 items-center">
        <div className="relative rounded-3xl overflow-hidden h-80">
          <div className={`absolute inset-0 bg-gradient-to-br ${recipeGrads[recipe.id % 4]}`}>
            <img src={recipe.image} alt={recipe.name}
              className="w-full h-full object-cover mix-blend-overlay opacity-80"
              onError={(e) => { e.target.style.display = 'none' }} />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
          <div className="absolute bottom-5 left-5 text-white">
            <div className="flex gap-4 text-sm mb-2">
              {recipe.tags.map(t => (
                <span key={t} className="bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold">{t}</span>
              ))}
            </div>
          </div>
        </div>
        <div>
          <h2 className="font-serif text-4xl font-bold text-slate-800 mb-4 leading-tight">{recipe.name}</h2>
          <p className="text-slate-500 leading-relaxed mb-6">{recipe.description}</p>
          <div className="grid grid-cols-3 gap-4 p-4 bg-[#FAF8F5] rounded-2xl mb-6">
            {[
              { icon: Clock, label: 'Total Time', value: recipe.time },
              { icon: Users, label: 'Servings', value: `${recipe.servings} persons` },
              { icon: ChefHat, label: 'Difficulty', value: recipe.difficulty },
            ].map(({ icon: Icon, label, value }) => (
              <div key={label} className="text-center">
                <Icon className="w-5 h-5 text-brand-red mx-auto mb-1" />
                <p className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider">{label}</p>
                <p className="text-sm font-bold text-slate-800 mt-0.5">{value}</p>
              </div>
            ))}
          </div>
          {linkedProduct && (
            <div className="flex items-center gap-3 p-3 bg-white border border-slate-100 rounded-2xl">
              <div className="w-12 h-12 bg-[#FAF8F5] rounded-xl flex items-center justify-center shrink-0">
                <span className="text-xl">🌾</span>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs text-slate-400 font-medium">Uses Nel Rich</p>
                <p className="text-sm font-semibold text-slate-800 truncate">{linkedProduct.name}</p>
              </div>
              <button onClick={() => addToCart(linkedProduct)} id={`recipe-add-${linkedProduct.id}`}
                className="flex items-center gap-1 bg-brand-red text-white text-xs font-bold px-3 py-2 rounded-full hover:bg-brand-redDark transition-colors shrink-0">
                <ShoppingCart className="w-3 h-3" /> Add
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="grid lg:grid-cols-5 gap-10">
        {/* Ingredients */}
        <div className="lg:col-span-2">
          <h3 className="font-serif text-2xl font-bold text-slate-800 mb-5">Ingredients</h3>
          <ul className="space-y-2.5">
            {recipe.ingredients.map(({ item, amount }) => (
              <li key={item} className="flex items-start gap-3 text-sm text-slate-600 py-2 border-b border-slate-100 last:border-0">
                <span className="w-5 h-5 rounded-full bg-brand-red/10 flex items-center justify-center shrink-0 mt-0.5">
                  <Check className="w-3 h-3 text-brand-red" strokeWidth={3} />
                </span>
                <span>
                  <span className="font-semibold text-slate-800">{amount}</span> {item}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Steps */}
        <div className="lg:col-span-3">
          <h3 className="font-serif text-2xl font-bold text-slate-800 mb-5">Method</h3>
          <div className="space-y-4">
            {recipe.steps.map(({ step, title, instruction }) => (
              <div key={step}
                onClick={() => setActiveStep(step - 1)}
                id={`step-${step}`}
                className={`rounded-2xl border-2 p-5 cursor-pointer transition-all ${activeStep === step - 1 ? 'border-brand-red bg-red-50' : 'border-slate-100 bg-white hover:border-slate-200'}`}>
                <div className="flex items-center gap-3 mb-2">
                  <span className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold shrink-0 ${activeStep === step - 1 ? 'bg-brand-red text-white' : 'bg-slate-100 text-slate-600'}`}>
                    {step}
                  </span>
                  <h4 className="font-semibold text-slate-800">{title}</h4>
                </div>
                <AnimatePresence>
                  {activeStep === step - 1 && (
                    <motion.p initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}
                      className="text-sm text-slate-600 leading-relaxed pl-11 overflow-hidden">
                      {instruction}
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  )
}

function RecipeCard({ recipe, onSelect, index }) {
  return (
    <motion.div variants={fadeUp} className="group relative rounded-2xl overflow-hidden cursor-pointer" id={`recipe-card-${recipe.id}`}
      onClick={() => onSelect(recipe)}>
      <div className={`absolute inset-0 bg-gradient-to-br ${recipeGrads[index % 4]}`}>
        <img src={recipe.image} alt={recipe.name}
          className="w-full h-full object-cover mix-blend-overlay opacity-80 group-hover:scale-105 transition-transform duration-500"
          onError={(e) => { e.target.style.display = 'none' }} />
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
      <div className="relative p-6 pt-52">
        <div className="flex items-center gap-4 text-white/60 text-[11px] font-bold uppercase tracking-widest mb-2">
          <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{recipe.time}</span>
          <span className="flex items-center gap-1"><Users className="w-3 h-3" />Serves {recipe.servings}</span>
        </div>
        <h3 className="font-serif text-xl font-bold text-white leading-tight mb-1">{recipe.name}</h3>
        <p className="text-white/65 text-xs line-clamp-2 leading-relaxed mb-4">{recipe.description}</p>
        <div className="flex items-center gap-2 text-white font-semibold text-sm group-hover:gap-3 transition-all">
          View Recipe <ArrowRight className="w-4 h-4" />
        </div>
      </div>
    </motion.div>
  )
}

export default function Recipes() {
  const [activeFilter, setActiveFilter] = useState('all')
  const [selectedRecipe, setSelectedRecipe] = useState(null)

  const filtered = activeFilter === 'all' ? recipes : recipes.filter(r => r.category === activeFilter)

  return (
    <div>
      {/* Banner */}
      <section className="relative bg-brand-green py-24 overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-white/5 blur-3xl" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <span className="inline-flex items-center gap-2 bg-white/10 text-white/80 text-xs font-bold tracking-[0.2em] px-4 py-2 rounded-full uppercase mb-6">
              <Leaf className="w-3.5 h-3.5" /> Taste of Kerala
            </span>
            <h1 className="font-serif text-5xl sm:text-6xl font-bold text-white mb-4">Kerala Recipes</h1>
            <p className="text-white/60 text-lg max-w-xl mx-auto">Step-by-step guides to the most beloved Kerala breakfast dishes — made easy with Nel Rich.</p>
          </motion.div>
          <div className="flex items-center justify-center gap-2 mt-8 text-white/40 text-sm">
            <Link to="/" className="hover:text-white/70 transition-colors">Home</Link>
            <span>/</span><span className="text-white/70">Recipes</span>
          </div>
        </div>
      </section>

      <section className="py-16 bg-[#FAF8F5]">
        <AnimatePresence mode="wait">
          {selectedRecipe ? (
            <motion.div key="detail" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <RecipeDetail recipe={selectedRecipe} onBack={() => setSelectedRecipe(null)} />
            </motion.div>
          ) : (
            <motion.div key="grid" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              {/* Filters */}
              <div className="flex flex-wrap gap-3 mb-10 justify-center">
                {filters.map((f) => (
                  <button key={f.id} onClick={() => setActiveFilter(f.id)} id={`recipe-filter-${f.id}`}
                    className={`px-6 py-2.5 rounded-full text-sm font-bold transition-all ${activeFilter === f.id ? 'bg-brand-red text-white shadow-lg shadow-red-200' : 'bg-white text-slate-600 border border-slate-200 hover:border-brand-red hover:text-brand-red'}`}>
                    {f.label}
                  </button>
                ))}
              </div>

              <motion.div key={activeFilter} initial="hidden" animate="visible" variants={stagger}
                className="grid sm:grid-cols-2 gap-6 min-h-[400px]">
                {filtered.map((recipe, i) => (
                  <RecipeCard key={recipe.id} recipe={recipe} onSelect={setSelectedRecipe} index={i} />
                ))}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </section>
    </div>
  )
}
