import { useEffect } from 'react'
import { X } from 'lucide-react'
import { BADGES } from '../data/mockData'
import { t } from '../i18n'
import BadgeMedal from './BadgeMedal'

export default function BadgesModal({ earnedIds = [], subtitle, onClose }) {
    useEffect(() => {
        const onKeyDown = (event) => {
            if (event.key === 'Escape') onClose()
        }
        window.addEventListener('keydown', onKeyDown)
        return () => window.removeEventListener('keydown', onKeyDown)
    }, [onClose])

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-5">
            <div
                className="fixed inset-0 bg-neutral/45 backdrop-blur-[2px]"
                onClick={onClose}
                aria-hidden="true"
            />
            <div
                role="dialog"
                aria-modal="true"
                aria-labelledby="badges-modal-title"
                className="relative z-10 max-h-[82dvh] w-full max-w-[390px] space-y-4 overflow-y-auto rounded-3xl border border-base-300/70 bg-base-100 p-5 shadow-2xl"
            >
                <div className="flex items-center justify-between">
                    <button
                        type="button"
                        onClick={onClose}
                        className="btn btn-ghost btn-circle size-10"
                        aria-label={t('nav.close')}
                    >
                        <X size={20} />
                    </button>
                    <h2 id="badges-modal-title" className="text-lg font-extrabold">
                        {t('profile.badges')}
                    </h2>
                    <span className="size-10" aria-hidden="true" />
                </div>

                {subtitle && (
                    <div className="flex justify-center">
                        <span className="rounded-full bg-secondary px-3 py-1 text-xs font-bold text-secondary-content">
                            {subtitle}
                        </span>
                    </div>
                )}

                <div className="grid grid-cols-3 gap-x-2 gap-y-5 pt-2 pb-1">
                    {BADGES.map((badge) => (
                        <BadgeMedal
                            key={badge.id}
                            badge={badge}
                            earned={earnedIds.includes(badge.id)}
                            size="md"
                            showCheck
                            showHint
                        />
                    ))}
                </div>
            </div>
        </div>
    )
}