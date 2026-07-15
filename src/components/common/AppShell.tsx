import type { ReactNode } from 'react'
import { Navigation } from './Navigation'

type AppShellProps = {
  children: ReactNode
}

export function AppShell({ children }: AppShellProps) {
  return (
    <div className="min-h-dvh overflow-x-hidden">
      <header className="border-b border-stone-300 bg-white">
        <div className="mx-auto flex max-w-3xl flex-col gap-1 px-4 py-4">
          <p className="text-xs font-medium tracking-wide text-stone-500">
            STAGE 1A — Foundation
          </p>
          <h1 className="text-xl font-semibold text-stone-900">My Cal AI Plus</h1>
        </div>
      </header>
      <Navigation />
      <main className="mx-auto max-w-3xl px-4 py-6">{children}</main>
    </div>
  )
}
