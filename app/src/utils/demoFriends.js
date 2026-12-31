import { DEMO_PROFILES, ROUTES } from '../data/mockData.js'
import { sharedActivity } from './privacy.js'
import { getRoute } from './routes.js'

export function suggestedFriend(id, privateTitle) {
  const profile = DEMO_PROFILES.find(person => person.id === id)
  if (!profile) return null

  const { routes, ...friend } = profile
  const dates = ['2026-12-27T09:15:00', '2026-12-23T17:30:00', '2026-12-20T08:00:00']
  const sharedActivities = routes.map((routeId, index) =>
    makeActivity(friend, getRoute(routeId), dates[index],
      325 + friend.badgeCount * 8 + index * 5, 142 + index * 4, privateTitle))
  return { ...friend, sharedActivities }
}

function makeActivity(friend, route, date, pace, avgHr, privateTitle) {
  return sharedActivity({
    id: `${friend.id}-${route.id}`, date,
    routeName: route.name, distanceKm: route.distanceKm,
    durationSec: Math.round(route.distanceKm * pace), avgHr,
    routeId: route.id, path: route.path, lightingPct: route.lightingPct, fountains: route.fountains.length,
  }, friend.demoPrivacy, privateTitle)
}

const randomInt = limit => Math.floor(Math.random() * limit)

export function randomFriend(name, privateTitle) {
  const friend = {
    id: `f-${Date.now()}`, name, initials: name[0].toUpperCase(), badgeCount: 1 + randomInt(5),
    demoPrivacy: {
      visibility: 'friends', showMap: Math.random() < 0.5,
      showPerf: Math.random() < 0.5, showBadges: Math.random() < 0.5,
    },
  }
  const pool = [...ROUTES]
  const date = new Date()
  const sharedActivities = Array.from({ length: 3 }, () => {
    const [route] = pool.splice(randomInt(pool.length), 1)
    date.setDate(date.getDate() - 1 - randomInt(7))
    date.setHours(6 + randomInt(15), randomInt(60), 0, 0)
    return makeActivity(friend, getRoute(route.id), date.toISOString(),
      280 + randomInt(150), 125 + randomInt(40), privateTitle)
  })
  return { ...friend, sharedActivities }
}
