import { ArrowRight } from 'lucide-react'
import logoMaskUrl from '../assets/georun-logo.png'
import { t } from '../i18n'

export default function LaunchView() {
  return (
    <div className="relative flex min-h-full flex-col overflow-hidden bg-base-200 px-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-[max(2rem,env(safe-area-inset-top))] text-base-content">
      <div aria-hidden="true" className="pointer-events-none absolute -right-24 top-28 size-64 rounded-full bg-primary/20 blur-3xl" />

      <header className="relative z-10 pt-8 text-center">
        <h1 className="text-4xl font-black tracking-tight text-base-content">{t('app.name')}</h1>
        <p className="mt-2 text-base font-medium text-base-content/65">{t('app.tagline')}</p>
      </header>

      <div className="relative flex flex-1 items-center justify-center py-8">
        <div aria-hidden="true" className="absolute size-64 max-h-[60vw] max-w-[60vw] rounded-full border border-accent/15" />
        <div className="relative flex size-52 max-h-[48vw] max-w-[48vw] items-center justify-center rounded-full bg-primary shadow-[0_24px_60px_-24px_rgba(47,128,83,0.5)]">
          <div
            aria-label={t('app.name')}
            role="img"
            className="size-28 max-h-[28vw] max-w-[28vw] bg-primary-content"
            style={{
              maskImage: `url("${logoMaskUrl}")`,
              WebkitMaskImage: `url("${logoMaskUrl}")`,
              maskSize: 'contain',
              WebkitMaskSize: 'contain',
              maskPosition: 'center',
              WebkitMaskPosition: 'center',
              maskRepeat: 'no-repeat',
              WebkitMaskRepeat: 'no-repeat',
            }}
          />
        </div>
      </div>

      <a
        href="#/"
        className="btn btn-primary relative z-10 min-h-14 w-full rounded-2xl text-base font-bold shadow-lg transition-transform active:scale-[0.98]"
      >
        {t('launch.start')}
        <ArrowRight size={20} aria-hidden="true" />
      </a>
    </div>
  )
}
