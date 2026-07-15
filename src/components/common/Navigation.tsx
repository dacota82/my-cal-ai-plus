import { NavLink } from 'react-router-dom'

const navItems = [
  { to: '/', label: 'Dashboard', end: true },
  { to: '/scan', label: 'Food Scan', end: false },
  { to: '/manual', label: 'Manual Entry', end: false },
] as const

type NavigationProps = {
  variant: 'sidebar' | 'bottom'
}

function linkClassName(isActive: boolean, variant: NavigationProps['variant']) {
  const base =
    'inline-flex min-h-11 items-center justify-center rounded-md px-4 text-sm font-medium'
  if (variant === 'sidebar') {
    return [
      base,
      'w-full justify-start',
      isActive ? 'bg-stone-800 text-white' : 'text-stone-800 hover:bg-stone-200',
    ].join(' ')
  }
  return [
    base,
    'flex-1',
    isActive ? 'bg-stone-800 text-white' : 'bg-stone-100 text-stone-800',
  ].join(' ')
}

export function Navigation({ variant }: NavigationProps) {
  const listClassName =
    variant === 'sidebar'
      ? 'flex flex-col gap-2'
      : 'mx-auto flex w-full max-w-3xl gap-2 px-3 py-2'

  return (
    <nav
      aria-label="주 메뉴"
      className={
        variant === 'sidebar'
          ? 'px-3 py-4'
          : 'fixed inset-x-0 bottom-0 z-20 border-t border-stone-300 bg-white xl:hidden'
      }
    >
      <ul className={listClassName}>
        {navItems.map((item) => (
          <li key={item.to} className={variant === 'bottom' ? 'flex flex-1' : undefined}>
            <NavLink
              to={item.to}
              end={item.end}
              className={({ isActive }) => linkClassName(isActive, variant)}
            >
              {item.label}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  )
}
