import { NavLink, Outlet } from 'react-router-dom'

const links = [
  { to: '/', label: 'Landing' },
  { to: '/auth', label: 'Auth' },

  { to: '/student/dashboard', label: 'Student • Dashboard' },
  { to: '/student/alerts', label: 'Student • Alerts' },
  { to: '/student/messages', label: 'Student • Messages' },

  { to: '/staff/command-center', label: 'Staff • Command' },
  { to: '/staff/courses', label: 'Staff • Courses' },
  { to: '/staff/cases/critical-demo', label: 'Staff • Critical Case' },

  { to: '/admin/import', label: 'Admin • Import' },
  { to: '/admin/reports', label: 'Admin • Reports' },
]

export default function RootLayout() {
  return (
    <div className="min-h-screen bg-background-dark text-white font-display">
      <header className="sticky top-0 z-50 glass-panel border-b-0 border-b-white/5">
        <div className="max-w-[1280px] mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-primary">bar_chart</span>
            <span className="font-bold tracking-widest">BASELINE</span>
          </div>

          <nav className="hidden md:flex items-center gap-2 flex-wrap justify-end">
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  [
                    'text-xs font-mono uppercase tracking-widest px-3 py-2 rounded-lg transition-colors',
                    isActive ? 'bg-white/10 text-white' : 'text-gray-400 hover:text-white hover:bg-white/5',
                  ].join(' ')
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>
        </div>
      </header>

      <main>
        <Outlet />
      </main>
    </div>
  )
}
