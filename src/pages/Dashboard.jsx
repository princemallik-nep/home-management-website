import { useState, useEffect, useCallback } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { getAppointmentsByUser, updateAppointment } from '../utils/localStorage'
import AppointmentCard from '../components/AppointmentCard'
import toast from 'react-hot-toast'
import { CalendarPlus, LayoutDashboard } from 'lucide-react'

const STATUS_ORDER = ['Pending', 'Confirmed', 'Completed', 'Cancelled']

export default function Dashboard() {
  const { user } = useAuth()
  const [appointments, setAppointments] = useState([])

  const load = useCallback(() => {
    setAppointments(getAppointmentsByUser(user.id))
  }, [user.id])

  useEffect(() => { load() }, [load])

  const handleCancel = (id) => {
    updateAppointment(id, { status: 'Cancelled' })
    toast.success('Appointment cancelled.')
    load()
  }

  // Group appointments by status
  const grouped = STATUS_ORDER.reduce((acc, status) => {
    const items = appointments.filter(a => a.status === status)
    if (items.length) acc[status] = items
    return acc
  }, {})

  const statusBadgeColors = {
    Pending:   'bg-amber-100 text-amber-700',
    Confirmed: 'bg-blue-100 text-blue-700',
    Completed: 'bg-emerald-100 text-emerald-700',
    Cancelled: 'bg-red-100 text-red-600',
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <LayoutDashboard size={20} className="text-brand-600" />
            <h1 className="font-display text-3xl font-bold text-slate-800">My Dashboard</h1>
          </div>
          <p className="text-slate-500 text-sm">Welcome back, <span className="font-medium text-slate-700">{user.name}</span> 👋</p>
        </div>
        <Link to="/services" className="btn-primary flex items-center gap-2 whitespace-nowrap">
          <CalendarPlus size={16} /> Book New Service
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-10">
        {[
          { label: 'Total', count: appointments.length, color: 'bg-slate-800 text-white' },
          { label: 'Pending', count: appointments.filter(a => a.status === 'Pending').length, color: 'bg-amber-50 text-amber-700 border border-amber-100' },
          { label: 'Confirmed', count: appointments.filter(a => a.status === 'Confirmed').length, color: 'bg-blue-50 text-blue-700 border border-blue-100' },
          { label: 'Completed', count: appointments.filter(a => a.status === 'Completed').length, color: 'bg-emerald-50 text-emerald-700 border border-emerald-100' },
        ].map(({ label, count, color }) => (
          <div key={label} className={`rounded-2xl p-5 flex flex-col gap-1 ${color}`}>
            <span className="text-2xl font-display font-bold">{count}</span>
            <span className="text-xs font-medium uppercase tracking-wide opacity-70">{label}</span>
          </div>
        ))}
      </div>

      {/* Appointments grouped by status */}
      {appointments.length === 0 ? (
        <div className="text-center py-20 card">
          <p className="text-5xl mb-4">📭</p>
          <h3 className="font-display text-xl font-bold text-slate-700 mb-2">No appointments yet</h3>
          <p className="text-slate-500 text-sm mb-6">Book your first home service to get started.</p>
          <Link to="/services" className="btn-primary inline-flex items-center gap-2">
            <CalendarPlus size={16} /> Browse Services
          </Link>
        </div>
      ) : (
        <div className="space-y-10">
          {STATUS_ORDER.map(status => {
            const items = grouped[status]
            if (!items) return null
            return (
              <div key={status}>
                <div className="flex items-center gap-3 mb-4">
                  <h2 className="font-display text-lg font-bold text-slate-700">{status}</h2>
                  <span className={`badge ${statusBadgeColors[status]}`}>{items.length}</span>
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  {items.map(apt => (
                    <AppointmentCard key={apt.id} appointment={apt} onCancel={handleCancel} />
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
