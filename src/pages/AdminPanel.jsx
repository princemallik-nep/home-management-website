import { useState, useEffect, useCallback } from 'react'
import {
  getAppointments, updateAppointment, deleteAppointment
} from '../utils/localStorage'
import ConfirmationModal from '../components/ConfirmationModal'
import toast from 'react-hot-toast'
import { format } from 'date-fns'
import {
  ShieldCheck, Search, Trash2, CheckCheck, Ban, CheckCircle,
  MessageSquarePlus, Filter, SortDesc, X
} from 'lucide-react'

const STATUS_COLORS = {
  Pending:   'bg-amber-100 text-amber-700',
  Confirmed: 'bg-blue-100 text-blue-700',
  Completed: 'bg-emerald-100 text-emerald-700',
  Cancelled: 'bg-red-100 text-red-600',
}
const URGENCY_COLORS = {
  Normal:    'bg-green-100 text-green-700',
  Urgent:    'bg-orange-100 text-orange-700',
  Emergency: 'bg-red-100 text-red-700',
}

export default function AdminPanel() {
  const [appointments, setAppointments] = useState([])
  const [filtered, setFiltered] = useState([])

  // Filters
  const [searchQ, setSearchQ] = useState('')
  const [filterStatus, setFilterStatus] = useState('')
  const [filterUrgency, setFilterUrgency] = useState('')
  const [sortBy, setSortBy] = useState('latest')

  // Modals
  const [confirmModal, setConfirmModal] = useState({ open: false, id: null, action: null, label: '' })
  const [noteModal, setNoteModal] = useState({ open: false, id: null, note: '' })

  const load = useCallback(() => {
    const all = getAppointments()
    setAppointments(all)
  }, [])

  useEffect(() => { load() }, [load])

  // Apply filters + sort
  useEffect(() => {
    let list = [...appointments]

    if (searchQ) {
      const q = searchQ.toLowerCase()
      list = list.filter(a =>
        a.userName?.toLowerCase().includes(q) ||
        a.userEmail?.toLowerCase().includes(q) ||
        a.id?.toLowerCase().includes(q)
      )
    }
    if (filterStatus) list = list.filter(a => a.status === filterStatus)
    if (filterUrgency) list = list.filter(a => a.urgency === filterUrgency)

    if (sortBy === 'latest') {
      list.sort((a, b) => new Date(b.bookedAt) - new Date(a.bookedAt))
    } else if (sortBy === 'urgency') {
      const order = { Emergency: 0, Urgent: 1, Normal: 2 }
      list.sort((a, b) => (order[a.urgency] ?? 3) - (order[b.urgency] ?? 3))
    }

    setFiltered(list)
  }, [appointments, searchQ, filterStatus, filterUrgency, sortBy])

  // Stats
  const stats = {
    total: appointments.length,
    pending: appointments.filter(a => a.status === 'Pending').length,
    confirmed: appointments.filter(a => a.status === 'Confirmed').length,
    completed: appointments.filter(a => a.status === 'Completed').length,
  }

  const openConfirm = (id, action, label) =>
    setConfirmModal({ open: true, id, action, label })

  const executeAction = () => {
    const { id, action } = confirmModal
    if (action === 'delete') {
      deleteAppointment(id)
      toast.success('Appointment deleted.')
    } else if (action === 'cancel') {
      updateAppointment(id, { status: 'Cancelled' })
      toast.success('Appointment cancelled.')
    } else if (action === 'confirm') {
      updateAppointment(id, { status: 'Confirmed' })
      toast.success('Appointment confirmed!')
    } else if (action === 'complete') {
      updateAppointment(id, { status: 'Completed' })
      toast.success('Appointment marked as completed.')
    }
    setConfirmModal({ open: false, id: null, action: null, label: '' })
    load()
  }

  const saveNote = () => {
    updateAppointment(noteModal.id, { adminNote: noteModal.note })
    toast.success('Note saved.')
    setNoteModal({ open: false, id: null, note: '' })
    load()
  }

  const fmtDate = (d) => {
    try { return format(new Date(d), 'dd MMM yy') }
    catch { return d }
  }

  const clearFilters = () => {
    setSearchQ(''); setFilterStatus(''); setFilterUrgency(''); setSortBy('latest')
  }
  const hasFilters = searchQ || filterStatus || filterUrgency || sortBy !== 'latest'

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Header */}
      <div className="flex items-center gap-3 mb-8">
        <div className="w-10 h-10 bg-brand-600 rounded-xl flex items-center justify-center">
          <ShieldCheck size={20} className="text-white" />
        </div>
        <div>
          <h1 className="font-display text-3xl font-bold text-slate-800">Admin Panel</h1>
          <p className="text-sm text-slate-500">Manage all customer appointments</p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
        {[
          { label: 'Total', count: stats.total, bg: 'bg-slate-800 text-white' },
          { label: 'Pending', count: stats.pending, bg: 'bg-amber-50 text-amber-700 border border-amber-100' },
          { label: 'Confirmed', count: stats.confirmed, bg: 'bg-blue-50 text-blue-700 border border-blue-100' },
          { label: 'Completed', count: stats.completed, bg: 'bg-emerald-50 text-emerald-700 border border-emerald-100' },
        ].map(({ label, count, bg }) => (
          <div key={label} className={`rounded-2xl p-5 ${bg}`}>
            <div className="text-2xl font-display font-bold">{count}</div>
            <div className="text-xs font-medium uppercase tracking-wide opacity-70 mt-0.5">{label}</div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="card p-4 mb-6">
        <div className="flex flex-wrap gap-3 items-center">
          {/* Search */}
          <div className="relative flex-1 min-w-[200px]">
            <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQ}
              onChange={e => setSearchQ(e.target.value)}
              placeholder="Search by name, email, or ID…"
              className="input-field pl-9 py-2.5 text-sm"
            />
          </div>

          {/* Status filter */}
          <div className="flex items-center gap-1.5">
            <Filter size={14} className="text-slate-400" />
            <select value={filterStatus} onChange={e => setFilterStatus(e.target.value)}
              className="input-field py-2.5 text-sm w-auto">
              <option value="">All Statuses</option>
              {['Pending', 'Confirmed', 'Completed', 'Cancelled'].map(s =>
                <option key={s}>{s}</option>
              )}
            </select>
          </div>

          {/* Urgency filter */}
          <select value={filterUrgency} onChange={e => setFilterUrgency(e.target.value)}
            className="input-field py-2.5 text-sm w-auto">
            <option value="">All Urgencies</option>
            {['Normal', 'Urgent', 'Emergency'].map(u => <option key={u}>{u}</option>)}
          </select>

          {/* Sort */}
          <div className="flex items-center gap-1.5">
            <SortDesc size={14} className="text-slate-400" />
            <select value={sortBy} onChange={e => setSortBy(e.target.value)}
              className="input-field py-2.5 text-sm w-auto">
              <option value="latest">Latest First</option>
              <option value="urgency">Urgency First</option>
            </select>
          </div>

          {hasFilters && (
            <button onClick={clearFilters}
              className="flex items-center gap-1 text-xs text-slate-500 hover:text-red-500 transition px-2 py-1.5">
              <X size={13} /> Clear
            </button>
          )}
        </div>
        <p className="text-xs text-slate-400 mt-2">{filtered.length} appointment{filtered.length !== 1 ? 's' : ''} shown</p>
      </div>

      {/* Table / Cards */}
      {filtered.length === 0 ? (
        <div className="card text-center py-16">
          <p className="text-4xl mb-3">📋</p>
          <p className="text-slate-500">No appointments match your filters.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map(apt => (
            <div
              key={apt.id}
              className={`card p-5 border-l-4 ${apt.urgency === 'Emergency' ? 'border-l-red-500 bg-red-50/30' : apt.urgency === 'Urgent' ? 'border-l-orange-400' : 'border-l-brand-400'}`}
            >
              <div className="flex flex-wrap items-start gap-4 justify-between">
                {/* Left info */}
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <span className="font-mono text-xs font-bold text-slate-500">#{apt.id}</span>
                    <span className={`badge ${STATUS_COLORS[apt.status]}`}>{apt.status}</span>
                    <span className={`badge ${URGENCY_COLORS[apt.urgency]}`}>{apt.urgency}</span>
                    {apt.urgency === 'Emergency' && (
                      <span className="badge bg-red-200 text-red-800 animate-pulse">🚨 EMERGENCY</span>
                    )}
                  </div>
                  <p className="font-semibold text-slate-800">{apt.serviceName}</p>
                  <p className="text-sm text-slate-500 truncate">{apt.userName} · {apt.userEmail}</p>
                  <div className="flex flex-wrap gap-3 mt-1.5 text-xs text-slate-400">
                    <span>📅 Appt: {fmtDate(apt.preferredDate)} · {apt.timeSlot}</span>
                    <span>🗓 Booked: {fmtDate(apt.bookedAt)}</span>
                  </div>
                  {apt.adminNote && (
                    <p className="mt-2 text-xs bg-amber-50 border border-amber-200 text-amber-700 px-3 py-1.5 rounded-lg inline-block">
                      📝 Note: {apt.adminNote}
                    </p>
                  )}
                </div>

                {/* Action buttons */}
                <div className="flex flex-wrap gap-2">
                  {apt.status === 'Pending' && (
                    <button onClick={() => openConfirm(apt.id, 'confirm', 'confirm this appointment')}
                      className="flex items-center gap-1.5 text-xs font-medium bg-blue-50 text-blue-700 hover:bg-blue-100 px-3 py-1.5 rounded-lg transition">
                      <CheckCircle size={12} /> Confirm
                    </button>
                  )}
                  {apt.status === 'Confirmed' && (
                    <button onClick={() => openConfirm(apt.id, 'complete', 'mark as completed')}
                      className="flex items-center gap-1.5 text-xs font-medium bg-emerald-50 text-emerald-700 hover:bg-emerald-100 px-3 py-1.5 rounded-lg transition">
                      <CheckCheck size={12} /> Complete
                    </button>
                  )}
                  {!['Cancelled', 'Completed'].includes(apt.status) && (
                    <button onClick={() => openConfirm(apt.id, 'cancel', 'cancel this appointment')}
                      className="flex items-center gap-1.5 text-xs font-medium bg-orange-50 text-orange-700 hover:bg-orange-100 px-3 py-1.5 rounded-lg transition">
                      <Ban size={12} /> Cancel
                    </button>
                  )}
                  <button
                    onClick={() => setNoteModal({ open: true, id: apt.id, note: apt.adminNote || '' })}
                    className="flex items-center gap-1.5 text-xs font-medium bg-slate-100 text-slate-600 hover:bg-slate-200 px-3 py-1.5 rounded-lg transition">
                    <MessageSquarePlus size={12} /> Note
                  </button>
                  <button onClick={() => openConfirm(apt.id, 'delete', 'permanently delete this appointment')}
                    className="flex items-center gap-1.5 text-xs font-medium bg-red-50 text-red-600 hover:bg-red-100 px-3 py-1.5 rounded-lg transition">
                    <Trash2 size={12} /> Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Confirm modal */}
      <ConfirmationModal
        isOpen={confirmModal.open}
        onConfirm={executeAction}
        onCancel={() => setConfirmModal({ open: false })}
        title="Confirm Action"
        message={`Are you sure you want to ${confirmModal.label}?`}
        confirmText="Yes, Proceed"
        danger={['cancel', 'delete'].includes(confirmModal.action)}
      />

      {/* Note modal */}
      {noteModal.open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setNoteModal({ open: false })} />
          <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-sm p-6 animate-slide-up">
            <h3 className="font-display text-lg font-bold text-slate-800 mb-4">Add / Edit Note</h3>
            <textarea
              value={noteModal.note}
              onChange={e => setNoteModal(prev => ({ ...prev, note: e.target.value }))}
              rows={4}
              placeholder="Internal admin note…"
              className="input-field mb-4"
              autoFocus
            />
            <div className="flex gap-3">
              <button onClick={() => setNoteModal({ open: false })} className="flex-1 btn-secondary text-sm">Cancel</button>
              <button onClick={saveNote} className="flex-1 btn-primary text-sm">Save Note</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
