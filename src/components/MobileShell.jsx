import { useLayoutEffect, useRef } from 'react'
import { followLink, scrollPosition } from '../router'
import { Home, Footprints, Users } from 'lucide-react'
import { t } from '../i18n'

const TABS = [
  { path: '/', label: 'nav.home', icon: Home, match: (p) => p === '/' },
  { path: '/runs', label: 'nav.runs', icon: Footprints, match: (p) => p === '/runs' },
  { path: '/friends', label: 'nav.friends', icon: Users, match: (p) => p === '/friends' },
]

// Floating pill navbar shown only on the 3 main tabs; hidden on sub-screens.
export default function MobileShell({ children, showNav, activePath }) {
  const main = useRef(null)
  useLayoutEffect(() => {
    main.current.scrollTop = scrollPosition()
  }, [activePath])

  const activeIdx = Math.max(0, TABS.findIndex((tab) => tab.match(activePath)))

  return (
    <div onClick={followLink} className="relative mx-auto flex h-dvh w-full max-w-[430px] flex-col bg-base-200 shadow-xl">
      <main ref={main} className={`min-h-0 flex-1 overflow-y-auto ${showNav ? 'with-nav' : ''}`}>{children}</main>
      {showNav && (
        <div className="pointer-events-none fixed inset-x-0 bottom-0 z-20 mx-auto w-[calc(100%-1.5rem)] max-w-[368px] pb-[max(0.75rem,env(safe-area-inset-bottom))]">
          <nav className="pointer-events-auto relative grid grid-cols-3 rounded-full border border-base-300/80 bg-base-100/85 p-[3px] shadow-lg backdrop-blur-md">
            <span
              aria-hidden="true"
              className="absolute inset-y-[3px] left-[3px] w-[calc((100%-6px)/3)] rounded-full bg-primary motion-safe:transition-transform duration-[250ms] ease-out"
              style={{ transform: `translateX(${activeIdx * 100}%)` }}
            />
            {TABS.map(({ path, label, icon: Icon, match }) => {
              const active = match(activePath)
              return (
                <a
                  key={path}
                  href={`#${path}`}
                  aria-current={active ? 'page' : undefined}
                  className={`relative z-10 flex min-h-11 flex-col items-center justify-center gap-1 rounded-full py-2.5 text-[11px] leading-[14px] font-semibold transition-colors duration-150 active:bg-base-content/15 motion-safe:transition-[color,background-color,scale] motion-safe:active:scale-[0.94] focus-visible:outline-2 focus-visible:outline-info ${active ? 'text-primary-content' : 'text-base-content/75'}`}
                >
                  <Icon size={14} aria-hidden="true" strokeWidth={active ? 2.4 : 2} />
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
