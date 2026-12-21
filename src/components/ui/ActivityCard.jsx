import MiniRouteMap from './MiniRouteMap'
import { formatDate, formatDuration, formatKm } from '../../utils/format'
import { t } from '../../i18n'

// Compact card for Home feed, Profile history, and Friend shared activities.
export default function ActivityCard({ title, initials, date, distanceKm, durationSec, subtitle, path, fountains }) {
  return (
    <li className="flex items-center gap-3 rounded-2xl border border-base-300/70 bg-base-100 p-3 shadow-sm">
      {initials && !path && (
        <span className="grid size-10 shrink-0 place-items-center rounded-full bg-base-200 text-sm font-bold">
          {initials}
        </span>
      )}
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-bold">{title}</p>
        <p className="text-xs text-base-content/55">{subtitle ?? formatDate(date)}</p>
        <p className="mt-0.5 text-xs font-semibold tabular-nums">
          {formatKm(distanceKm)} {t('common.km')} · <span className="font-normal text-base-content/60">{formatDuration(durationSec)}</span>
        </p>
      </div>
      {path && <MiniRouteMap path={path} fountains={fountains} className="size-14" />}
    </li>
  )
}
