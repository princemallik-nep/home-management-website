import { Link } from 'react-router-dom'
import { Home, Mail, Phone, Facebook, Twitter, Instagram, Youtube } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">

          {/* Brand */}
          <div className="md:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-brand-600 rounded-lg flex items-center justify-center">
                <Home size={16} className="text-white" />
              </div>
              <span className="font-display text-xl font-bold text-white">HomeManage</span>
            </Link>
            <p className="text-sm leading-relaxed text-slate-400">
              Connecting homeowners with trusted local service professionals — fast, reliable, and affordable.
            </p>
            <div className="flex gap-3 mt-5">
              {[Facebook, Twitter, Instagram, Youtube].map((Icon, i) => (
                <a key={i} href="#" className="w-8 h-8 bg-slate-800 hover:bg-brand-600 rounded-lg flex items-center justify-center transition-colors">
                  <Icon size={14} />
                </a>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wide">Services</h4>
            <ul className="space-y-2.5 text-sm">
              {['Plumbing', 'Electrical', 'Cleaning', 'HVAC', 'Painting', 'Carpentry'].map(s => (
                <li key={s}>
                  <Link to="/services" className="hover:text-white transition-colors">{s}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wide">Quick Links</h4>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: 'Home', to: '/' },
                { label: 'All Services', to: '/services' },
                { label: 'My Dashboard', to: '/dashboard' },
                { label: 'Login', to: '/login' },
                { label: 'Sign Up', to: '/signup' },
              ].map(({ label, to }) => (
                <li key={to}>
                  <Link to={to} className="hover:text-white transition-colors">{label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wide">Contact Us</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2.5">
                <Mail size={14} className="text-brand-400 shrink-0" />
                <a href="mailto:support@homemanage.com" className="hover:text-white transition-colors">
                  support@homemanage.com
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone size={14} className="text-brand-400 shrink-0" />
                <a href="tel:+12345678900" className="hover:text-white transition-colors">
                  +1 234 567 890
                </a>
              </li>
            </ul>
            <div className="mt-5 bg-slate-800 rounded-xl p-4">
              <p className="text-xs text-slate-400 mb-1">Support hours</p>
              <p className="text-sm text-white font-medium">Mon–Sat, 8AM – 8PM</p>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-800 mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} HomeManage. All rights reserved.</p>
          <div className="flex gap-5">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
