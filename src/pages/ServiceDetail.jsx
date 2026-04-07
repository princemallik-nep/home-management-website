import { useState } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { getServiceById } from '../utils/localStorage'
import { addAppointment } from '../utils/localStorage'
import { validateBookingForm } from '../utils/validation'
import { generateBookingId } from '../utils/generateId'
import toast from 'react-hot-toast'
import { CheckCircle, ArrowLeft } from 'lucide-react'

const TIME_SLOTS = ['Morning 9AM-12PM', 'Afternoon 12PM-4PM', 'Evening 4PM-8PM']
const URGENCY_LEVELS = [
  { value: 'Normal', color: 'text-green-700 border-green-300 bg-green-50' },
  { value: 'Urgent', color: 'text-orange-700 border-orange-300 bg-orange-50' },
  { value: 'Emergency', color: 'text-red-700 border-red-300 bg-red-50' },
]

// Get today's date in YYYY-MM-DD format for min date on input
const todayStr = () => {
  const d = new Date()
  return d.toISOString().split('T')[0]
}

export default function ServiceDetail() {
  const { id } = useParams()
  const { user } = useAuth()
  const navigate = useNavigate()

  const service = getServiceById(id)

  const [form, setForm] = useState({
    fullName: user?.name || '',
    email: user?.email || '',
    phone: '',
    address: '',
    description: '',
    preferredDate: '',
    timeSlot: '',
    urgency: 'Normal',
  })
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)

  if (!service) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <p className="text-5xl mb-4">🔍</p>
        <h2 className="font-display text-2xl font-bold text-slate-800 mb-2">Service not found</h2>
        <Link to="/services" className="btn-primary mt-4 inline-flex">Back to Services</Link>
      </div>
    )
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm(prev => ({ ...prev, [name]: value }))
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    // Must be logged in
    if (!user) {
      toast.error('Please log in to book an appointment.')
      navigate('/login')
      return
    }

    const errs = validateBookingForm(form)
    if (Object.keys(errs).length) {
      setErrors(errs)
      // Scroll to first error
      const firstErrKey = Object.keys(errs)[0]
      document.querySelector(`[name="${firstErrKey}"]`)?.scrollIntoView({ behavior: 'smooth', block: 'center' })
      return
    }

    setSubmitting(true)
    await new Promise(r => setTimeout(r, 600))

    const appointment = {
      id: generateBookingId(),
      userId: user.id,
      userEmail: user.email,
      userName: form.fullName,
      serviceId: service.id,
      serviceName: service.name,
      phone: form.phone,
      address: form.address,
      description: form.description,
      preferredDate: form.preferredDate,
      timeSlot: form.timeSlot,
      urgency: form.urgency,
      status: 'Pending',
      bookedAt: new Date().toISOString(),
      adminNote: '',
    }

    addAppointment(appointment)
    setSubmitting(false)
    toast.success(`Booking #${appointment.id} confirmed! 🎉`)
    navigate('/dashboard')
  }

  const fieldClass = (name) =>
    `input-field ${errors[name] ? 'border-red-400 ring-1 ring-red-300' : ''}`

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Back */}
      <Link to="/services" className="inline-flex items-center gap-1.5 text-sm text-slate-500 hover:text-brand-600 mb-6 transition">
        <ArrowLeft size={15} /> Back to Services
      </Link>

      <div className="grid md:grid-cols-5 gap-8">
        {/* Service info sidebar */}
        <div className="md:col-span-2">
          <div className="card p-6 sticky top-24">
            <div className="text-5xl mb-4">{service.emoji}</div>
            <h1 className="font-display text-2xl font-bold text-slate-800 mb-2">{service.name}</h1>
            <p className="text-slate-500 text-sm leading-relaxed mb-5">{service.longDesc}</p>
            <div className="bg-brand-50 rounded-xl p-4 mb-5">
              <p className="text-xs text-brand-600 font-semibold uppercase tracking-wide mb-1">Starting price</p>
              <p className="text-2xl font-bold text-brand-700">{service.startingPrice}</p>
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-3">What's included</p>
              <ul className="space-y-2">
                {service.features.map(f => (
                  <li key={f} className="flex items-center gap-2 text-sm text-slate-600">
                    <CheckCircle size={13} className="text-brand-500 shrink-0" /> {f}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Booking form */}
        <div className="md:col-span-3">
          <div className="card p-6 md:p-8">
            <h2 className="font-display text-2xl font-bold text-slate-800 mb-6">Book Appointment</h2>

            {!user && (
              <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 mb-6 text-sm text-amber-700">
                <strong>Note:</strong> You need to be{' '}
                <Link to="/login" className="underline font-semibold">logged in</Link>{' '}
                to complete a booking.
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
              {/* Full Name */}
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">Full Name *</label>
                  <input type="text" name="fullName" value={form.fullName} onChange={handleChange}
                    placeholder="Your name" className={fieldClass('fullName')} />
                  {errors.fullName && <p className="text-red-500 text-xs mt-1">{errors.fullName}</p>}
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">Email *</label>
                  <input type="email" name="email" value={form.email} onChange={handleChange}
                    placeholder="your@email.com" className={fieldClass('email')} />
                  {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
                </div>
              </div>

              {/* Phone */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Phone Number *</label>
                <input type="tel" name="phone" value={form.phone} onChange={handleChange}
                  placeholder="10-digit mobile number" className={fieldClass('phone')} />
                {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
              </div>

              {/* Address */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Full Address *</label>
                <textarea name="address" value={form.address} onChange={handleChange} rows={2}
                  placeholder="House no., street, area, city, pincode"
                  className={fieldClass('address')} />
                {errors.address && <p className="text-red-500 text-xs mt-1">{errors.address}</p>}
              </div>

              {/* Description */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Problem Description *</label>
                <textarea name="description" value={form.description} onChange={handleChange} rows={3}
                  placeholder="Describe the issue in detail (minimum 10 characters)"
                  className={fieldClass('description')} />
                <div className="flex justify-between">
                  {errors.description
                    ? <p className="text-red-500 text-xs mt-1">{errors.description}</p>
                    : <span />
                  }
                  <span className={`text-xs mt-1 ${form.description.length < 10 ? 'text-slate-400' : 'text-green-600'}`}>
                    {form.description.length} chars
                  </span>
                </div>
              </div>

              {/* Date & Time */}
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">Preferred Date *</label>
                  <input type="date" name="preferredDate" value={form.preferredDate} onChange={handleChange}
                    min={todayStr()} className={fieldClass('preferredDate')} />
                  {errors.preferredDate && <p className="text-red-500 text-xs mt-1">{errors.preferredDate}</p>}
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">Time Slot *</label>
                  <select name="timeSlot" value={form.timeSlot} onChange={handleChange}
                    className={fieldClass('timeSlot')}>
                    <option value="">Select a slot</option>
                    {TIME_SLOTS.map(t => <option key={t} value={t}>{t}</option>)}
                  </select>
                  {errors.timeSlot && <p className="text-red-500 text-xs mt-1">{errors.timeSlot}</p>}
                </div>
              </div>

              {/* Urgency */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Urgency Level *</label>
                <div className="flex gap-3 flex-wrap">
                  {URGENCY_LEVELS.map(({ value, color }) => (
                    <label key={value} className={`flex items-center gap-2 px-4 py-2 rounded-xl border cursor-pointer transition ${form.urgency === value ? color + ' font-semibold' : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'}`}>
                      <input type="radio" name="urgency" value={value}
                        checked={form.urgency === value} onChange={handleChange} className="sr-only" />
                      {value === 'Emergency' ? '🚨' : value === 'Urgent' ? '⚡' : '✅'} {value}
                    </label>
                  ))}
                </div>
              </div>

              <button type="submit" disabled={submitting}
                className="w-full btn-primary py-3.5 text-base flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed mt-2">
                {submitting ? (
                  <><span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" /> Booking…</>
                ) : `Book ${service.name} Service`}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}
