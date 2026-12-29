import { useEffect, useState } from 'react'
import { Ban, MessageSquareWarning, Share2, Volume2, VolumeX, X } from 'lucide-react'
import { t } from '../i18n'

const REPORT_REASONS = ['inappropriate', 'spam', 'harassment', 'other']

function useEscape(onClose) {
    useEffect(() => {
        const onKeyDown = (event) => {
            if (event.key === 'Escape') onClose()
        }
        window.addEventListener('keydown', onKeyDown)
        return () => window.removeEventListener('keydown', onKeyDown)
    }, [onClose])
}

export function FriendSettingsMenu({ muted, onToggleMute, onShare, onBlock, onReport, onClose }) {
    useEscape(onClose)

    const itemClass =
        'flex min-h-11 w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-left text-sm font-semibold transition-colors hover:bg-base-200 active:bg-base-200'

    return (
        <>
            <div className="fixed inset-0 z-40 bg-neutral/15" onClick={onClose} aria-hidden="true" />
            <div className="pointer-events-none fixed inset-x-0 top-0 z-50 mx-auto flex max-w-[430px] justify-end px-4 pt-[calc(max(0.75rem,env(safe-area-inset-top))+3.5rem)]">
                <div
                    role="menu"
                    className="pointer-events-auto w-60 overflow-hidden rounded-2xl border border-base-300/80 bg-base-100 p-1.5 shadow-xl"
                >
                    <button
                        type="button"
                        role="menuitem"
                        onClick={() => {
                            onClose()
                            onToggleMute()
                        }}
                        className={itemClass}
                    >
                        {muted ? <Volume2 size={18} aria-hidden="true" /> : <VolumeX size={18} aria-hidden="true" />}
                        <span>{t(muted ? 'friends.menu.unmute' : 'friends.menu.mute')}</span>
                    </button>

                    <button
                        type="button"
                        role="menuitem"
                        onClick={() => {
                            onClose()
                            onShare()
                        }}
                        className={itemClass}
                    >
                        <Share2 size={18} aria-hidden="true" />
                        <span>{t('friends.menu.share')}</span>
                    </button>

                    <div className="my-1 border-t border-base-200" aria-hidden="true" />

                    <button
                        type="button"
                        role="menuitem"
                        onClick={() => {
                            onClose()
                            onBlock()
                        }}
                        className={`${itemClass} text-error`}
                    >
                        <Ban size={18} aria-hidden="true" />
                        <span>{t('friends.menu.block')}</span>
                    </button>

                    <button
                        type="button"
                        role="menuitem"
                        onClick={() => {
                            onClose()
                            onReport()
                        }}
                        className={`${itemClass} text-warning`}
                    >
                        <MessageSquareWarning size={18} aria-hidden="true" />
                        <span>{t('friends.menu.report')}</span>
                    </button>
                </div>
            </div>
        </>
    )
}

export function BlockFriendModal({ friendName, onConfirm, onClose }) {
    useEscape(onClose)

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-5">
            <div className="fixed inset-0 bg-neutral/45 backdrop-blur-[2px]" onClick={onClose} aria-hidden="true" />
            <div
                role="dialog"
                aria-modal="true"
                aria-labelledby="block-friend-title"
                className="relative z-10 w-full max-w-[360px] space-y-4 rounded-3xl border border-base-300/70 bg-base-100 p-5 shadow-2xl"
            >
                <div className="flex items-start gap-3">
                    <span className="grid size-10 shrink-0 place-items-center rounded-full bg-error/15 text-error">
                        <Ban size={20} aria-hidden="true" />
                    </span>
                    <div className="min-w-0 space-y-1">
                        <h2 id="block-friend-title" className="text-lg font-extrabold">
                            {t('friends.menu.blockTitle', { name: friendName })}
                        </h2>
                        <p className="text-sm text-base-content/70">{t('friends.menu.blockHint')}</p>
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-2.5 pt-1">
                    <button type="button" onClick={onClose} className="btn btn-ghost min-h-11 rounded-full bg-base-200 font-bold">
                        {t('friends.menu.cancel')}
                    </button>
                    <button type="button" onClick={onConfirm} className="btn btn-error min-h-11 rounded-full font-bold">
                        {t('friends.menu.blockAction')}
                    </button>
                </div>
            </div>
        </div>
    )
}

export function ReportFriendModal({ friendName, onSubmit, onClose }) {
    const [reason, setReason] = useState('')
    const [note, setNote] = useState('')
    useEscape(onClose)

    const handleSubmit = (event) => {
        event.preventDefault()
        if (!reason) return
        onSubmit({ reason, note: note.trim() })
    }

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-5">
            <div className="fixed inset-0 bg-neutral/45 backdrop-blur-[2px]" onClick={onClose} aria-hidden="true" />
            <form
                role="dialog"
                aria-modal="true"
                aria-labelledby="report-friend-title"
                onSubmit={handleSubmit}
                className="relative z-10 w-full max-w-[380px] space-y-4 rounded-3xl border border-base-300/70 bg-base-100 p-5 shadow-2xl"
            >
                <div className="flex items-center justify-between gap-2">
                    <h2 id="report-friend-title" className="text-lg font-extrabold">
                        {t('friends.menu.reportTitle', { name: friendName })}
                    </h2>
                    <button type="button" onClick={onClose} className="btn btn-ghost btn-circle size-10" aria-label={t('nav.close')}>
                        <X size={20} />
                    </button>
                </div>

                <p className="text-xs font-semibold text-base-content/65">{t('friends.menu.reportHint')}</p>

                <fieldset className="space-y-2">
                    {REPORT_REASONS.map((id) => (
                        <label
                            key={id}
                            className={`flex min-h-11 cursor-pointer items-center gap-3 rounded-2xl border px-3.5 py-2 text-sm font-semibold transition-colors ${reason === id ? 'border-accent bg-secondary text-secondary-content' : 'border-base-300 bg-base-100'
                                }`}
                        >
                            <input
                                type="radio"
                                name="report-reason"
                                value={id}
                                checked={reason === id}
                                onChange={() => setReason(id)}
                                className="radio radio-sm radio-accent"
                            />
                            <span>{t(`friends.menu.reportReasons.${id}`)}</span>
                        </label>
                    ))}
                </fieldset>

                <textarea
                    rows={2}
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder={t('friends.menu.reportNotePlaceholder')}
                    className="textarea textarea-bordered w-full rounded-2xl bg-base-100 text-sm"
                />

                <div className="grid grid-cols-2 gap-2.5 pt-1">
                    <button type="button" onClick={onClose} className="btn btn-ghost min-h-11 rounded-full bg-base-200 font-bold">
                        {t('friends.menu.cancel')}
                    </button>
                    <button type="submit" disabled={!reason} className="btn btn-primary min-h-11 rounded-full font-bold">
                        {t('friends.menu.reportSubmit')}
                    </button>
                </div>
            </form>
        </div>
    )
}