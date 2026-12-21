import { ChevronLeft, X } from 'lucide-react'
import { t } from '../i18n'

// Reusable top bar for main tabs (title + right action) and sub-screens (back/close + title + right action).
export default function ScreenHeader({ title, backTo, onBack, closeIcon = false, right, floating = false }) {
  const Icon = closeIcon ? X : ChevronLeft
  const hasBack = backTo !== undefined || onBack

  const content = (
    <>
      {hasBack &&
        (onBack ? (
          <button
            className="btn btn-ghost btn-square btn-sm min-h-11 min-w-11 rounded-xl"
            onClick={onBack}
            aria-label={t(closeIcon ? 'nav.close' : 'nav.back')}
          >
            <Icon size={22} />
          </button>
        ) : (
          <a
            href={`#${backTo}`}
            className="btn btn-ghost btn-square btn-sm min-h-11 min-w-11 rounded-xl"
            aria-label={t(closeIcon ? 'nav.close' : 'nav.back')}
          >
            <Icon size={22} />
          </a>
        ))}
      <h1 className={`min-w-0 flex-1 truncate font-extrabold tracking-tight ${floating ? 'text-base' : 'text-xl'}`}>
        {title}
      </h1>
      {right}
    </>
  )

  if (floating) {
    return (
      <header className="fixed inset-x-0 top-0 z-10 mx-auto max-w-[430px] p-4 pt-[max(1rem,env(safe-area-inset-top))]">
        <div className="flex items-center gap-2 rounded-3xl border border-base-300/60 bg-base-100/85 p-1.5 shadow-xl backdrop-blur-md">
          {content}
        </div>
      </header>
    )
  }

  return (
    <header className="sticky top-0 z-10 flex min-h-16 items-center gap-2 bg-base-200/90 px-4 pt-[max(0.75rem,env(safe-area-inset-top))] backdrop-blur-sm">
      {content}
    </header>
  )
}
