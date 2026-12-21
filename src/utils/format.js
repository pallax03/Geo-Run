const LOCALE = 'it-IT'

export const formatKm = (km) => km.toLocaleString(LOCALE, { minimumFractionDigits: 1, maximumFractionDigits: 1 })

export function formatDuration(totalSec) {
  const sec = Math.round(totalSec)
  const h = Math.floor(sec / 3600)
  const m = Math.floor((sec % 3600) / 60)
  const s = String(sec % 60).padStart(2, '0')
  return h ? `${h}:${String(m).padStart(2, '0')}:${s}` : `${m}:${s}`
}

export const formatPace = (secPerKm) =>
  Number.isFinite(secPerKm) && secPerKm > 0 ? formatDuration(secPerKm) : '--:--'

export const formatMinutes = (sec) => Math.round(sec / 60)

export const formatDate = (iso) =>
  new Date(iso).toLocaleDateString(LOCALE, { weekday: 'short', day: 'numeric', month: 'short' })
