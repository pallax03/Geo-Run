import { useState } from 'react'
import { CircleUser, Play } from 'lucide-react'
import ScreenHeader from '../components/ScreenHeader'
import RouteCard from '../components/ui/RouteCard'
import { ROUTES } from '../data/mockData'
import { t } from '../i18n'
import { useAppStore } from '../store/useAppStore'
import { getRoute } from '../utils/routes'

const FILTERS = ['all', 'saved', 'lit']

export default function NewRunView() {
  const [state, actions] = useAppStore()
  const [filter, setFilter] = useState('all')
  const recommended = getRoute(state.routeId)

  const routes = ROUTES.map((r) => getRoute(r.id)).filter((r) => {
    if (filter === 'saved') return state.savedRouteIds.includes(r.id)
    if (filter === 'lit') return r.lightingPct >= 85
    return true
  })

  return (
    <div className="pb-28">
      <ScreenHeader
        title={t('newRun.header')}
        right={
          <a href="#/profile" className="btn btn-ghost btn-circle size-11" aria-label={t('profile.title')}>
            <CircleUser size={26} />
          </a>
        }
      />

      <div className="space-y-5 px-5 pt-2">
        <section className="space-y-2">
          <h2 className="text-xs font-bold tracking-wider uppercase text-base-content/55">{t('newRun.recommended')}</h2>
          <RouteCard
            route={recommended}
            href={`#/route/${recommended.id}`}
            saved={state.savedRouteIds.includes(recommended.id)}
            onToggleSave={() => actions.toggleSavedRoute(recommended.id)}
          />
        </section>

        <a href="#/run/free" className="btn btn-primary btn-block min-h-12 rounded-2xl shadow-md">
          <Play size={16} fill="currentColor" /> {t('newRun.freeRun')}
        </a>

        <section className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold">{t('newRun.saved')}</h2>
          </div>

          <div className="flex gap-2 overflow-x-auto pb-1">
            {FILTERS.map((id) => (
              <button
                key={id}
                type="button"
                onClick={() => setFilter(id)}
                className={`btn btn-sm min-h-9 rounded-full ${filter === id ? 'btn-primary' : 'btn-ghost bg-base-100'}`}
              >
                {t(`newRun.filters.${id}`)}
              </button>
            ))}
          </div>

          {routes.length === 0 ? (
            <p className="py-6 text-center text-sm text-base-content/55">{t('newRun.empty')}</p>
          ) : (
            <div className="space-y-2.5">
              {routes.map((route) => (
                <RouteCard
                  key={route.id}
                  route={route}
                  href={`#/route/${route.id}`}
                  saved={state.savedRouteIds.includes(route.id)}
                  onToggleSave={() => actions.toggleSavedRoute(route.id)}
                />
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  )
}
