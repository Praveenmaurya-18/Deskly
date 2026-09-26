import { NavLink, Outlet, Navigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import ThemeToggle from '../../components/ThemeToggle'

const ownerOnlyPaths = ['/dashboard/clients', '/dashboard/payments', '/dashboard/personal', '/dashboard/settings']

const navItems = [
  { to: '/dashboard', label: 'Overview', end: true, ownerOnly: false },
  { to: '/dashboard/inquiries', label: 'Inquiries', ownerOnly: true },
  { to: '/dashboard/clients', label: 'Clients', ownerOnly: true },
  { to: '/dashboard/projects', label: 'Projects', ownerOnly: false },
  { to: '/dashboard/payments', label: 'Payments & Receipts', ownerOnly: true },
  { to: '/dashboard/personal', label: 'Personal', ownerOnly: true },
  { to: '/dashboard/settings', label: 'Settings', ownerOnly: false },
]

export default function DashboardLayout() {
  const { session, profile, isOwner, loading, signOut } = useAuth()

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-[var(--color-text-muted)] text-sm">
        Loading…
      </div>
    )
  }

  if (!session) return <Navigate to="/login" replace />

  const linkClass = ({ isActive }) =>
    `block rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
      isActive
        ? 'bg-[var(--color-primary-soft)] text-[var(--color-primary)]'
        : 'text-[var(--color-text-muted)] hover:bg-[var(--color-surface-alt)] hover:text-[var(--color-text)]'
    }`

  return (
    <div className="min-h-screen flex bg-[var(--color-bg)]">
      <aside className="w-60 shrink-0 border-r border-[var(--color-border)] flex flex-col p-4">
        <div className="px-2 py-2 mb-4">
          <span className="text-lg font-semibold text-[var(--color-text)]">
            Deskly
          </span>
        </div>
        <nav className="flex-1 space-y-1">
          {navItems
            .filter((item) => !item.ownerOnly || isOwner)
            .map((item) => (
              <NavLink key={item.to} to={item.to} end={item.end} className={linkClass}>
                {item.label}
              </NavLink>
            ))}
        </nav>
        <div className="border-t border-[var(--color-border)] pt-4 mt-4">
          <div className="px-2 mb-3">
            <p className="text-sm font-medium text-[var(--color-text)] truncate">
              {profile?.full_name || session.user.email}
            </p>
            <p className="text-xs text-[var(--color-text-muted)] capitalize">
              {profile?.role || 'member'}
            </p>
          </div>
          <div className="flex items-center gap-2 px-2">
            <ThemeToggle />
            <button
              onClick={signOut}
              className="text-sm text-[var(--color-text-muted)] hover:text-[var(--color-danger)] transition-colors"
            >
              Sign out
            </button>
          </div>
        </div>
      </aside>
      <main className="flex-1 overflow-y-auto">
        <div className="max-w-4xl mx-auto px-8 py-8">
          <Outlet />
        </div>
      </main>
    </div>
  )
}
