import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

const colorMap = {
  blue:   'bg-blue-50 border-blue-100',
  yellow: 'bg-yellow-50 border-yellow-100',
  green:  'bg-emerald-50 border-emerald-100',
  cyan:   'bg-cyan-50 border-cyan-100',
  pink:   'bg-pink-50 border-pink-100',
  orange: 'bg-orange-50 border-orange-100',
}

export default function ServiceCard({ service }) {
  return (
    <div className={`card border ${colorMap[service.color] || 'bg-white border-slate-100'} p-6 flex flex-col gap-4 group`}>
      <div className="text-4xl">{service.emoji}</div>
      <div>
        <h3 className="font-display text-xl font-bold text-slate-800 mb-1">{service.name}</h3>
        <p className="text-sm text-slate-500 leading-relaxed">{service.shortDesc}</p>
      </div>
      <div className="flex items-center justify-between mt-auto pt-2">
        <span className="text-xs font-semibold text-slate-400 uppercase tracking-wide">
          Starting at <span className="text-brand-600 text-base normal-case font-bold">{service.startingPrice}</span>
        </span>
        <Link
          to={`/services/${service.id}`}
          className="flex items-center gap-1.5 text-sm font-semibold text-brand-600 hover:text-brand-800 group-hover:gap-2.5 transition-all"
        >
          Book Now <ArrowRight size={15} />
        </Link>
      </div>
    </div>
  )
}
