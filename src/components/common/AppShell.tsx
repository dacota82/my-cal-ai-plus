import type { ReactNode } from 'react'
import { Navigation } from './Navigation'

type AppShellProps = {
  children: ReactNode
}

export function AppShell({ children }: AppShellProps) {
  return (
    <div className="min-h-dvh overflow-x-hidden bg-stone-100 text-stone-900">
      <div className="xl:flex xl:min-h-dvh">
        <aside className="hidden w-60 shrink-0 border-r border-stone-300 bg-white xl:flex xl:flex-col">
          <div className="border-b border-stone-300 px-4 py-5">
            <p className="text-xs font-medium tracking-wide text-stone-500">
              STAGE 1B-2 — In-memory Meals
            </p>
            <p className="mt-1 text-lg font-semibold">My Cal AI Plus</p>
          </div>
          <Navigation variant="sidebar" />
        </aside>

        <div className="flex min-w-0 flex-1 flex-col">
          <header className="border-b border-stone-300 bg-white xl:hidden">
            <div className="mx-auto flex w-full max-w-5xl flex-col gap-1 px-4 py-4">
              <p className="text-xs font-medium tracking-wide text-stone-500">
                STAGE 1B-2 — In-memory Meals
              </p>
              <h1 className="text-xl font-semibold text-stone-900">My Cal AI Plus</h1>
            </div>
          </header>

          <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-6 pb-28 xl:max-w-[1280px] xl:px-8 xl:pb-8">
            {children}
          </main>
        </div>
      </div>

      <Navigation variant="bottom" />
    </div>
  )
}
