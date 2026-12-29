import { useState } from 'react'
import { CircleUser, Filter, X } from 'lucide-react'
import ScreenHeader from '../components/ScreenHeader'
import RouteCard from '../components/ui/RouteCard'
import RunActions from '../components/RunActions'
import RouteFilterSheet from '../components/RouteFilterSheet'
import { t } from '../i18n'
import { useAppStore } from '../store/useAppStore'
import {
  DEFAULT_ROUTE_FILTERS,
  MAX_FILTER_DISTANCE_KM,
  countActiveFilters,
  filterRoutes,
  getRoute,
} from '../utils/routes'

export default function NewRunView() {
  const [state] = useAppStore()
  const [filters, setFilters] = useState(DEFAULT_ROUTE_FILTERS)
  const [filtersOpen, setFiltersOpen] = useState(false)

  const recommended = getRoute(state.routeId, state.tracks)
  const savedRoutes = state.savedRouteIds.map((id) => getRoute(id, state.tracks)).filter(Boolean)
  const routes = filterRoutes(savedRoutes, filters)
  const activeCount = countActiveFilters(filters)

  const activeChips = [
    filters.scope !== 'all' && {
      key: 'scope',
      label: t(`newRun.filterSheet.scopes.${filters.scope}`),
      onRemove: () => setFilters((f) => ({ ...f, scope: 'all' })),
    },
    ...['fountains', 'noTraffic', 'lit', 'nature'].filter((key) => filters[key]).map((key) => ({
      key,
      label: t(`newRun.filterSheet.healthOptions.${key}`),
      onRemove: () => setFilters((f) => ({ ...f, [key]: false })),
    })),
    (filters.minKm > 0 || filters.maxKm < MAX_FILTER_DISTANCE_KM) && {
      key: 'distance',
      label: `${filters.minKm}–${filters.maxKm} ${t('common.km')}`,
      onRemove: () => setFilters((f) => ({ ...f, minKm: 0, maxKm: MAX_FILTER_DISTANCE_KM })),
    },
  ].filter(Boolean)

  return (
    <div>
      <ScreenHeader
        showLogo
        title={t('newRun.header')}
        right={
          <a href="#/profile" className="btn btn-ghost btn-circle size-11" aria-label={t('profile.title')}>
            <CircleUser size={26} />
          </a>
        }
      />

      <div className="space-y-5 px-5 pt-2">
        {recommended && (
          <section className="space-y-2">
            <h2 className="text-xs font-bold tracking-wider uppercase text-base-content/55">{t('newRun.recommended')}</h2>
            <RouteCard route={recommended} today />
          </section>
        )}

        <RunActions />

        <section className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold">{t('newRun.saved')}</h2>
            <button
              type="button"
              onClick={() => setFiltersOpen(true)}
              aria-label={t('newRun.filterSheet.open')}
              aria-expanded={filtersOpen}
              className={`btn btn-sm min-h-11 rounded-full gap-1.5 ${activeCount > 0 ? 'btn-primary' : 'btn-ghost bg-base-100 border border-base-300/70'}`}
            >
              <Filter size={17} aria-hidden="true" />
              {activeCount > 0 && (
                <span className="text-xs font-extrabold tabular-nums">{activeCount}</span>
              )}
            </button>
          </div>

          {activeChips.length > 0 && (
            <div className="flex flex-wrap gap-1.5">
              {activeChips.map((chip) => (
                <button
                  key={chip.key}
                  type="button"
                  onClick={chip.onRemove}
                  className="btn btn-xs min-h-8 rounded-full bg-secondary text-secondary-content border-0 gap-1"
                  aria-label={t('newRun.filterSheet.removeChip', { label: chip.label })}
                >
                  {chip.label}
                  <X size={12} aria-hidden="true" />
                </button>
              ))}
            </div>
          )}

          {routes.length === 0 ? (
            <div className="space-y-2 py-6 text-center">
              <p className="text-sm text-base-content/55">
                {t(savedRoutes.length ? 'newRun.empty' : 'flow.saved')}
              </p>
              {savedRoutes.length > 0 && activeCount > 0 && (
                <button
                  type="button"
                  onClick={() => setFilters({ ...DEFAULT_ROUTE_FILTERS })}
                  className="btn btn-ghost btn-sm min-h-11 rounded-full text-xs font-bold"
                >
                  {t('newRun.filterSheet.reset')}
                </button>
              )}
            </div>
          ) : (
            <div className="space-y-2.5">
              {routes.map((route) => (
                <RouteCard key={route.id} route={route} />
              ))}
            </div>
          )}
        </section>
      </div>

      {filtersOpen && (
        <RouteFilterSheet
          filters={filters}
          resultCount={routes.length}
          onChange={setFilters}
          onClose={() => setFiltersOpen(false)}
        />
      )}
    </div>
  )
}