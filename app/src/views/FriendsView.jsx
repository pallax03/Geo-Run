import { useState } from 'react'
import { Award, ChevronRight, Search, UserPlus } from 'lucide-react'
import ScreenHeader from '../components/ScreenHeader'
import { t } from '../i18n'
import { useAppStore } from '../store/useAppStore'
import { getFriendBadgeIds } from '../utils/badges'
import { DEMO_PROFILES } from '../data/mockData'

export default function FriendsView() {
  const [state, actions] = useAppStore()
  const [query, setQuery] = useState('')

  if (!state.profile) return (
    <div><ScreenHeader showLogo title={t('friends.header')} />
      <div className="space-y-4 p-5 text-center">
        <p>{t('flow.friends')}</p>
        <a className="btn btn-primary min-h-12" href="#/profile">{t('flow.setup')}</a>
      </div>
    </div>
  )

  const name = query.trim().replace(/\s+/g, ' ')
  const search = name.toLowerCase()
  const filtered = state.friends.filter(friend => friend.name.toLowerCase().includes(search))
  const friendsById = new Set(state.friends.map(friend => friend.id))
  const friendsByName = new Set(state.friends.map(friend => friend.name.toLowerCase()))
  const blockedIds = new Set((state.blockedFriends ?? []).map(friend => friend.id))
  const suggestions = DEMO_PROFILES.filter(profile =>
    !friendsById.has(profile.id) &&
    !friendsByName.has(profile.name.toLowerCase()) &&
    !blockedIds.has(profile.id) &&
    profile.name.toLowerCase().includes(search))
  const canAdd = name.length > 0 &&
    !filtered.some(friend => friend.name.toLowerCase() === search) &&
    !DEMO_PROFILES.some(profile => profile.name.toLowerCase().includes(search))

  function addFriend(profile = name) {
    actions.addFriend(profile)
    setQuery('')
  }

  return (
    <div>
      <ScreenHeader showLogo title={t('friends.header')} />

      <div className="space-y-4 px-5 pt-2">
        <label className="input input-bordered flex min-h-12 w-full items-center gap-2 rounded-2xl bg-base-100">
          <Search size={18} className="text-base-content/45" />
          <input
            type="search"
            className="min-w-0 grow text-base"
            aria-label={t('friends.search')}
            placeholder={t('friends.search')}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </label>

        {canAdd && (
          <button type="button" onClick={addFriend}
            className="btn btn-primary min-h-12 w-full rounded-full">
            <UserPlus size={18} className="shrink-0" />
            <span className="truncate">{t('friends.add', { name })}</span>
          </button>
        )}

        <p className="text-xs font-semibold text-base-content/55">
          {t('friends.count', { n: filtered.length })}
        </p>

        {!canAdd && filtered.length === 0 && suggestions.length === 0 && (
          <p className="py-8 text-center text-sm text-base-content/55">{t('friends.empty')}</p>
        )}
        {filtered.length > 0 && (
          <ul className="space-y-2.5">
            {filtered.map((friend) => {
              const badgeCount = friend.demoPrivacy?.showBadges !== false ? getFriendBadgeIds(friend).length : 0
              return (
                <li key={friend.id}>
                  <a
                    href={`#/friend/${friend.id}`}
                    className="flex items-center gap-3 rounded-3xl border border-base-300/70 bg-base-100 p-3.5 shadow-sm transition-transform duration-150 active:scale-[0.99]"
                  >
                    <span className="grid size-11 shrink-0 place-items-center rounded-full bg-base-200 text-sm font-bold">
                      {friend.initials}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-bold">{friend.name}</p>
                      {(friend.isNew || badgeCount > 0) && (
                        <div className="mt-0.5 flex flex-wrap items-center gap-2 text-xs font-medium text-base-content/60">
                          {friend.isNew && <span>{t('friends.newActivity')}</span>}
                          {badgeCount > 0 && (
                            <span className="inline-flex items-center gap-1 rounded-full bg-secondary px-2 py-0.5 text-[11px] font-bold text-secondary-content">
                              <Award size={12} className="text-accent" aria-hidden="true" />
                              {t('friends.badgesCountShort', { n: badgeCount })}
                            </span>
                          )}
                        </div>
                      )}
                    </div>
                    <ChevronRight size={18} className="text-base-content/40" />
                  </a>
                </li>
              )
            })}
          </ul>
        )}

        {suggestions.length > 0 && (
          <section className="space-y-3">
            <h2 className="text-base font-bold">{t('friends.suggestedProfiles')}</h2>
            <ul className="space-y-2.5">
              {suggestions.map((profile) => (
                <li key={profile.id} className="flex items-center gap-3 rounded-3xl border border-base-300/70 bg-base-100 p-3.5 shadow-sm">
                  <span className="grid size-11 shrink-0 place-items-center rounded-full bg-base-200 text-sm font-bold">
                    {profile.initials}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-bold">{profile.name}</p>
                    <p className="text-xs text-base-content/55">{t('friends.demoProfile')}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => addFriend(profile)}
                    className="btn btn-primary min-h-11 rounded-full px-3"
                    aria-label={t('friends.add', { name: profile.name })}
                  >
                    <UserPlus size={16} aria-hidden="true" />
                    <span>{t('friends.addShort')}</span>
                  </button>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>
    </div>
  )
}