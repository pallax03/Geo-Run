import { useEffect, useState } from 'react'
import { Award, Dice5, MoreVertical, UserMinus, VolumeX } from 'lucide-react'
import ScreenHeader from '../components/ScreenHeader'
import RouteCard from '../components/ui/RouteCard'
import BadgeMedal from '../components/BadgeMedal'
import BadgesModal from '../components/BadgesModal'
import { BlockFriendModal, FriendSettingsMenu, ReportFriendModal } from '../components/FriendSettingsMenu'
import { BADGES } from '../data/mockData'
import { t } from '../i18n'
import { goBack } from '../router'
import { useAppStore } from '../store/useAppStore'
import { getFriendBadgeIds } from '../utils/badges'

export default function FriendProfileView({ friendId }) {
  const [state, actions] = useAppStore()
  const [badgesOpen, setBadgesOpen] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [blockOpen, setBlockOpen] = useState(false)
  const [reportOpen, setReportOpen] = useState(false)
  const [toast, setToast] = useState(null)

  useEffect(() => {
    if (!toast) return
    const timer = window.setTimeout(() => setToast(null), 3000)
    return () => window.clearTimeout(timer)
  }, [toast])

  const friend = state.friends.find((f) => f.id === friendId)

  if (!friend) {
    return (
      <div>
        <ScreenHeader title={t('friends.header')} backTo="/friends" />
        <p className="p-8 text-center text-sm text-base-content/60">{t('friends.notFound')}</p>
      </div>
    )
  }

  const showBadges = friend.demoPrivacy?.showBadges !== false
  const earnedIds = getFriendBadgeIds(friend)
  const earnedBadges = BADGES.filter((b) => earnedIds.includes(b.id))
  const badgeLabel = t(earnedIds.length === 1 ? 'friends.badgeVisibleOne' : 'friends.badgesVisible', { n: earnedIds.length })

  const showToast = (text, tone = 'neutral') => setToast({ text, tone })

  const handleToggleMute = () => {
    const nextMuted = !friend.muted
    actions.toggleMuteFriend(friend.id)
    showToast(t(nextMuted ? 'friends.menu.mutedToast' : 'friends.menu.unmutedToast', { name: friend.name }))
  }

  const handleShare = async () => {
    const url = window.location.href
    try {
      if (navigator.share) {
        await navigator.share({
          title: t('friends.menu.shareTitle', { name: friend.name }),
          text: t('friends.menu.shareText', { name: friend.name }),
          url,
        })
        showToast(t('friends.menu.sharedToast'))
        return
      }
    } catch (err) {
      if (err?.name === 'AbortError') return
    }

    try {
      await navigator.clipboard.writeText(url)
      showToast(t('friends.menu.copiedToast'))
    } catch {
      try {
        const input = document.createElement('textarea')
        input.value = url
        input.setAttribute('readonly', '')
        input.style.position = 'fixed'
        input.style.opacity = '0'
        document.body.appendChild(input)
        input.select()
        const ok = document.execCommand('copy')
        document.body.removeChild(input)
        if (!ok) throw new Error('copy failed')
        showToast(t('friends.menu.copiedToast'))
      } catch {
        showToast(t('friends.menu.shareError'), 'error')
      }
    }
  }

  const handleBlock = () => {
    setBlockOpen(false)
    actions.blockFriend(friend.id)
    goBack('/friends')
  }

  const handleReport = () => {
    setReportOpen(false)
    showToast(t('friends.menu.reportSent'))
  }

  const remove = () => {
    if (!window.confirm(t('friends.removeConfirm', { name: friend.name }))) return
    actions.removeFriend(friend.id)
    goBack('/friends')
  }

  return (
    <div className="pb-10">
      <ScreenHeader
        title={friend.name}
        backTo="/friends"
        right={
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            className="btn btn-ghost btn-circle size-11"
            aria-label={t('friends.actionsLabel', { name: friend.name })}
            aria-haspopup="menu"
            aria-expanded={menuOpen}
          >
            <MoreVertical size={20} />
          </button>
        }
      />

      <div className="space-y-6 px-5 pt-4">
        <div className="flex flex-col items-center gap-2 text-center">
          <span className="grid size-20 place-items-center rounded-full bg-base-300 text-2xl font-extrabold">
            {friend.initials}
          </span>
          <h2 className="text-xl font-extrabold">{friend.name}</h2>
          <div className="flex flex-wrap items-center justify-center gap-2">
            {showBadges && (
              <button
                type="button"
                onClick={() => setBadgesOpen(true)}
                className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-base-300/70 bg-base-100 px-3.5 py-1 text-xs font-semibold shadow-sm transition-transform active:scale-95"
              >
                <Award size={14} className="text-accent" aria-hidden="true" />
                <span>{badgeLabel}</span>
              </button>
            )}
            {friend.muted && (
              <span className="inline-flex min-h-9 items-center gap-1.5 rounded-full bg-base-200 px-3 py-1 text-xs font-semibold text-base-content/70">
                <VolumeX size={14} aria-hidden="true" />
                <span>{t('friends.mutedBadge')}</span>
              </span>
            )}
          </div>
        </div>

        {showBadges && earnedBadges.length > 0 && (
          <section className="space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-base font-bold">{t('profile.badges')}</h3>
              <button
                type="button"
                onClick={() => setBadgesOpen(true)}
                className="btn btn-ghost btn-xs min-h-8 rounded-full text-xs font-bold text-accent"
              >
                {t('profile.viewAllBadges')} ({earnedBadges.length}/{BADGES.length})
              </button>
            </div>
            <button
              type="button"
              onClick={() => setBadgesOpen(true)}
              aria-label={`${t('profile.badges')} (${badgeLabel})`}
              className="grid w-full grid-cols-3 gap-x-2 gap-y-4 rounded-3xl border border-base-300/70 bg-base-100 p-4 shadow-sm transition-transform active:scale-[0.99]"
            >
              {earnedBadges.map((badge) => (
                <BadgeMedal key={badge.id} badge={badge} earned size="sm" />
              ))}
            </button>
          </section>
        )}

        <section className="space-y-2.5">
          <h3 className="text-base font-bold">{t('friends.shared')}</h3>
          {!friend.sharedActivities.length || friend.demoPrivacy ? (
            <button
              className="btn btn-block min-h-11 rounded-xl bg-base-200 text-sm text-base-content/75 shadow-none"
              onClick={() => actions.generateFriendActivities(friend.id)}
            >
              <Dice5 size={16} /> {t('friends.demoGenerate')}
            </button>
          ) : null}
          {friend.sharedActivities.length === 0 ? (
            <p className="py-4 text-center text-sm text-base-content/55">{t('friends.noShared')}</p>
          ) : (
            <ul className="space-y-2">
              {friend.sharedActivities.map((act) => (
                <li key={act.id}><RouteCard activity={act} friend={friend} /></li>
              ))}
            </ul>
          )}
        </section>

        <button className="btn btn-outline btn-error btn-block min-h-12 rounded-full" onClick={remove}>
          <UserMinus size={18} /> {t('friends.remove')}
        </button>
      </div>

      {menuOpen && (
        <FriendSettingsMenu
          muted={Boolean(friend.muted)}
          onToggleMute={handleToggleMute}
          onShare={handleShare}
          onBlock={() => setBlockOpen(true)}
          onReport={() => setReportOpen(true)}
          onClose={() => setMenuOpen(false)}
        />
      )}

      {blockOpen && (
        <BlockFriendModal
          friendName={friend.name}
          onConfirm={handleBlock}
          onClose={() => setBlockOpen(false)}
        />
      )}

      {reportOpen && (
        <ReportFriendModal
          friendName={friend.name}
          onSubmit={handleReport}
          onClose={() => setReportOpen(false)}
        />
      )}

      {showBadges && badgesOpen && (
        <BadgesModal
          earnedIds={earnedIds}
          subtitle={badgeLabel}
          onClose={() => setBadgesOpen(false)}
        />
      )}

      {toast && (
        <div className="pointer-events-none fixed inset-x-0 bottom-6 z-50 mx-auto max-w-[430px] px-5">
          <div
            role="status"
            aria-live="polite"
            className={`rounded-2xl px-4 py-3 text-center text-xs font-bold shadow-lg ${toast.tone === 'error' ? 'bg-error text-error-content' : 'bg-neutral text-neutral-content'
              }`}
          >
            {toast.text}
          </div>
        </div>
      )}
    </div>
  )
}