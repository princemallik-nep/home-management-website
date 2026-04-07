import { SERVICES } from '../utils/localStorage'
import ServiceCard from '../components/ServiceCard'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

export default function Services() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
      {/* Header */}
      <div className="text-center mb-14">
        <p className="text-brand-600 font-semibold text-sm uppercase tracking-widest mb-2">What We Offer</p>
        <h1 className="section-title mb-4">Our Home Services</h1>
        <p className="text-slate-500 max-w-xl mx-auto text-base leading-relaxed">
          Choose from our range of professional home services. All technicians are verified, insured, and rated by real customers.
        </p>
      </div>

      {/* Service grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {SERVICES.map(service => (
          <ServiceCard key={service.id} service={service} />
        ))}
      </div>

      {/* Why choose us */}
      <div className="mt-20 bg-gradient-to-br from-brand-50 to-brand-100 rounded-3xl p-10 text-center">
        <h2 className="section-title mb-3">Why Choose HomeManage?</h2>
        <p className="text-slate-500 mb-8 max-w-xl mx-auto">We make home maintenance effortless with trusted professionals and a seamless booking experience.</p>
        <div className="grid sm:grid-cols-3 gap-6 text-left max-w-3xl mx-auto">
          {[
            { emoji: '✅', title: 'Verified Pros', desc: 'All professionals are background-checked and skill-tested before onboarding.' },
            { emoji: '💰', title: 'Transparent Pricing', desc: 'Know the starting cost upfront — no hidden fees, no surprises.' },
            { emoji: '🔒', title: 'Guaranteed Quality', desc: '100% satisfaction guarantee. If you\'re not happy, we\'ll make it right.' },
          ].map(({ emoji, title, desc }) => (
            <div key={title} className="bg-white rounded-2xl p-5 shadow-sm">
              <div className="text-3xl mb-3">{emoji}</div>
              <h3 className="font-semibold text-slate-800 mb-1">{title}</h3>
              <p className="text-sm text-slate-500 leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
        <Link to="/signup" className="mt-8 inline-flex items-center gap-2 btn-primary bg-brand-600 text-base px-7 py-3">
          Create Free Account <ArrowRight size={16} />
        </Link>
      </div>
    </div>
  )
}
