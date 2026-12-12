import { useState } from 'react'
import { AlertTriangle, HelpCircle, LogOut, Menu, Shield, WifiOff, X } from 'lucide-react'
import { Button } from '../ui/button'
import { cn } from '../../lib/utils'

interface NavbarProps {
  currentPath: string
  onNavigate: (to: string) => void
  isOnline: boolean
}

export function Navbar({ currentPath, onNavigate, isOnline }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [showExitNote, setShowExitNote] = useState(false)

  const handleQuickExit = () => {
    window.location.replace('https://www.google.com')
  }

  const navItems = [
    { label: 'Incidents', path: '/' },
    { label: 'Official Resources', path: '/resources' },
    { label: 'Privacy & Safety', path: '/privacy' },
  ]

  const go = (path: string) => {
    setMobileOpen(false)
    onNavigate(path)
  }

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0b101b]/95 backdrop-blur-md no-print">
      <div className="mx-auto flex h-16 sm:h-[68px] max-w-6xl items-center justify-between gap-2 sm:gap-4 px-3.5 sm:px-8">
        {/* Brand */}
        <button
          type="button"
          onClick={() => go('/')}
          className="flex min-w-0 items-center gap-2.5 sm:gap-3 text-left focus-visible:outline-2 focus-visible:outline-blue-400 rounded-lg cursor-pointer"
        >
          <span className="flex h-9 w-9 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-lg bg-[#161f30] border border-white/15 text-blue-400">
            <Shield className="h-5 w-5" aria-hidden="true" />
          </span>
          <div className="min-w-0">
            <span className="block truncate text-[15px] sm:text-[17px] font-semibold tracking-tight text-white leading-none">
              CYBERSHIELD
            </span>
            <span className="hidden md:block text-[13px] text-slate-400 mt-1 leading-none">
              Cyber incidents. Clear actions. Immediate help.
            </span>
          </div>
        </button>

        {/* Desktop Nav */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-1">
          {navItems.map((item) => {
            const active =
              item.path === '/'
                ? currentPath === '/' || currentPath.startsWith('/incident')
                : currentPath === item.path
            return (
              <button
                key={item.path}
                type="button"
                onClick={() => go(item.path)}
                className={cn(
                  'rounded-lg px-4 py-2 text-[15px] font-medium transition-colors cursor-pointer',
                  active
                    ? 'bg-white/10 text-white'
                    : 'text-slate-300 hover:bg-white/5 hover:text-white',
                )}
              >
                {item.label}
              </button>
            )
          })}
        </nav>

        {/* Right Controls */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2.5">
          {!isOnline && (
            <span
              className="hidden sm:inline-flex items-center gap-1.5 rounded-md border border-amber-400/35 bg-amber-500/15 px-3 py-1.5 text-[13px] font-medium text-amber-100"
              title="Viewing locally cached guidance. External reporting portals require an internet connection."
            >
              <WifiOff className="h-4 w-4" aria-hidden="true" />
              Offline Guide
            </span>
          )}

          <div className="relative flex items-center gap-1">
            <button
              type="button"
              onClick={() => setShowExitNote((v) => !v)}
              aria-label="About Quick Exit and browser history"
              aria-expanded={showExitNote}
              className="flex h-9 w-8 sm:h-10 sm:w-9 items-center justify-center rounded-lg text-slate-400 hover:bg-white/10 hover:text-white cursor-pointer"
              title="Quick Exit privacy note"
            >
              <HelpCircle className="h-[18px] w-[18px]" aria-hidden="true" />
            </button>
            <Button
              type="button"
              variant="destructive"
              size="sm"
              onClick={handleQuickExit}
              className="h-9 sm:h-10 px-2.5 sm:px-4 gap-1.5 text-[13px] sm:text-[14px] font-semibold"
              title="Leave this site immediately (does not clear browser history)"
            >
              <LogOut className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>
                <span className="hidden min-[380px]:inline">Quick </span>Exit
              </span>
            </Button>

            {showExitNote && (
              <div
                role="dialog"
                aria-label="Quick Exit privacy warning"
                className="fixed sm:absolute right-3 sm:right-0 top-16 sm:top-12 w-[calc(100vw-1.5rem)] max-w-80 rounded-xl border border-white/15 bg-[#121824] p-4 text-[14px] text-slate-200 shadow-2xl z-50"
              >
                <div className="flex items-start gap-2.5">
                  <AlertTriangle className="h-5 w-5 shrink-0 text-amber-400 mt-0.5" aria-hidden="true" />
                  <div className="space-y-2">
                    <p className="font-semibold text-white">Quick Exit leaves immediately</p>
                    <p className="text-slate-300 leading-relaxed">
                      <strong>Important:</strong> Quick Exit opens Google in this tab, but it{' '}
                      <span className="underline">does not erase your browser history</span>. Use Private/Incognito mode
                      or clear your browser history manually if someone inspects your device.
                    </p>
                    <button
                      type="button"
                      onClick={() => setShowExitNote(false)}
                      className="text-blue-400 hover:text-blue-300 font-medium cursor-pointer"
                    >
                      Close note
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="flex md:hidden h-10 w-10 items-center justify-center rounded-lg border border-white/15 text-slate-200 hover:bg-white/10 cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-white/10 bg-[#111827] px-5 py-4 md:hidden">
          {!isOnline && (
            <div className="mb-3 flex items-center gap-2 rounded-lg border border-amber-400/30 bg-amber-500/10 px-3.5 py-2.5 text-sm text-amber-100">
              <WifiOff className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Offline mode: locally cached incident guides remain accessible.</span>
            </div>
          )}
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {navItems.map((item) => (
              <button
                key={item.path}
                type="button"
                onClick={() => go(item.path)}
                className="rounded-lg px-3.5 py-3 text-left text-base font-medium text-slate-100 hover:bg-white/10 cursor-pointer"
              >
                {item.label}
              </button>
            ))}
          </nav>
        </div>
      )}
    </header>
  )
}
