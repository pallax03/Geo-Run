import { useState } from 'react'
import { ChevronRight, Search, UserPlus } from 'lucide-react'
import ScreenHeader from '../components/ScreenHeader'
import { t } from '../i18n'
import { useAppStore } from '../store/useAppStore'

export default function FriendsView() {
  const [state, actions] = useAppStore()
  const [query, setQuery] = useState('')
  const [adding, setAdding] = useState(false)
  const [newName, setNewName] = useState('')

  const filtered = state.friends.filter((f) =>
    f.name.toLowerCase().includes(query.trim().toLowerCase()),
  )

  const submitAdd = (e) => {
    e.preventDefault()
    actions.addFriend(newName)
    setNewName('')
    setAdding(false)
  }

  return (
    <div className="pb-28">
      <ScreenHeader
        title={t('friends.header')}
        right={
          <button
            className="btn btn-ghost btn-circle size-11"
            onClick={() => setAdding((v) => !v)}
            aria-label={t('friends.add')}
          >
            <UserPlus size={22} />
          </button>
        }
      />

      <div className="space-y-4 px-5 pt-2">
        {adding && (
          <form onSubmit={submitAdd} className="flex gap-2 rounded-2xl border border-base-300 bg-base-100 p-2.5">
            <input
              type="text"
              className="input input-sm input-bordered flex-1 rounded-xl"
              placeholder={t('friends.addPlaceholder')}
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              autoFocus
            />
            <button type="submit" className="btn btn-primary btn-sm rounded-xl">{t('friends.addConfirm')}</button>
          </form>
        )}

        <label className="input input-bordered flex min-h-12 w-full items-center gap-2 rounded-2xl bg-base-100">
          <Search size={18} className="text-base-content/45" />
          <input
            type="search"
            className="grow text-sm"
            placeholder={t('friends.search')}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </label>

        <p className="text-xs font-semibold text-base-content/55">
          {t('friends.count', { n: filtered.length })}
        </p>

        {filtered.length === 0 ? (
          <p className="py-8 text-center text-sm text-base-content/55">{t('friends.empty')}</p>
        ) : (
          <ul className="space-y-2.5">
            {filtered.map((friend) => (
              <li key={friend.id}>
                <a
                  href={`#/friend/${friend.id}`}
                  className="flex items-center gap-3 rounded-2xl border border-base-300/70 bg-base-100 p-3.5 shadow-sm transition-transform duration-150 active:scale-[0.99]"
                >
                  <span className="grid size-11 shrink-0 place-items-center rounded-full bg-base-200 text-sm font-bold">
                    {friend.initials}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-bold">{friend.name}</p>
                    {friend.isNew && (
                      <p className="text-xs font-medium text-base-content/60">{t('friends.newActivity')}</p>
                    )}
                  </div>
                  <ChevronRight size={18} className="text-base-content/40" />
                </a>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}
