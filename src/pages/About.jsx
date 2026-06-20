import { motion } from 'framer-motion'
import { Check, Leaf, Award, Users, Heart, Shield } from 'lucide-react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import aboutImg from '../assets/about.jpeg'

const fadeUp = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } }
const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.1 } } }

const processSteps = [
  { step: '01', icon: '🌾', title: 'Rice Selection', desc: 'Only the finest quality raw rice grains are selected from trusted Kerala farms, hand-screened for purity and moisture content.' },
  { step: '02', icon: '💧', title: 'Washing & Soaking', desc: 'The rice is carefully washed multiple times with purified water, then soaked to the optimal moisture level for perfect milling.' },
  { step: '03', icon: '⚙️', title: 'Traditional Milling', desc: 'Stone-ground or cold-pressed using traditional techniques that preserve maximum nutrition and deliver the authentic coarse texture.' },
  { step: '04', icon: '📦', title: 'Hygienic Packing', desc: 'Packed in our ISO-certified facility using food-grade airtight pouches that lock in freshness and extend shelf life naturally.' },
]

const values = [
  { icon: Leaf,    title: 'Pure & Natural',      desc: 'No artificial flavors, colors, or preservatives. Just pure rice, processed with integrity.', color: 'bg-emerald-50 text-emerald-700' },
  { icon: Award,   title: 'Premium Quality',     desc: 'Every batch undergoes rigorous quality checks before it reaches your kitchen.', color: 'bg-amber-50 text-amber-700' },
  { icon: Users,   title: 'Family Heritage',     desc: 'Over two decades of trust built with Kerala families across the country.', color: 'bg-blue-50 text-blue-700' },
  { icon: Heart,   title: 'Made with Love',      desc: 'Every pack is a labor of love, honoring the rich culinary heritage of God\'s Own Country.', color: 'bg-rose-50 text-rose-700' },
  { icon: Shield,  title: 'Safety First',        desc: 'ISO-compliant facility, regular lab testing, and strict hygiene protocols.', color: 'bg-purple-50 text-purple-700' },
  { icon: Leaf,    title: 'Sustainable Sourcing', desc: 'We work directly with local Kerala farmers, supporting rural livelihoods.', color: 'bg-teal-50 text-teal-700' },
]

export default function About() {
  return (
    <div>
      {/* ── HERO BANNER ─────────────────────────────── */}
      <section className="relative bg-brand-green py-24 overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-white/5 blur-3xl" />
          <div className="absolute bottom-0 left-0 w-64 h-64 rounded-full bg-brand-gold/10 blur-2xl" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="inline-flex items-center gap-2 bg-white/10 text-white/80 text-xs font-bold tracking-[0.2em] px-4 py-2 rounded-full uppercase mb-6">
              <Leaf className="w-3.5 h-3.5" /> Our Story
            </span>
            <h1 className="font-serif text-5xl sm:text-6xl font-bold text-white mb-4">About Nel Rich</h1>
            <p className="text-white/60 text-lg max-w-xl mx-auto">Two decades of tradition, purity, and the authentic taste of Kerala — in every grain we mill.</p>
          </motion.div>
          <div className="flex items-center justify-center gap-2 mt-8 text-white/40 text-sm">
            <Link to="/" className="hover:text-white/70 transition-colors">Home</Link>
            <span>/</span>
            <span className="text-white/70">About Us</span>
          </div>
        </div>
      </section>

      {/* ── HERITAGE ────────────────────────────────── */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
              className="relative rounded-3xl overflow-hidden h-[460px] bg-gradient-to-br from-brand-green to-brand-greenDark">
              <img src={aboutImg} alt="Kerala" className="absolute inset-0 w-full h-full object-cover opacity-80"
                onError={(e) => { e.target.style.display = 'none' }} />
              <div className="absolute inset-0 bg-gradient-to-tr from-brand-greenDark/70 to-transparent" />
              <div className="absolute inset-0 flex flex-col items-center justify-center text-white text-center px-8">
                <div className="text-7xl mb-4">🌾</div>
                <p className="font-serif text-3xl font-bold">Since 2004</p>
                <p className="text-white/60 mt-2">Two decades of Kerala's finest</p>
              </div>
            </motion.div>

            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="space-y-6">
              <motion.div variants={fadeUp} className="flex items-center gap-3">
                <span className="w-10 h-px bg-brand-red" />
                <span className="text-brand-red text-xs font-bold tracking-[0.25em] uppercase">Our Heritage</span>
              </motion.div>
              <motion.h2 variants={fadeUp} className="font-serif text-4xl sm:text-5xl font-bold text-slate-800 leading-tight">
                Rooted in Kerala,<br />Made for You.
              </motion.h2>
              <motion.p variants={fadeUp} className="text-slate-500 leading-relaxed">
                In 2004, Nel Rich was born from a simple conviction: every Kerala home deserves the same quality of rice flour that grandmothers once stone-ground by hand. We set out to preserve that quality at scale, without ever compromising on the purity or the tradition.
              </motion.p>
              <motion.p variants={fadeUp} className="text-slate-500 leading-relaxed">
                Today, Nel Rich is trusted by thousands of families across Kerala and beyond. Our products are crafted with the same philosophy — carefully selected rice, minimal processing, zero preservatives, and maximum love for the heritage of Kerala's breakfast table.
              </motion.p>
              <motion.ul variants={stagger} className="space-y-2.5">
                {['Carefully selected premium rice', 'Zero artificial preservatives', 'Traditional cold-milling techniques', 'ISO-compliant hygienic facility', 'Consistent quality in every pack'].map((item) => (
                  <motion.li key={item} variants={fadeUp} className="flex items-center gap-3 text-sm text-slate-600">
                    <span className="w-5 h-5 rounded-full bg-brand-red/10 flex items-center justify-center shrink-0">
                      <Check className="w-3 h-3 text-brand-red" strokeWidth={3} />
                    </span>
                    {item}
                  </motion.li>
                ))}
              </motion.ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── PROCESS ─────────────────────────────────── */}
      <section className="py-20 bg-[#FAF8F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="text-center mb-14">
            <motion.div variants={fadeUp} className="flex items-center justify-center gap-3 mb-4">
              <span className="w-10 h-px bg-brand-red" />
              <span className="text-brand-red text-xs font-bold tracking-[0.25em] uppercase">Our Process</span>
              <span className="w-10 h-px bg-brand-red" />
            </motion.div>
            <motion.h2 variants={fadeUp} className="font-serif text-4xl sm:text-5xl font-bold text-slate-800">
              From Paddy Field<br />to Your Plate
            </motion.h2>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {processSteps.map(({ step, icon, title, desc }, i) => (
              <motion.div key={step} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1, duration: 0.5 }} viewport={{ once: true }}
                className="bg-white rounded-2xl p-6 border border-slate-100 hover:shadow-xl transition-shadow relative overflow-hidden group">
                <div className="absolute top-4 right-4 font-serif text-5xl font-bold text-slate-50 group-hover:text-brand-red/10 transition-colors">
                  {step}
                </div>
                <div className="text-4xl mb-4">{icon}</div>
                <h3 className="font-serif text-lg font-bold text-slate-800 mb-2">{title}</h3>
                <p className="text-sm text-slate-500 leading-relaxed">{desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── VALUES ──────────────────────────────────── */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="text-center mb-14">
            <motion.div variants={fadeUp} className="flex items-center justify-center gap-3 mb-4">
              <span className="w-10 h-px bg-brand-red" />
              <span className="text-brand-red text-xs font-bold tracking-[0.25em] uppercase">Our Values</span>
              <span className="w-10 h-px bg-brand-red" />
            </motion.div>
            <motion.h2 variants={fadeUp} className="font-serif text-4xl sm:text-5xl font-bold text-slate-800">
              Why Choose Nel Rich?
            </motion.h2>
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {values.map(({ icon: Icon, title, desc, color }, i) => (
              <motion.div key={title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08, duration: 0.5 }} viewport={{ once: true }}
                className="flex gap-4 p-5 rounded-2xl border border-slate-100 hover:shadow-lg transition-shadow bg-white group">
                <div className={`w-12 h-12 rounded-2xl ${color} flex items-center justify-center shrink-0`}>
                  <Icon className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-semibold text-slate-800 mb-1.5">{title}</h3>
                  <p className="text-sm text-slate-500 leading-relaxed">{desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PROMISE ─────────────────────────────────── */}
      <section className="py-20 bg-brand-green">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <motion.div initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}>
            <div className="text-5xl mb-6">🤝</div>
            <p className="font-serif text-3xl sm:text-4xl font-bold text-white leading-snug mb-6">
              "We promise to bring you the purest, most authentic Kerala breakfast experience — every single day."
            </p>
            <p className="italic text-brand-gold text-xl font-serif">— Nel Rich Promise</p>
            <div className="mt-10">
              <Link to="/products" id="about-shop-btn"
                className="inline-flex items-center gap-2 bg-white text-brand-green font-bold px-8 py-3.5 rounded-full hover:shadow-xl transition-all hover:-translate-y-0.5">
                Shop Our Products <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
