import { useState } from 'react'
import { Settings } from 'lucide-react'
import PreferencesView from './PreferencesView'
import ScreenHeader from '../components/ScreenHeader'
import RouteCard from '../components/ui/RouteCard'
import BadgeMedal from '../components/BadgeMedal'
import BadgesModal from '../components/BadgesModal'
import { BADGES } from '../data/mockData'
import { t } from '../i18n'
import { useAppStore } from '../store/useAppStore'

export default function ProfileView({ historyOnly = false }) {
  const [state] = useAppStore()
  const [badgesOpen, setBadgesOpen] = useState(false)
  if (!historyOnly && !state.profile) return <PreferencesView setup />
  const earnedBadges = BADGES.filter((b) => state.earnedBadges.includes(b.id))

  return (
    <div className="pb-10">
      <ScreenHeader
        title={t(historyOnly ? 'flow.history' : 'profile.title')}
        backTo="/"
        right={
          <a href="#/settings" className="btn btn-ghost btn-circle size-11" aria-label={t('profile.settings')}>
            <Settings size={22} />
          </a>
        }
      />

      <div className="space-y-6 px-5 pt-4">
        {!historyOnly && <>
          <div className="flex flex-col items-center gap-2 text-center">
            <span className="grid size-20 place-items-center rounded-full bg-primary text-2xl font-extrabold text-primary-content">
              {state.profile.initials}
            </span>
            <h2 className="text-xl font-extrabold">{state.profile.name}</h2>
            <span className="rounded-full bg-base-100 px-3 py-1 text-xs font-semibold shadow-sm">
              {t(state.friends.length === 1 ? 'profile.friendCountOne' : 'profile.friendsCount', { n: state.friends.length })}
            </span>
          </div>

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
            {!earnedBadges.length ? (
              <button
                type="button"
                onClick={() => setBadgesOpen(true)}
                className="w-full rounded-3xl border border-base-300/70 bg-base-100 p-4 text-center text-xs text-base-content/55 shadow-sm transition-transform active:scale-[0.99]"
              >
                {t('profile.noBadges')}
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setBadgesOpen(true)}
                aria-label={`${t('profile.badges')} (${earnedBadges.length}/${BADGES.length})`}
                className="grid w-full grid-cols-3 gap-x-2 gap-y-4 rounded-3xl border border-base-300/70 bg-base-100 p-4 shadow-sm transition-transform active:scale-[0.99]"
              >
                {earnedBadges.map((badge) => (
                  <BadgeMedal key={badge.id} badge={badge} earned size="sm" />
                ))}
              </button>
            )}
          </section>

        </>}
        <section className="space-y-2.5">
          <h3 className="text-base font-bold">{t('profile.history')}</h3>
          {state.runs.length === 0 ? (
            <p className="py-4 text-center text-sm text-base-content/55">{t('profile.empty')}</p>
          ) : (
            <ul className="space-y-2">
              {state.runs.map((run) => (
                <li key={run.id}><RouteCard activity={run} /></li>
              ))}
            </ul>
          )}
        </section>
      </div>

      {!historyOnly && badgesOpen && (
        <BadgesModal
          earnedIds={state.earnedBadges}
          subtitle={t('profile.badgesCount', { n: earnedBadges.length, total: BADGES.length })}
          onClose={() => setBadgesOpen(false)}
        />
      )}
    </div>
  )
}