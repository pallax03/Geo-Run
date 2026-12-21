import { useState } from 'react'
import { Clock, Pencil, Play, RefreshCw, Star } from 'lucide-react'
import ScreenHeader from '../components/ScreenHeader'
import RouteMap from '../components/RouteMap'
import BottomSheet from '../components/ui/BottomSheet'
import EnvStatRow from '../components/ui/EnvStatRow'
import { USER_PACE_SEC_PER_KM } from '../data/mockData'
import { t } from '../i18n'
import { navigate } from '../router'
import { useAppStore } from '../store/useAppStore'
import { formatKm, formatMinutes } from '../utils/format'
import { getRoute } from '../utils/routes'

const TIME_PRESETS = [30, 40]

export default function RouteDetailView({ routeId }) {
  const [state, actions] = useAppStore()
  const [editing, setEditing] = useState(false)
  const [approx, setApprox] = useState(false)
  const route = getRoute(routeId) ?? getRoute(state.routeId)
  const saved = state.savedRouteIds.includes(route.id)
  const { prefs } = state

  const pickTime = (min) => {
    actions.updatePrefs({ availableMin: min, distanceKm: Math.round(((min * 60) / USER_PACE_SEC_PER_KM) * 2) / 2 })
    const res = actions.regenerateRoute()
    setApprox(!res.exact)
    if (res.routeId !== route.id) navigate(`/route/${res.routeId}`, { replace: true })
  }

  const regenerate = () => {
    const res = actions.regenerateRoute()
    setApprox(!res.exact)
    if (res.routeId !== route.id) navigate(`/route/${res.routeId}`, { replace: true })
  }

  const start = () => {
    actions.startRun(route.id)
    navigate(`/run/${route.id}`)
  }

  return (
    <div className="relative min-h-dvh">
      <RouteMap
        path={route.path}
        fountains={route.fountains}
        dark={state.theme === 'georun-dark'}
        paddingBottom={editing ? 470 : 310}
      />

      <ScreenHeader
        title={t('routes.header')}
        backTo="/"
        floating
        right={
          <button
            className="btn btn-ghost btn-circle btn-sm min-h-11 min-w-11"
            onClick={() => actions.toggleSavedRoute(route.id)}
            aria-label={t('routes.favorite')}
          >
            <Star size={20} fill={saved ? 'currentColor' : 'none'} />
          </button>
        }
      />

      <BottomSheet>
        <div className="flex items-start justify-between gap-2">
          <div>
            <h2 className="text-xl font-extrabold">{route.name}</h2>
            <p className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-base-content/70">
              <Clock size={13} />
              {t('routes.estimated', {
                n: formatMinutes(route.estimatedSec),
                km: formatKm(route.distanceKm),
                elev: route.elevationM,
              })}
            </p>
          </div>
          <button
            className={`btn btn-circle btn-sm min-h-11 min-w-11 ${editing ? 'btn-primary' : 'btn-ghost bg-base-200'}`}
            onClick={() => setEditing((e) => !e)}
            aria-label={t('routes.edit')}
            aria-expanded={editing}
          >
            <Pencil size={16} />
          </button>
        </div>

        <div className="join grid w-full grid-cols-2 rounded-2xl bg-base-200/90 p-1">
          {TIME_PRESETS.map((min) => (
            <button
              key={min}
              type="button"
              onClick={() => pickTime(min)}
              className={`join-item btn btn-sm min-h-10 rounded-xl border-0 text-xs font-bold transition-all duration-200 ${prefs.availableMin === min ? 'btn-primary shadow' : 'btn-ghost'}`}
            >
              {t('routes.timeOption', { n: min })}
            </button>
          ))}
        </div>

        <EnvStatRow
          lightingPct={route.lightingPct}
          fountains={route.fountains.length}
          air={route.air}
          trafficPct={route.trafficPct}
        />

        {editing && (
          <div className="space-y-3 border-t border-base-300/70 pt-3">
            <Slider
              label={t('routes.distance')}
              value={prefs.distanceKm}
              display={`${formatKm(prefs.distanceKm)} ${t('common.km')}`}
              min={2}
              max={10}
              step={0.5}
              onChange={(distanceKm) => actions.updatePrefs({ distanceKm })}
            />
            <Slider
              label={t('routes.lighting')}
              value={prefs.minLightingPct}
              display={`${prefs.minLightingPct}%`}
              min={0}
              max={100}
              step={5}
              onChange={(minLightingPct) => actions.updatePrefs({ minLightingPct })}
            />
            <Slider
              label={t('routes.fountains')}
              value={prefs.minFountains}
              min={0}
              max={4}
              onChange={(minFountains) => actions.updatePrefs({ minFountains })}
            />
            <label className="flex min-h-10 cursor-pointer items-center justify-between text-sm font-medium">
              <span>{t('routes.sidewalk')}</span>
              <input
                type="checkbox"
                className="toggle toggle-sm toggle-primary"
                checked={prefs.sidewalkOnly}
                onChange={(e) => actions.updatePrefs({ sidewalkOnly: e.target.checked })}
              />
            </label>
            <button className="btn btn-outline btn-sm min-h-10 w-full rounded-xl" onClick={regenerate}>
              <RefreshCw size={15} /> {t('routes.regenerate')}
            </button>
            {approx && <p className="text-center text-xs text-warning">{t('routes.approx')}</p>}
          </div>
        )}

        <button className="btn btn-primary btn-block min-h-12 rounded-2xl" onClick={start}>
          <Play size={16} fill="currentColor" /> {t('routes.start')}
        </button>
      </BottomSheet>
    </div>
  )
}

function Slider({ label, value, display, min, max, step = 1, onChange }) {
  return (
    <label className="block space-y-1">
      <div className="flex justify-between text-xs font-semibold">
        <span>{label}</span>
        <span className="tabular-nums">{display ?? value}</span>
      </div>
      <input
        type="range"
        className="range range-xs range-primary w-full"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
      />
    </label>
  )
}
