import { useState } from 'react'
import { motion } from 'framer-motion'
import { Phone, Mail, MapPin, MessageCircle, Clock, Send, Check, Leaf, Package } from 'lucide-react'
import { Link } from 'react-router-dom'

const fadeUp = { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5 } } }
const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.1 } } }

const contactInfo = [
  { icon: Phone, title: 'Call Us', lines: ['+91 92924 93930'], color: 'bg-blue-50 text-blue-600', action: 'tel:+919292493930' },
  { icon: Mail, title: 'Email Us', lines: ['info@nelrichfoods.com'], color: 'bg-emerald-50 text-emerald-600', action: 'mailto:info@nelrichfoods.com' },
  { icon: MessageCircle, title: 'WhatsApp', lines: ['+91 92924 93930', 'Chat with us directly'], color: 'bg-green-50 text-green-600', action: 'https://wa.me/919292493930' },
  { icon: MapPin, title: 'Visit Us', lines: ['Nel Rich Foods', 'Poyya P.O, Thrissur, Kerala – 680733'], color: 'bg-rose-50 text-rose-600', action: '#' },
]

const inquiryTypes = ['General Inquiry', 'Product Question', 'Bulk / Wholesale', 'Distributor Enquiry', 'Career Opportunity', 'Feedback / Complaint']

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', type: inquiryTypes[0], message: '' })
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [errors, setErrors] = useState({})

  const validate = () => {
    const e = {}
    if (!form.name.trim()) e.name = 'Name is required'
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) e.email = 'Valid email is required'
    if (!form.message.trim()) e.message = 'Message is required'
    return e
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length) { setErrors(errs); return }
    setLoading(true)

    const messageText = `*New Contact Message!*%0A%0A` +
      `*Name:* ${form.name}%0A` +
      `*Email:* ${form.email}%0A` +
      (form.phone ? `*Phone:* ${form.phone}%0A` : '') +
      `*Inquiry Type:* ${form.type}%0A%0A` +
      `*Message:*%0A${form.message}`

    setTimeout(() => { 
      setLoading(false)
      setSubmitted(true)
      window.open(`https://wa.me/919292493930?text=${messageText}`, '_blank')
    }, 1500)
  }

  const handleChange = (field, value) => {
    setForm(prev => ({ ...prev, [field]: value }))
    if (errors[field]) setErrors(prev => ({ ...prev, [field]: '' }))
  }

  return (
    <div>
      {/* Banner */}
      <section className="relative bg-brand-green py-24 overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-white/5 blur-3xl" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <span className="inline-flex items-center gap-2 bg-white/10 text-white/80 text-xs font-bold tracking-[0.2em] px-4 py-2 rounded-full uppercase mb-6">
              <Leaf className="w-3.5 h-3.5" /> Get in Touch
            </span>
            <h1 className="font-serif text-5xl sm:text-6xl font-bold text-white mb-4">Contact Us</h1>
            <p className="text-white/60 text-lg max-w-xl mx-auto">Whether you have a question, a bulk order, or just want to share your love for Kerala food — we're here.</p>
          </motion.div>
          <div className="flex items-center justify-center gap-2 mt-8 text-white/40 text-sm">
            <Link to="/" className="hover:text-white/70 transition-colors">Home</Link>
            <span>/</span><span className="text-white/70">Contact Us</span>
          </div>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-12 bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}
            className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {contactInfo.map(({ icon: Icon, title, lines, color, action }) => (
              <motion.a key={title} variants={fadeUp} href={action}
                className="flex items-start gap-4 p-5 bg-white rounded-2xl border border-slate-100 hover:shadow-lg transition-all group"
                id={`contact-${title.toLowerCase().replace(/\s/g, '-')}`}>
                <div className={`w-11 h-11 rounded-2xl ${color} flex items-center justify-center shrink-0`}>
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-semibold text-slate-800 mb-0.5">{title}</p>
                  {lines.map((line) => (
                    <p key={line} className="text-sm text-slate-500 leading-relaxed">{line}</p>
                  ))}
                </div>
              </motion.a>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Form + Map */}
      <section className="py-16 bg-[#FAF8F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-5 gap-10">

            {/* Form */}
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}
              className="lg:col-span-3 bg-white rounded-3xl p-8 shadow-sm border border-slate-100">

              {submitted ? (
                <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center text-center py-10 gap-5">
                  <div className="w-20 h-20 bg-emerald-50 rounded-full flex items-center justify-center">
                    <Check className="w-10 h-10 text-emerald-600" strokeWidth={2} />
                  </div>
                  <div>
                    <h3 className="font-serif text-2xl font-bold text-slate-800 mb-2">Message Sent!</h3>
                    <p className="text-slate-500 text-sm leading-relaxed max-w-xs">Thank you for reaching out. Our team will get back to you within 24 hours.</p>
                  </div>
                  <button onClick={() => { setSubmitted(false); setForm({ name: '', email: '', phone: '', type: inquiryTypes[0], message: '' }) }}
                    id="send-another-btn"
                    className="text-brand-red font-semibold text-sm hover:underline">
                    Send another message
                  </button>
                </motion.div>
              ) : (
                <>
                  <motion.div variants={fadeUp} className="mb-7">
                    <h2 className="font-serif text-3xl font-bold text-slate-800 mb-1">Send us a Message</h2>
                    <p className="text-slate-400 text-sm">We respond to all inquiries within 24 hours on business days.</p>
                  </motion.div>

                  <form onSubmit={handleSubmit} id="contact-form" className="space-y-5">
                    <div className="grid sm:grid-cols-2 gap-5">
                      <motion.div variants={fadeUp}>
                        <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-1.5">Full Name *</label>
                        <input id="contact-name" type="text" value={form.name} onChange={e => handleChange('name', e.target.value)}
                          placeholder="Your full name"
                          className={`w-full px-4 py-3 border rounded-xl text-sm focus:outline-none transition-all ${errors.name ? 'border-red-400 bg-red-50 focus:border-red-400' : 'border-slate-200 focus:border-brand-red focus:ring-2 focus:ring-brand-red/10'}`} />
                        {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
                      </motion.div>
                      <motion.div variants={fadeUp}>
                        <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-1.5">Email Address *</label>
                        <input id="contact-email" type="email" value={form.email} onChange={e => handleChange('email', e.target.value)}
                          placeholder="your@email.com"
                          className={`w-full px-4 py-3 border rounded-xl text-sm focus:outline-none transition-all ${errors.email ? 'border-red-400 bg-red-50' : 'border-slate-200 focus:border-brand-red focus:ring-2 focus:ring-brand-red/10'}`} />
                        {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
                      </motion.div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-5">
                      <motion.div variants={fadeUp}>
                        <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-1.5">Phone (Optional)</label>
                        <input id="contact-phone" type="tel" value={form.phone} onChange={e => handleChange('phone', e.target.value)}
                          placeholder="+91 92924 93930"
                          className="w-full px-4 py-3 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-brand-red focus:ring-2 focus:ring-brand-red/10 transition-all" />
                      </motion.div>
                      <motion.div variants={fadeUp}>
                        <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-1.5">Inquiry Type</label>
                        <select id="contact-type" value={form.type} onChange={e => handleChange('type', e.target.value)}
                          className="w-full px-4 py-3 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-brand-red focus:ring-2 focus:ring-brand-red/10 transition-all bg-white appearance-none">
                          {inquiryTypes.map(t => <option key={t}>{t}</option>)}
                        </select>
                      </motion.div>
                    </div>

                    <motion.div variants={fadeUp}>
                      <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-1.5">Message *</label>
                      <textarea id="contact-message" rows={5} value={form.message} onChange={e => handleChange('message', e.target.value)}
                        placeholder="Tell us how we can help you..."
                        className={`w-full px-4 py-3 border rounded-xl text-sm focus:outline-none transition-all resize-none ${errors.message ? 'border-red-400 bg-red-50' : 'border-slate-200 focus:border-brand-red focus:ring-2 focus:ring-brand-red/10'}`} />
                      {errors.message && <p className="text-red-500 text-xs mt-1">{errors.message}</p>}
                    </motion.div>

                    <motion.div variants={fadeUp}>
                      <button type="submit" id="contact-submit-btn" disabled={loading}
                        className="w-full bg-brand-red hover:bg-brand-redDark text-white font-bold py-4 rounded-full flex items-center justify-center gap-2 transition-all hover:shadow-xl hover:shadow-red-200 disabled:opacity-70 text-sm">
                        {loading ? (
                          <><div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />Sending...</>
                        ) : (
                          <><Send className="w-4 h-4" />Send Message</>
                        )}
                      </button>
                    </motion.div>
                  </form>
                </>
              )}
            </motion.div>

            {/* Sidebar info */}
            <div className="lg:col-span-2 space-y-6">
              {/* Hours */}
              <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                className="bg-white rounded-3xl p-6 border border-slate-100">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-amber-50 text-amber-600 rounded-2xl flex items-center justify-center">
                    <Clock className="w-5 h-5" />
                  </div>
                  <h3 className="font-serif text-lg font-bold text-slate-800">Business Hours</h3>
                </div>
                <div className="space-y-2.5">
                  {[['Monday – Friday', '9:00 AM – 6:00 PM'], ['Saturday', '9:00 AM – 2:00 PM'], ['Sunday', 'Closed']].map(([day, hrs]) => (
                    <div key={day} className="flex justify-between text-sm">
                      <span className="text-slate-500">{day}</span>
                      <span className="font-semibold text-slate-800">{hrs}</span>
                    </div>
                  ))}
                </div>
              </motion.div>



              {/* WhatsApp */}
              <motion.a href="https://wa.me/919292493930" target="_blank" rel="noopener noreferrer"
                initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }}
                id="whatsapp-btn"
                className="flex items-center gap-4 p-5 bg-green-500 hover:bg-green-600 rounded-3xl text-white transition-all hover:shadow-xl hover:shadow-green-200 group">
                <div className="text-3xl">📱</div>
                <div>
                  <p className="font-bold">Chat on WhatsApp</p>
                  <p className="text-white/80 text-sm">+91 92924 93930 · Usually replies in minutes</p>
                </div>
              </motion.a>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
