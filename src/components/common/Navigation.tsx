import { NavLink } from 'react-router-dom'

const navItems = [
  { to: '/', label: 'Dashboard', end: true },
  { to: '/scan', label: 'Food Scan', end: false },
  { to: '/manual', label: 'Manual Entry', end: false },
] as const

export function Navigation() {
  return (
    <nav aria-label="주 메뉴" className="border-b border-stone-300 bg-white">
      <ul className="mx-auto flex max-w-3xl flex-wrap gap-2 px-4 py-3">
        {navItems.map((item) => (
          <li key={item.to}>
            <NavLink
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                [
                  'inline-flex min-h-11 items-center justify-center rounded-md px-4 text-sm font-medium',
                  isActive
                    ? 'bg-stone-800 text-white'
                    : 'bg-stone-100 text-stone-800 hover:bg-stone-200',
                ].join(' ')
              }
            >
              {item.label}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  )
}
