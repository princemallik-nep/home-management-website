# HomeManage — Trusted Home Services Booking

A full-featured home services booking web app built with React, Tailwind CSS, and localStorage.

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Run dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 🔐 Default Accounts

| Role  | Email                   | Password  |
|-------|-------------------------|-----------|
| Admin | admin@homemanage.com    | admin123  |
| User  | user@test.com           | user123   |

## 📁 Project Structure

```
src/
├── components/      # Reusable UI components
├── context/         # React Context (Auth)
├── pages/           # Route pages
└── utils/           # Helpers (localStorage, validation, ID gen)
```

## 🌐 Deploy to Vercel

1. Push this repo to GitHub
2. Go to [vercel.com](https://vercel.com) → New Project
3. Import your GitHub repo
4. Framework: **Vite**
5. Click Deploy — done!

> No environment variables needed. All data stored in browser localStorage.

## ✨ Features

- Login / Signup with localStorage auth
- Book appointments for 6 home services
- User dashboard with status tracking
- Admin panel with filters, actions & stats
- Responsive mobile-first design
- Toast notifications
- Confirmation modals
