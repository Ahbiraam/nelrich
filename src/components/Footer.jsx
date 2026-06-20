import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Leaf, MapPin, Truck, MessageCircle, Package, Camera, Share2, Video, MessageSquare, ArrowRight, Phone, Mail } from 'lucide-react'

const footerLinks = {
  quickLinks: [
    { label: 'Home', path: '/' },
    { label: 'About Us', path: '/about' },
    { label: 'Products', path: '/products' },
    { label: 'Recipes', path: '/recipes' },
    { label: 'Contact Us', path: '/contact' },
  ],
  products: [
    { label: 'White Puttu Podi Normal', path: '/products' },
    { label: 'White Puttu Podi Steamed', path: '/products' },
    { label: 'Appam Idiyappam Pathiri Podi', path: '/products' },
  ],
  recipes: [
    { label: 'Puttu & Kadala Curry', path: '/recipes' },
    { label: 'Appam & Veg Stew', path: '/recipes' },
    { label: 'Idiyappam & Curry', path: '/recipes' },
    { label: 'Pathiri & Chicken Curry', path: '/recipes' },
  ],
}

const infoBar = [
  { icon: MapPin, title: 'Proudly From Kerala', subtitle: 'Made with love in God\'s Own Country', color: 'text-green-400' },
  { icon: Truck, title: 'Pan India Delivery', subtitle: 'Delivered fresh to your doorstep', color: 'text-blue-400' },
  { icon: MessageCircle, title: 'Need Help?', subtitle: 'Chat with us on WhatsApp\n+91 92924 93930', color: 'text-emerald-400' },
  { icon: Package, title: 'Bulk Orders', subtitle: 'For distributors & bulk enquiries', color: 'text-yellow-400' },
]

export default function Footer() {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const handleSubscribe = (e) => {
    e.preventDefault()
    const cleanEmail = email.trim()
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
    setEmail('')
  }

  return (
    <footer className="bg-brand-greenDark text-white">
      {/* Info Bar */}
      <div className="border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {infoBar.map(({ icon: Icon, title, subtitle, color }) => (
              <div key={title} className="flex items-start gap-3 group">
                <div className={`shrink-0 mt-0.5 ${color}`}>
                  <Icon className="w-6 h-6" />
                </div>
                <div>
                  <div className="font-semibold text-sm text-white">{title}</div>
                  <div className="text-xs text-white/60 mt-0.5 whitespace-pre-line leading-relaxed">{subtitle}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">

          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-10 h-10 bg-brand-red rounded-full flex items-center justify-center shadow-lg">
                <Leaf className="w-5 h-5 text-white" />
              </div>
              <div>
                <div className="font-serif text-xl font-bold text-white">NEL RICH</div>
                <div className="text-[9px] text-brand-gold tracking-[0.2em] font-semibold">SINCE 2004</div>
              </div>
            </div>
            <div className="text-white/60 text-sm leading-relaxed mb-6 max-w-xs space-y-1">
              <p className="font-semibold text-white">Nel Rich Foods</p>
              <p>Poyya P.O, Thrissur, Kerala – 680733</p>
              <p>FSSAI : 21326205000128</p>
              <a href="https://www.nelrichfoods.com" target="_blank" rel="noopener noreferrer" className="hover:text-brand-gold transition-colors block">www.nelrichfoods.com</a>
            </div>

            {/* Social */}
            <div className="flex items-center gap-3">
              {[
                { Icon: Camera, id: 'instagram-link' },
                { Icon: Share2, id: 'facebook-link' },
                { Icon: Video, id: 'youtube-link' },
                { Icon: MessageSquare, id: 'twitter-link' },
              ].map(({ Icon, id }) => (
                <button
                  key={id}
                  id={id}
                  className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-brand-red transition-colors duration-200 group"
                >
                  <Icon className="w-4 h-4 text-white/70 group-hover:text-white" />
                </button>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif text-base font-semibold text-white mb-4 pb-2 border-b border-white/10">Quick Links</h4>
            <ul className="space-y-2.5">
              {footerLinks.quickLinks.map((link) => (
                <li key={link.label}>
                  <Link to={link.path} className="text-sm text-white/60 hover:text-brand-gold transition-colors flex items-center gap-1.5 group">
                    <ArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity -ml-4 group-hover:ml-0 duration-200" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Products */}
          <div>
            <h4 className="font-serif text-base font-semibold text-white mb-4 pb-2 border-b border-white/10">Our Products</h4>
            <ul className="space-y-2.5">
              {footerLinks.products.map((link) => (
                <li key={link.label}>
                  <Link to={link.path} className="text-sm text-white/60 hover:text-brand-gold transition-colors flex items-center gap-1.5 group">
                    <span className="w-1 h-1 rounded-full bg-brand-gold shrink-0" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Newsletter */}
          <div>
            <h4 className="font-serif text-base font-semibold text-white mb-4 pb-2 border-b border-white/10">Stay Connected</h4>
            <div className="space-y-3 mb-5">
              <a href="tel:+919292493930" className="flex items-center gap-2 text-sm text-white/60 hover:text-brand-gold transition-colors">
                <Phone className="w-4 h-4 shrink-0" /> +91 92924 93930
              </a>
              <a href="mailto:info@nelrichfoods.com" className="flex items-center gap-2 text-sm text-white/60 hover:text-brand-gold transition-colors">
                <Mail className="w-4 h-4 shrink-0" /> info@nelrichfoods.com
              </a>
            </div>
            <p className="text-xs text-white/40 mb-3">Subscribe to recipes & offers:</p>
            {subscribed ? (
              <p className="text-brand-gold text-xs font-semibold py-2">✓ Thank you for subscribing!</p>
            ) : (
              <form onSubmit={handleSubscribe} className="flex gap-1">
                <input
                  id="newsletter-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email"
                  className="flex-1 bg-white/10 border border-white/20 rounded-lg px-3 py-2 text-xs text-white placeholder-white/40 focus:outline-none focus:border-brand-gold"
                />
                <button
                  type="submit"
                  id="newsletter-submit"
                  className="bg-brand-gold hover:bg-brand-goldDark text-brand-greenDark text-xs font-bold px-3 py-2 rounded-lg transition-colors cursor-pointer"
                >
                  →
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-xs text-white/40">© 2025 Nel Rich. All rights reserved. Made with ❤️ in Kerala.</p>
          <div className="flex items-center gap-4 text-xs text-white/40">
            <button className="hover:text-white/60 transition-colors">Privacy Policy</button>
            <button className="hover:text-white/60 transition-colors">Terms of Service</button>
            <button className="hover:text-white/60 transition-colors">Shipping Policy</button>
          </div>
        </div>
      </div>
    </footer>
  )
}
