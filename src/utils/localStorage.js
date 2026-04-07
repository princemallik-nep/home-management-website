// ── localStorage helper utilities ──────────────────────────────────────────

// Default admin & demo users
const DEFAULT_USERS = [
  {
    id: 'u-admin',
    name: 'Admin User',
    email: 'admin@homemanage.com',
    password: 'admin123',
    role: 'admin',
    createdAt: new Date('2024-01-01').toISOString(),
  },
  {
    id: 'u-demo',
    name: 'Demo User',
    email: 'user@test.com',
    password: 'user123',
    role: 'user',
    createdAt: new Date('2024-01-15').toISOString(),
  },
]

// Default 5 demo appointments (2 for demo user, 3 for admin's view)
const DEFAULT_APPOINTMENTS = [
  {
    id: 'BK001',
    userId: 'u-demo',
    userEmail: 'user@test.com',
    userName: 'Demo User',
    serviceId: 'plumbing',
    serviceName: 'Plumbing',
    phone: '9876543210',
    address: '12 Green Park, New Delhi 110016',
    description: 'Kitchen sink is leaking badly and needs immediate repair.',
    preferredDate: '2025-04-20',
    timeSlot: 'Morning 9AM-12PM',
    urgency: 'Urgent',
    status: 'Confirmed',
    bookedAt: new Date('2025-04-10').toISOString(),
    adminNote: 'Technician assigned.',
  },
  {
    id: 'BK002',
    userId: 'u-demo',
    userEmail: 'user@test.com',
    userName: 'Demo User',
    serviceId: 'cleaning',
    serviceName: 'Cleaning',
    phone: '9876543210',
    address: '12 Green Park, New Delhi 110016',
    description: 'Full house deep cleaning required before Diwali.',
    preferredDate: '2025-04-25',
    timeSlot: 'Afternoon 12PM-4PM',
    urgency: 'Normal',
    status: 'Pending',
    bookedAt: new Date('2025-04-12').toISOString(),
    adminNote: '',
  },
  {
    id: 'BK003',
    userId: 'u-admin',
    userEmail: 'admin@homemanage.com',
    userName: 'Admin User',
    serviceId: 'electrical',
    serviceName: 'Electrical',
    phone: '8765432109',
    address: '5 MG Road, Bengaluru 560001',
    description: 'Wiring short circuit in living room needs urgent fix.',
    preferredDate: '2025-04-18',
    timeSlot: 'Morning 9AM-12PM',
    urgency: 'Emergency',
    status: 'Pending',
    bookedAt: new Date('2025-04-13').toISOString(),
    adminNote: '',
  },
  {
    id: 'BK004',
    userId: 'u-admin',
    userEmail: 'admin@homemanage.com',
    userName: 'Admin User',
    serviceId: 'hvac',
    serviceName: 'HVAC',
    phone: '8765432109',
    address: '5 MG Road, Bengaluru 560001',
    description: 'AC is not cooling properly, needs servicing.',
    preferredDate: '2025-04-22',
    timeSlot: 'Evening 4PM-8PM',
    urgency: 'Normal',
    status: 'Completed',
    bookedAt: new Date('2025-04-09').toISOString(),
    adminNote: 'Service completed successfully.',
  },
  {
    id: 'BK005',
    userId: 'u-admin',
    userEmail: 'admin@homemanage.com',
    userName: 'Admin User',
    serviceId: 'painting',
    serviceName: 'Painting',
    phone: '8765432109',
    address: '5 MG Road, Bengaluru 560001',
    description: 'Bedroom walls need fresh coat of paint.',
    preferredDate: '2025-05-05',
    timeSlot: 'Morning 9AM-12PM',
    urgency: 'Normal',
    status: 'Pending',
    bookedAt: new Date('2025-04-14').toISOString(),
    adminNote: '',
  },
]

// ── Users ──────────────────────────────────────────────────────────────────

export function getUsers() {
  const raw = localStorage.getItem('users')
  if (!raw) {
    localStorage.setItem('users', JSON.stringify(DEFAULT_USERS))
    return DEFAULT_USERS
  }
  return JSON.parse(raw)
}

export function saveUsers(users) {
  localStorage.setItem('users', JSON.stringify(users))
}

export function findUserByEmail(email) {
  return getUsers().find(u => u.email.toLowerCase() === email.toLowerCase())
}

export function addUser(user) {
  const users = getUsers()
  users.push(user)
  saveUsers(users)
}

// ── Appointments ───────────────────────────────────────────────────────────

export function getAppointments() {
  const raw = localStorage.getItem('appointments')
  if (!raw) {
    localStorage.setItem('appointments', JSON.stringify(DEFAULT_APPOINTMENTS))
    return DEFAULT_APPOINTMENTS
  }
  return JSON.parse(raw)
}

export function saveAppointments(appointments) {
  localStorage.setItem('appointments', JSON.stringify(appointments))
}

export function getAppointmentsByUser(userId) {
  return getAppointments().filter(a => a.userId === userId)
}

export function addAppointment(appointment) {
  const all = getAppointments()
  all.unshift(appointment) // newest first
  saveAppointments(all)
}

export function updateAppointment(id, updates) {
  const all = getAppointments()
  const idx = all.findIndex(a => a.id === id)
  if (idx !== -1) {
    all[idx] = { ...all[idx], ...updates }
    saveAppointments(all)
  }
}

export function deleteAppointment(id) {
  const all = getAppointments().filter(a => a.id !== id)
  saveAppointments(all)
}

// ── Services ───────────────────────────────────────────────────────────────

export const SERVICES = [
  {
    id: 'plumbing',
    name: 'Plumbing',
    emoji: '🔧',
    color: 'blue',
    shortDesc: 'Pipe fixing, leakage repair & installation',
    longDesc: 'Expert plumbers handle everything from dripping taps and blocked drains to full pipe replacement and new fixture installation. Available 7 days a week.',
    startingPrice: '₹299',
    features: ['Leak detection & repair', 'Pipe replacement', 'Drain unblocking', 'Fixture installation', 'Water heater repair'],
  },
  {
    id: 'electrical',
    name: 'Electrical',
    emoji: '⚡',
    color: 'yellow',
    shortDesc: 'Wiring, fixtures & electrical repair',
    longDesc: 'Certified electricians for all your wiring needs — from faulty switches and short circuits to complete rewiring and new fixture installations. Safety first.',
    startingPrice: '₹399',
    features: ['Short circuit repair', 'New wiring & rewiring', 'Switchboard repair', 'Light fixture installation', 'MCB/Fuse replacement'],
  },
  {
    id: 'cleaning',
    name: 'Cleaning',
    emoji: '🧹',
    color: 'green',
    shortDesc: 'House, office & deep cleaning',
    longDesc: 'Professional cleaning teams equipped with industrial-grade tools for spotless results. From routine home cleaning to post-construction deep cleaning.',
    startingPrice: '₹499',
    features: ['Full house cleaning', 'Deep cleaning', 'Kitchen & bathroom scrub', 'Office cleaning', 'Post-renovation cleanup'],
  },
  {
    id: 'hvac',
    name: 'HVAC',
    emoji: '❄️',
    color: 'cyan',
    shortDesc: 'AC, heater service & repair',
    longDesc: 'Keep your home comfortable year-round with expert HVAC service. AC installation, gas refilling, filter cleaning, heater repair, and full system servicing.',
    startingPrice: '₹599',
    features: ['AC service & repair', 'Gas refilling', 'Filter cleaning', 'Heater repair', 'Thermostat installation'],
  },
  {
    id: 'painting',
    name: 'Painting',
    emoji: '🎨',
    color: 'pink',
    shortDesc: 'Walls, textures & waterproofing',
    longDesc: 'Transform your living spaces with premium quality painting. We offer a wide range of finishes from classic emulsions to modern texture paints and waterproofing solutions.',
    startingPrice: '₹899',
    features: ['Interior painting', 'Exterior painting', 'Texture finishes', 'Waterproofing', 'Wood polishing'],
  },
  {
    id: 'carpentry',
    name: 'Carpentry',
    emoji: '🪵',
    color: 'orange',
    shortDesc: 'Furniture repair & installation',
    longDesc: 'Skilled carpenters for all your woodwork needs — assembling flat-pack furniture, repairing broken doors and cabinets, installing wardrobes, and custom woodwork.',
    startingPrice: '₹349',
    features: ['Furniture assembly', 'Door & window repair', 'Wardrobe installation', 'Cabinet making', 'Custom woodwork'],
  },
]

export function getServiceById(id) {
  return SERVICES.find(s => s.id === id)
}
