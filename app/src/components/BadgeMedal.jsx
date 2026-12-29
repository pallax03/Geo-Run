import { Check } from 'lucide-react'
import { t } from '../i18n'

const SIZES = {
    sm: {
        circle: 'size-12',
        icon: 20,
        ribbon: 'top-[calc(100%-8px)] h-[18px] w-9',
        tailGap: 'mb-2.5',
        check: 'size-4',
        checkIcon: 10,
    },
    md: {
        circle: 'size-14',
        icon: 24,
        ribbon: 'top-[calc(100%-10px)] h-[22px] w-11',
        tailGap: 'mb-3',
        check: 'size-5',
        checkIcon: 12,
    },
}

export default function BadgeMedal({ badge, earned = false, size = 'md', showCheck = false, showHint = false }) {
    const Icon = badge.icon
    const s = SIZES[size] ?? SIZES.md

    return (
        <div className="flex flex-col items-center text-center">
            <div className={`relative inline-flex ${s.tailGap}`}>
                <svg
                    viewBox="0 0 64 22"
                    className={`pointer-events-none absolute left-1/2 -translate-x-1/2 ${s.ribbon}`}
                    aria-hidden="true"
                >
                    <path d="M20 0 L32 0 L24 22 L19.5 17 L12 22 Z" className={earned ? 'fill-accent' : 'fill-base-300'} />
                    <path d="M32 0 L44 0 L52 22 L44.5 17 L40 22 Z" className={earned ? 'fill-accent/80' : 'fill-base-300/75'} />
                </svg>
                <span
                    className={`relative z-10 grid place-items-center rounded-full ${s.circle} ${earned
                            ? 'border-[3px] border-accent bg-primary text-primary-content shadow-sm ring-1 ring-inset ring-primary-content/15'
                            : 'border-2 border-dashed border-base-300 bg-base-200/80 text-base-content/30'
                        }`}
                >
                    <Icon size={s.icon} strokeWidth={earned ? 2.2 : 1.75} aria-hidden="true" />
                </span>
                {earned && showCheck && (
                    <span
                        className={`absolute -right-0.5 -top-0.5 z-20 grid place-items-center rounded-full bg-accent text-accent-content ring-2 ring-base-100 ${s.check}`}
                        aria-hidden="true"
                    >
                        <Check size={s.checkIcon} strokeWidth={3} />
                    </span>
                )}
            </div>
            <span className={`mt-1 text-xs leading-tight font-bold ${earned ? 'text-base-content' : 'text-base-content/45'}`}>
                {t(`badges.${badge.id}`)}
            </span>
            {showHint && (
                <span className="mt-0.5 text-[10px] leading-tight text-base-content/55">
                    {t(`badgeHints.${badge.id}`)}
                </span>
            )}
        </div>
    )
}