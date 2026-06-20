import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Clock, Leaf, Tag } from 'lucide-react'
import { blogPosts } from '../data/blog'

const fadeUp = { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5 } } }
const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.1 } } }

const catColors = {
  'Health & Nutrition': 'bg-emerald-50 text-emerald-700',
  'Culture & Heritage': 'bg-amber-50 text-amber-700',
  'Cooking Tips': 'bg-blue-50 text-blue-700',
}

function renderBlogContent(content) {
  return content.split('\n\n').map((para, i) => {
    if (para.startsWith('**') && para.endsWith('**')) {
      return (
        <h3 key={i} className="font-serif text-xl font-bold text-slate-800 mt-6 mb-3">
          {para.replace(/\*\*/g, '')}
        </h3>
      )
    }
    return (
      <p key={i} className="text-slate-600 leading-relaxed mb-4 text-sm sm:text-base">
        {para}
      </p>
    )
  })
}

function BlogCard({ post, featured = false, onRead }) {
  if (featured) {
    return (
      <motion.div variants={fadeUp}
        className="group grid md:grid-cols-5 gap-0 bg-white rounded-3xl overflow-hidden border border-slate-100 hover:shadow-2xl hover:shadow-slate-200/80 transition-all duration-300">
        <div className="md:col-span-3 relative h-72 md:h-auto bg-gradient-to-br from-brand-green to-brand-greenDark overflow-hidden cursor-pointer" onClick={() => onRead(post)}>
          <img src={post.image} alt={post.title}
            className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-500"
            onError={(e) => { e.target.style.display = 'none' }} />
          <div className="absolute inset-0 bg-gradient-to-r from-transparent to-black/20 hidden md:block" />
          <span className="absolute top-5 left-5 bg-brand-red text-white text-[10px] font-bold px-3 py-1.5 rounded-full">Featured</span>
        </div>
        <div className="md:col-span-2 p-8 flex flex-col justify-center">
          <span className={`inline-block text-xs font-bold px-3 py-1 rounded-full mb-4 ${catColors[post.category] || 'bg-slate-100 text-slate-600'}`}>{post.category}</span>
          <h2 className="font-serif text-2xl font-bold text-slate-800 leading-tight mb-3 cursor-pointer hover:text-brand-red transition-colors" onClick={() => onRead(post)}>{post.title}</h2>
          <p className="text-slate-500 text-sm leading-relaxed mb-5">{post.excerpt}</p>
          <div className="flex items-center gap-4 text-xs text-slate-400 mb-6">
            <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{post.readTime}</span>
            <span>{post.date}</span>
          </div>
          <button onClick={() => onRead(post)} id={`blog-read-${post.id}`}
            className="inline-flex items-center gap-2 bg-brand-red hover:bg-brand-redDark text-white text-sm font-bold px-6 py-3 rounded-full transition-all hover:shadow-lg hover:shadow-red-200 self-start">
            Read Article <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </motion.div>
    )
  }

  return (
    <motion.div variants={fadeUp} onClick={() => onRead(post)} className="group bg-white rounded-2xl overflow-hidden border border-slate-100 hover:shadow-xl hover:shadow-slate-200/80 transition-all duration-300 cursor-pointer">
      <div className="relative h-48 bg-gradient-to-br from-brand-green to-brand-greenDark overflow-hidden">
        <img src={post.image} alt={post.title}
          className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-500"
          onError={(e) => { e.target.style.display = 'none' }} />
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
      </div>
      <div className="p-5">
        <div className="flex items-center gap-2 mb-3">
          <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${catColors[post.category] || 'bg-slate-100 text-slate-600'}`}>{post.category}</span>
        </div>
        <h3 className="font-serif text-lg font-bold text-slate-800 leading-tight mb-2 line-clamp-2 group-hover:text-brand-red transition-colors">{post.title}</h3>
        <p className="text-sm text-slate-500 leading-relaxed mb-4 line-clamp-3">{post.excerpt}</p>
        <div className="flex items-center justify-between pt-3 border-t border-slate-100">
          <div className="flex items-center gap-3 text-xs text-slate-400">
            <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{post.readTime}</span>
            <span>{post.date}</span>
          </div>
          <button id={`blog-more-${post.id}`}
            className="flex items-center gap-1 text-brand-red text-xs font-bold hover:gap-2 transition-all">
            Read <ArrowRight className="w-3 h-3" />
          </button>
        </div>
      </div>
    </motion.div>
  )
}

function BlogDetail({ post, onBack }) {
  return (
    <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="py-12 bg-white rounded-3xl p-8 border border-slate-100 shadow-sm">
      <button 
        onClick={onBack}
        className="inline-flex items-center gap-2 text-brand-red font-semibold hover:underline mb-8"
      >
        ← Back to Articles
      </button>
      
      <div className="mb-6">
        <span className={`inline-block text-xs font-bold px-3 py-1 rounded-full mb-4 ${catColors[post.category] || 'bg-slate-100 text-slate-600'}`}>
          {post.category}
        </span>
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-slate-800 leading-tight mb-4">
          {post.title}
        </h1>
        <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm text-slate-400">
          <span className="font-semibold text-slate-700">By {post.author}</span>
          <span>·</span>
          <span className="flex items-center gap-1"><Clock className="w-4 h-4" />{post.readTime}</span>
          <span>·</span>
          <span>{post.date}</span>
        </div>
      </div>

      <div className="relative h-64 sm:h-96 w-full rounded-2xl overflow-hidden mb-8 bg-brand-green">
        <img 
          src={post.image} 
          alt={post.title} 
          className="w-full h-full object-cover"
          onError={(e) => { e.target.style.display = 'none' }}
        />
      </div>

      <div className="prose max-w-none mb-10">
        {renderBlogContent(post.content)}
      </div>

      <div className="border-t border-slate-100 pt-6">
        <div className="flex flex-wrap gap-2">
          {post.tags.map(tag => (
            <span key={tag} className="flex items-center gap-1 text-xs bg-[#FAF8F5] text-slate-600 px-3 py-1.5 rounded-full border border-slate-100">
              <Tag className="w-3 h-3 text-brand-red" />{tag}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  )
}

export default function Blog() {
  const [selectedPost, setSelectedPost] = useState(null)
  const [newsletterEmail, setNewsletterEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)
  const featured = blogPosts.find(p => p.featured)
  const rest = blogPosts.filter(p => !p.featured)

  const handleReadPost = (post) => {
    setSelectedPost(post)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleSubscribe = (e) => {
    e.preventDefault()
    const cleanEmail = newsletterEmail.trim()
    if (!cleanEmail || !/\S+@\S+\.\S+/.test(cleanEmail)) return

    try {
      const existing = JSON.parse(localStorage.getItem('newsletter_subscribers') || '[]')
      if (!existing.includes(cleanEmail)) {
        existing.push(cleanEmail)
        localStorage.setItem('newsletter_subscribers', JSON.stringify(existing))
      }
    } catch (err) {
      console.error('Error saving subscriber:', err)
    }

    setSubscribed(true)
    setNewsletterEmail('')
  }

  return (
    <div>
      {/* Banner */}
      <section className="relative bg-brand-green py-24 overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-white/5 blur-3xl" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <span className="inline-flex items-center gap-2 bg-white/10 text-white/80 text-xs font-bold tracking-[0.2em] px-4 py-2 rounded-full uppercase mb-6">
              <Leaf className="w-3.5 h-3.5" /> Stories & Tips
            </span>
            <h1 className="font-serif text-5xl sm:text-6xl font-bold text-white mb-4">Kerala Stories</h1>
            <p className="text-white/60 text-lg max-w-xl mx-auto">Food science, heritage tales, and pro kitchen tips — the Nel Rich blog.</p>
          </motion.div>
          <div className="flex items-center justify-center gap-2 mt-8 text-white/40 text-sm">
            <button onClick={() => setSelectedPost(null)} className="hover:text-white/70 transition-colors">Home</button>
            <span>/</span>
            <button onClick={() => setSelectedPost(null)} className="hover:text-white/70 transition-colors">Blog</button>
            {selectedPost && (
              <>
                <span>/</span>
                <span className="text-white/70 truncate max-w-[150px] inline-block align-bottom">{selectedPost.title}</span>
              </>
            )}
          </div>
        </div>
      </section>

      <section className="py-16 bg-[#FAF8F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {selectedPost ? (
            <BlogDetail post={selectedPost} onBack={() => setSelectedPost(null)} />
          ) : (
            <>
              {/* Featured */}
              {featured && (
                <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="mb-10">
                  <BlogCard post={featured} featured onRead={handleReadPost} />
                </motion.div>
              )}

              {/* Grid */}
              <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}
                className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-4">
                {rest.map((post) => (
                  <BlogCard key={post.id} post={post} onRead={handleReadPost} />
                ))}
                {/* Placeholder card for more content */}
                <motion.div variants={fadeUp}
                  className="bg-brand-green rounded-2xl p-8 flex flex-col items-center justify-center text-center gap-4 border-2 border-dashed border-white/20">
                  <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center text-2xl">✍️</div>
                  <div>
                    <p className="font-serif text-xl font-bold text-white mb-2">More Articles</p>
                    <p className="text-white/60 text-sm">New stories, recipes, and tips every week from the Nel Rich kitchen.</p>
                  </div>
                  <div className="flex flex-wrap gap-2 justify-center">
                    {['Health', 'Culture', 'Tips'].map(tag => (
                      <span key={tag} className="flex items-center gap-1 text-xs bg-white/10 text-white/70 px-3 py-1 rounded-full">
                        <Tag className="w-2.5 h-2.5" />{tag}
                      </span>
                    ))}
                  </div>
                </motion.div>
              </motion.div>
            </>
          )}
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-16 bg-white border-t border-slate-100">
        <div className="max-w-xl mx-auto px-4 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <div className="text-4xl mb-4">📬</div>
            <h2 className="font-serif text-3xl font-bold text-slate-800 mb-3">Never Miss a Story</h2>
            <p className="text-slate-500 text-sm mb-6">Get the latest Kerala recipes, health tips, and Nel Rich news delivered to your inbox.</p>
            {subscribed ? (
              <div className="bg-emerald-50 border border-emerald-100 rounded-2xl p-6 text-center max-w-sm mx-auto">
                <span className="text-3xl block mb-2">🎉</span>
                <p className="font-serif text-lg font-bold text-slate-800">Subscribed successfully!</p>
                <p className="text-slate-500 text-xs mt-1">Thank you for joining our newsletter list.</p>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex gap-2">
                <input id="blog-newsletter-email" type="email" required
                  value={newsletterEmail} onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="flex-1 px-5 py-3 border border-slate-200 rounded-full text-sm focus:outline-none focus:border-brand-red focus:ring-2 focus:ring-brand-red/10" />
                <button type="submit" id="blog-newsletter-btn"
                  className="bg-brand-red hover:bg-brand-redDark text-white font-bold px-6 py-3 rounded-full transition-all hover:shadow-lg whitespace-nowrap text-sm cursor-pointer">
                  Subscribe
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </section>
    </div>
  )
}
