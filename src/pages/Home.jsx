import { Link } from 'react-router-dom'
import { ArrowRight, CheckCircle, Calendar, Wrench } from 'lucide-react'
import { SERVICES } from '../utils/localStorage'
import ServiceCard from '../components/ServiceCard'

const STEPS = [
  {
    icon: '🔍',
    step: '01',
    title: 'Choose a Service',
    desc: 'Browse from our 6 expert home service categories and pick the one you need.',
  },
  {
    icon: '📅',
    step: '02',
    title: 'Book Appointment',
    desc: 'Fill out a quick form with your details, preferred date, and problem description.',
  },
  {
    icon: '🛠️',
    step: '03',
    title: 'Get it Fixed',
    desc: 'A verified professional arrives at your doorstep and takes care of the rest.',
  },
]

const FEATURES = [
  'Verified & background-checked professionals',
  'Transparent, upfront pricing',
  'Same-day & emergency bookings',
  '100% satisfaction guarantee',
]

export default function Home() {
  const featuredServices = SERVICES.slice(0, 3)

  return (
    <div>
      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-gradient-to-br from-brand-900 via-brand-800 to-brand-700 text-white">
        {/* Decorative circles */}
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-brand-600/30 rounded-full blur-3xl" />
        <div className="absolute -bottom-16 -left-16 w-72 h-72 bg-accent-500/20 rounded-full blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32 grid md:grid-cols-2 gap-12 items-center">
          <div className="animate-fade-in">
            <span className="inline-block bg-white/15 text-sm font-medium px-4 py-1.5 rounded-full mb-6 border border-white/20">
              🏠 Trusted by 10,000+ homeowners
            </span>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
              Book Trusted Home Services <span className="text-accent-400">in Minutes</span>
            </h1>
            <p className="text-lg text-brand-200 mb-8 leading-relaxed max-w-lg">
              Connect with verified local professionals for plumbing, electrical, cleaning, and more — all from one simple platform.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/services" className="btn-primary bg-accent-500 hover:bg-accent-600 text-base px-7 py-3.5 flex items-center gap-2 justify-center">
                Explore Services <ArrowRight size={18} />
              </Link>
              <Link to="/signup" className="bg-white/10 hover:bg-white/20 border border-white/20 text-white font-medium text-base px-7 py-3.5 rounded-xl transition flex items-center gap-2 justify-center">
                Get Started Free
              </Link>
            </div>

            {/* Trust badges */}
            <div className="mt-10 grid grid-cols-2 gap-3">
              {FEATURES.map(f => (
                <div key={f} className="flex items-center gap-2 text-sm text-brand-200">
                  <CheckCircle size={15} className="text-accent-400 shrink-0" />
                  {f}
                </div>
              ))}
            </div>
          </div>

          {/* Hero graphic */}
          <div className="hidden md:flex justify-center">
            <div className="relative">
              <div className="w-72 h-72 bg-white/10 backdrop-blur-sm rounded-3xl border border-white/20 flex flex-col items-center justify-center gap-4 p-8">
                <div className="text-7xl">🏡</div>
                <div className="text-center">
                  <p className="text-2xl font-display font-bold">6 Services</p>
                  <p className="text-brand-300 text-sm mt-1">Available 7 days a week</p>
                </div>
                <div className="w-full bg-white/10 rounded-xl p-3 text-sm text-center text-brand-200">
                  ⚡ Emergency bookings available
                </div>
              </div>
              {/* Floating cards */}
              <div className="absolute -top-4 -right-8 bg-white text-slate-800 rounded-xl shadow-xl px-4 py-3 text-xs font-semibold">
                <span className="text-emerald-600">✓</span> Booking Confirmed
              </div>
              <div className="absolute -bottom-4 -left-8 bg-white text-slate-800 rounded-xl shadow-xl px-4 py-3 text-xs font-semibold">
                ⭐ 4.9/5 Avg Rating
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Featured Services ─────────────────────────────────────────────── */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-10">
          <div>
            <p className="text-brand-600 font-semibold text-sm uppercase tracking-widest mb-2">Popular Services</p>
            <h2 className="section-title">What Can We Fix For You?</h2>
          </div>
          <Link to="/services" className="btn-secondary flex items-center gap-2 whitespace-nowrap">
            View All <ArrowRight size={15} />
          </Link>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredServices.map(service => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      </section>

      {/* ── How It Works ──────────────────────────────────────────────────── */}
      <section className="bg-slate-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-brand-400 font-semibold text-sm uppercase tracking-widest mb-2">Simple Process</p>
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-4 text-white">How It Works</h2>
          <p className="text-slate-400 max-w-xl mx-auto mb-14 text-base leading-relaxed">
            Getting your home fixed has never been easier. Three simple steps is all it takes.
          </p>

          <div className="grid md:grid-cols-3 gap-8">
            {STEPS.map((step, i) => (
              <div key={i} className="relative bg-slate-700/50 backdrop-blur rounded-2xl p-8 border border-slate-600/50 hover:border-brand-500/50 transition group">
                <div className="text-5xl mb-4">{step.icon}</div>
                <div className="absolute top-4 right-4 text-4xl font-display font-bold text-slate-600 group-hover:text-brand-700 transition">
                  {step.step}
                </div>
                <h3 className="font-display text-xl font-bold text-white mb-3">{step.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{step.desc}</p>
                {i < STEPS.length - 1 && (
                  <div className="hidden md:block absolute top-1/2 -right-5 text-slate-500 text-2xl z-10">→</div>
                )}
              </div>
            ))}
          </div>

          <Link to="/services" className="mt-12 inline-flex items-center gap-2 btn-primary bg-brand-600 hover:bg-brand-500 text-base px-8 py-3.5">
            Book Your Service Now <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      {/* ── CTA Banner ────────────────────────────────────────────────────── */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-brand-600 to-brand-800 rounded-3xl p-10 md:p-14 text-white text-center relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-2xl -translate-y-1/2 translate-x-1/4" />
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">Ready to Get Started?</h2>
          <p className="text-brand-200 mb-8 max-w-lg mx-auto text-base">
            Join thousands of happy homeowners. Create a free account and book your first service today.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link to="/signup" className="bg-white text-brand-700 font-semibold px-7 py-3.5 rounded-xl hover:bg-brand-50 transition active:scale-95">
              Create Free Account
            </Link>
            <Link to="/services" className="bg-white/15 border border-white/30 text-white font-semibold px-7 py-3.5 rounded-xl hover:bg-white/25 transition active:scale-95 flex items-center gap-2">
              Browse Services <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
