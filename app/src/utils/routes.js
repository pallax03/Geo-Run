import { ROUTES, USER_PACE_SEC_PER_KM } from '../data/mockData'
import { pathLengthKm } from './geo'

export function getRoute(id) {
  const route = ROUTES.find((r) => r.id === id)
  if (!route) return null
  const distanceKm = pathLengthKm(route.path)
  return { ...route, distanceKm, estimatedSec: distanceKm * USER_PACE_SEC_PER_KM }
}

// Simulated route generation: picks the pre-stored route that best matches
// the requested parameters. `exact` is false when no route satisfies them all.
export function pickRoute({ distanceKm, minLightingPct = 0, minFountains = 0, sidewalkOnly = false }) {
  const scored = ROUTES.map((r) => getRoute(r.id)).map((route) => {
    const distanceGap = Math.abs(route.distanceKm - distanceKm)
    const lightingGap = Math.max(0, minLightingPct - route.lightingPct)
    const fountainGap = Math.max(0, minFountains - route.fountains.length)
    const sidewalkGap = sidewalkOnly && route.sidewalkPct < 90 ? 1 : 0
    return {
      route,
      score: distanceGap * 10 + lightingGap + fountainGap * 8 + sidewalkGap * 15,
      exact: distanceGap <= 0.75 && !lightingGap && !fountainGap && !sidewalkGap,
    }
  })
  scored.sort((a, b) => a.score - b.score)
  return { route: scored[0].route, exact: scored[0].exact }
}
