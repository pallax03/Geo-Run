import { Sun, Droplets, Car, Wind } from 'lucide-react'
import { t } from '../../i18n'

// Compact 4-tile environmental summary emphasizing lighting, fountains, and traffic.
export default function EnvStatRow({ lightingPct, fountains, air, trafficPct }) {
  return (
    <dl className="grid grid-cols-4 gap-1.5 text-center">
      <MetricPill icon={Sun} label={t('routes.lighting')} value={`${lightingPct}%`} prominent />
      <MetricPill icon={Droplets} label={t('routes.fountains')} value={fountains} prominent />
      <MetricPill icon={Car} label={t('routes.traffic')} value={`${trafficPct}%`} prominent />
      <MetricPill icon={Wind} label={t('routes.air')} value={t(`routes.airLevels.${air}`)} />
    </dl>
  )
}

export function MetricPill({ icon: Icon, label, value, prominent = false }) {
  return (
    <div className={`rounded-xl px-1 py-2 ${prominent ? 'bg-base-200 font-bold' : 'bg-base-200/55'}`}>
      {Icon && <Icon size={13} className={`mx-auto mb-0.5 ${prominent ? 'text-base-content' : 'text-base-content/55'}`} />}
      <dd className={`${prominent ? 'text-sm font-extrabold' : 'text-xs font-bold text-base-content/80'}`}>{value}</dd>
      <dt className="truncate text-[10px] font-normal text-base-content/55">{label}</dt>
    </div>
  )
}
