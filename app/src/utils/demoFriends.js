import { DEMO_PROFILES } from '../data/mockData.js'
import { sharedActivity } from './privacy.js'
import { getRoute } from './routes.js'

export function suggestedFriend(id, privateTitle) {
  const profile = DEMO_PROFILES.find(person => person.id === id)
  if (!profile) return null

  const { routes, ...friend } = profile
  const sharedActivities = routes.map((routeId, index) => {
    const route = getRoute(routeId)
    return sharedActivity({
      id: `${id}-${routeId}`,
      date: ['2026-12-27T09:15:00', '2026-12-23T17:30:00', '2026-12-20T08:00:00'][index],
      routeName: route.name, distanceKm: route.distanceKm,
      durationSec: Math.round(route.distanceKm * (325 + friend.badgeCount * 8 + index * 5)),
      avgHr: 142 + index * 4,
      routeId, path: route.path, lightingPct: route.lightingPct, fountains: route.fountains.length,
    }, friend.demoPrivacy, privateTitle)
  })
  return { ...friend, sharedActivities }
}
