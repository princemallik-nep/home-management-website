import { useState } from 'react'
import { format } from 'date-fns'
import { Calendar, Clock, Zap, Eye, XCircle } from 'lucide-react'
import ConfirmationModal from './ConfirmationModal'

const statusColors = {
  Pending:   'bg-amber-100 text-amber-700',
  Confirmed: 'bg-blue-100 text-blue-700',
  Completed: 'bg-emerald-100 text-emerald-700',
  Cancelled: 'bg-red-100 text-red-600',
}

const urgencyColors = {
  Normal:    'bg-green-100 text-green-700',
  Urgent:    'bg-orange-100 text-orange-700',
  Emergency: 'bg-red-100 text-red-700',
}

export default function AppointmentCard({ appointment, onCancel }) {
  const [showModal, setShowModal] = useState(false)
  const [showDetails, setShowDetails] = useState(false)

  const handleCancel = () => {
    onCancel(appointment.id)
    setShowModal(false)
  }

  const bookedDate = (() => {
    try { return format(new Date(appointment.bookedAt), 'dd MMM yyyy') }
    catch { return appointment.bookedAt }
  })()

  const preferredDate = (() => {
    try { return format(new Date(appointment.preferredDate), 'dd MMM yyyy') }
    catch { return appointment.preferredDate }
  })()

  return (
    <>
      <div className={`card p-5 border-l-4 ${appointment.urgency === 'Emergency' ? 'border-l-red-500' : appointment.urgency === 'Urgent' ? 'border-l-orange-400' : 'border-l-brand-400'}`}>
        {/* Header */}
        <div className="flex items-start justify-between gap-3 mb-3">
          <div>
            <p className="font-semibold text-slate-800">{appointment.serviceName}</p>
            <p className="text-xs text-slate-400 mt-0.5 font-mono">#{appointment.id}</p>
          </div>
          <span className={`badge ${statusColors[appointment.status] || 'bg-slate-100 text-slate-600'}`}>
            {appointment.status}
          </span>
        </div>

        {/* Meta */}
        <div className="flex flex-wrap gap-3 text-xs text-slate-500 mb-4">
          <span className="flex items-center gap-1">
            <Calendar size={12} /> Booked: {bookedDate}
          </span>
          <span className="flex items-center gap-1">
            <Clock size={12} /> {preferredDate} · {appointment.timeSlot}
          </span>
          <span className={`badge ${urgencyColors[appointment.urgency]}`}>
            <Zap size={10} className="mr-1" />{appointment.urgency}
          </span>
        </div>

        {/* Actions */}
        <div className="flex gap-2 flex-wrap">
          <button
            onClick={() => setShowDetails(true)}
            className="flex items-center gap-1.5 text-xs font-medium text-brand-700 bg-brand-50 hover:bg-brand-100 px-3 py-1.5 rounded-lg transition"
          >
            <Eye size={12} /> View Details
          </button>
          {appointment.status === 'Pending' && (
            <button
              onClick={() => setShowModal(true)}
              className="flex items-center gap-1.5 text-xs font-medium text-red-600 bg-red-50 hover:bg-red-100 px-3 py-1.5 rounded-lg transition"
            >
              <XCircle size={12} /> Cancel Request
            </button>
          )}
        </div>
      </div>

      {/* Cancel confirmation */}
      <ConfirmationModal
        isOpen={showModal}
        onConfirm={handleCancel}
        onCancel={() => setShowModal(false)}
        title="Cancel Appointment?"
        message={`Are you sure you want to cancel your ${appointment.serviceName} booking (#${appointment.id})?`}
        confirmText="Yes, Cancel"
        danger
      />

      {/* Details modal */}
      {showDetails && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setShowDetails(false)} />
          <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-md p-6 animate-slide-up max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-5">
              <h3 className="font-display text-xl font-bold text-slate-800">Booking Details</h3>
              <button onClick={() => setShowDetails(false)} className="text-slate-400 hover:text-slate-600 text-2xl leading-none">×</button>
            </div>
            <dl className="space-y-3 text-sm">
              {[
                ['Booking ID', `#${appointment.id}`],
                ['Service', appointment.serviceName],
                ['Status', appointment.status],
                ['Urgency', appointment.urgency],
                ['Name', appointment.userName],
                ['Email', appointment.userEmail],
                ['Phone', appointment.phone],
                ['Address', appointment.address],
                ['Preferred Date', preferredDate],
                ['Time Slot', appointment.timeSlot],
                ['Booked On', bookedDate],
                ['Problem Description', appointment.description],
                ...(appointment.adminNote ? [['Admin Note', appointment.adminNote]] : []),
              ].map(([label, value]) => (
                <div key={label} className="flex gap-3">
                  <dt className="w-36 shrink-0 text-slate-400 font-medium">{label}</dt>
                  <dd className="text-slate-700 break-words">{value}</dd>
                </div>
              ))}
            </dl>
            <button onClick={() => setShowDetails(false)} className="mt-6 w-full btn-primary">Close</button>
          </div>
        </div>
      )}
    </>
  )
}
