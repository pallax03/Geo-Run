import { useEffect } from 'react'
import { ChevronLeft, Droplets, Car, Sun, Leaf } from 'lucide-react'
import BottomSheet from './ui/BottomSheet'
import { t } from '../i18n'
import { DEFAULT_ROUTE_FILTERS, MAX_FILTER_DISTANCE_KM, countActiveFilters } from '../utils/routes'

const SCOPES = ['all', 'mine', 'friends']
const HEALTH_OPTIONS = [
    ['fountains', Droplets],
    ['noTraffic', Car],
    ['lit', Sun],
    ['nature', Leaf],
]

export default function RouteFilterSheet({ filters, resultCount, onChange, onClose }) {
    const activeCount = countActiveFilters(filters)

    useEffect(() => {
        const onKeyDown = (event) => {
            if (event.key === 'Escape') onClose()
        }
        window.addEventListener('keydown', onKeyDown)
        return () => window.removeEventListener('keydown', onKeyDown)
    }, [onClose])

    const updateMin = (value) => {
        const minKm = Number(value)
        onChange({ ...filters, minKm, maxKm: Math.max(filters.maxKm, minKm) })
    }

    const updateMax = (value) => {
        const maxKm = Number(value)
        onChange({ ...filters, minKm: Math.min(filters.minKm, maxKm), maxKm })
    }

    const pillClass = (active) =>
        `btn btn-sm min-h-11 rounded-full ${active ? 'btn-primary' : 'btn-ghost border border-base-300 bg-base-100'}`

    return (
        <>
            <div
                className="fixed inset-0 z-40 bg-neutral/40 backdrop-blur-[1px]"
                onClick={onClose}
                aria-hidden="true"
            />
            <BottomSheet className="z-50">
                <div role="dialog" aria-modal="true" aria-labelledby="route-filter-title" className="space-y-5 pb-1">
                    <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-1">
                            <button
                                type="button"
                                onClick={onClose}
                                className="btn btn-ghost btn-circle size-11"
                                aria-label={t('nav.back')}
                            >
                                <ChevronLeft size={22} />
                            </button>
                            <h2 id="route-filter-title" className="text-lg font-extrabold">
                                {t('newRun.filterSheet.title')}
                            </h2>
                        </div>

                        {activeCount > 0 && (
                            <button
                                type="button"
                                onClick={() => onChange({ ...DEFAULT_ROUTE_FILTERS })}
                                className="btn btn-ghost btn-sm min-h-11 rounded-full text-xs font-bold text-base-content/70"
                            >
                                {t('newRun.filterSheet.reset')}
                            </button>
                        )}
                    </div>

                    <section className="space-y-2">
                        <h3 className="text-xs font-bold tracking-wider uppercase text-base-content/60">
                            {t('newRun.filterSheet.scope')}
                        </h3>
                        <div className="flex flex-wrap gap-2">
                            {SCOPES.map((id) => (
                                <button
                                    key={id}
                                    type="button"
                                    aria-pressed={filters.scope === id}
                                    onClick={() => onChange({ ...filters, scope: id })}
                                    className={pillClass(filters.scope === id)}
                                >
                                    {t(`newRun.filterSheet.scopes.${id}`)}
                                </button>
                            ))}
                        </div>
                    </section>

                    <section className="space-y-2">
                        <h3 className="text-xs font-bold tracking-wider uppercase text-base-content/60">
                            {t('newRun.filterSheet.health')}
                        </h3>
                        <div className="flex flex-wrap gap-2">
                            {HEALTH_OPTIONS.map(([key, Icon]) => (
                                <button
                                    key={key}
                                    type="button"
                                    aria-pressed={filters[key]}
                                    onClick={() => onChange({ ...filters, [key]: !filters[key] })}
                                    className={pillClass(filters[key])}
                                >
                                    <Icon size={15} aria-hidden="true" />
                                    {t(`newRun.filterSheet.healthOptions.${key}`)}
                                </button>
                            ))}
                        </div>
                    </section>

                    <section className="grid grid-cols-2 gap-4">
                        <label className="space-y-2">
                            <span className="flex items-center justify-between text-xs font-bold">
                                <span className="text-base-content/70">{t('newRun.filterSheet.minDistance')}</span>
                                <span className="tabular-nums">{filters.minKm} {t('common.km')}</span>
                            </span>
                            <input
                                type="range"
                                min={0}
                                max={MAX_FILTER_DISTANCE_KM}
                                step={1}
                                value={filters.minKm}
                                onChange={(e) => updateMin(e.target.value)}
                                className="range range-primary range-sm w-full"
                            />
                            <span className="flex justify-between text-[10px] font-medium text-base-content/55 tabular-nums">
                                <span>0</span>
                                <span>{MAX_FILTER_DISTANCE_KM}</span>
                            </span>
                        </label>

                        <label className="space-y-2">
                            <span className="flex items-center justify-between text-xs font-bold">
                                <span className="text-base-content/70">{t('newRun.filterSheet.maxDistance')}</span>
                                <span className="tabular-nums">{filters.maxKm} {t('common.km')}</span>
                            </span>
                            <input
                                type="range"
                                min={0}
                                max={MAX_FILTER_DISTANCE_KM}
                                step={1}
                                value={filters.maxKm}
                                onChange={(e) => updateMax(e.target.value)}
                                className="range range-primary range-sm w-full"
                            />
                            <span className="flex justify-between text-[10px] font-medium text-base-content/55 tabular-nums">
                                <span>0</span>
                                <span>{MAX_FILTER_DISTANCE_KM}</span>
                            </span>
                        </label>
                    </section>

                    <button type="button" onClick={onClose} className="btn btn-primary min-h-12 w-full rounded-full font-bold">
                        {t(resultCount === 1 ? 'newRun.filterSheet.showOne' : 'newRun.filterSheet.showMany', { n: resultCount })}
                    </button>
                </div>
            </BottomSheet>
        </>
    )
}