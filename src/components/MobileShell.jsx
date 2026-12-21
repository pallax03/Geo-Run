import { Home, Footprints, Users } from 'lucide-react'
import { t } from '../i18n'

const TABS = [
  { path: '/', label: 'nav.home', icon: Home, match: (p) => p === '/' },
  { path: '/runs', label: 'nav.runs', icon: Footprints, match: (p) => p === '/runs' },
  { path: '/friends', label: 'nav.friends', icon: Users, match: (p) => p === '/friends' },
]

// Floating pill navbar shown only on the 3 main tabs; hidden on sub-screens.
export default function MobileShell({ children, showNav, activePath }) {
  const activeIdx = Math.max(0, TABS.findIndex((tab) => tab.match(activePath)))

  return (
    <div className="relative mx-auto flex min-h-dvh w-full max-w-[430px] flex-col bg-base-200 shadow-xl">
      <main className="flex-1">{children}</main>
      {showNav && (
        <div className="pointer-events-none fixed inset-x-0 bottom-0 z-20 mx-auto max-w-[430px] px-5 pb-[max(1rem,env(safe-area-inset-bottom))]">
          <nav className="pointer-events-auto relative grid grid-cols-3 rounded-full border border-base-300/80 bg-base-100/85 p-1 shadow-xl backdrop-blur-md">
            <span
              aria-hidden="true"
              className="absolute top-1 bottom-1 left-1 w-[calc((100%-0.5rem)/3)] rounded-full bg-primary transition-all duration-300 ease-out"
              style={{ transform: `translateX(${activeIdx * 100}%)` }}
            />
            {TABS.map(({ path, label, icon: Icon, match }) => {
              const active = match(activePath)
              return (
                <a
                  key={path}
                  href={`#${path}`}
                  aria-current={active ? 'page' : undefined}
                  className={`relative z-10 flex min-h-12 flex-col items-center justify-center gap-0.5 rounded-full text-[11px] font-semibold transition-colors duration-300 ${active ? 'text-primary-content' : 'text-base-content/60'}`}
                >
                  <Icon size={19} strokeWidth={active ? 2.4 : 2} />
                  {t(label)}
                </a>
              )
            })}
          </nav>
        </div>
      )}
    </div>
  )
}
