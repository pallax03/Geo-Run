import test from 'node:test'
import assert from 'node:assert/strict'
import { suggestedFriend } from '../src/utils/demoFriends.js'
import { normalizePrivacy, sharedActivity } from '../src/utils/privacy.js'

import { DEMO_PROFILES } from '../src/data/mockData.js'
import { getRoute, pickRoute } from '../src/utils/routes.js'

test('suggested friends have stable activities and distinct privacy settings', () => {
  const policies = new Set()
  for (const { id } of DEMO_PROFILES) {
    const friend = suggestedFriend(id, 'Private')
    assert.deepEqual(friend, suggestedFriend(id, 'Private'))
    const { showMap, showPerf, showBadges } = friend.demoPrivacy
    policies.add([showMap, showPerf, showBadges].join())
    assert.equal(friend.sharedActivities.length, 3)
    for (const activity of friend.sharedActivities) {
      assert.equal(Boolean(activity.avgHr), showPerf)
      assert.equal(Boolean(activity.durationSec), showPerf)
      assert.equal(Boolean(activity.routeId), showMap)
      assert.equal(Boolean(activity.path), showMap)
      if (!showMap) assert.equal(activity.routeName, 'Private')
    }
  }
  assert.equal(policies.size, 6)
  assert.equal(suggestedFriend('custom', 'Private'), null)
})

test('Elena shares an editable Lungo Savio with a shorter two-fountain option', () => {
  const [run] = suggestedFriend('demo-elena', 'Private').sharedActivities
  assert.equal(run.routeId, 'savio')
  const { route } = pickRoute(getRoute(run.routeId), { distanceKm: 3.6, fountains: 'more' })
  assert.ok(route.estimatedSec <= 1500)
  assert.ok(route.fountains.length >= 2)
})

test('legacy cropped maps stay hidden for both owner previews and friends', () => {
  const run = { id: 'a', title: 'Secret', routeName: 'Secret', path: [[1, 2]], routeId: 'secret',
    distanceKm: 3, durationSec: 900, avgHr: 140, fountains: 3, lightingPct: 90 }
  for (const old of [{ map: 'partial' }, { showMap: true, hideEndpoints: true }]) {
    const privacy = normalizePrivacy(old)
    assert.equal(privacy.showMap, false)
    const result = sharedActivity(run, privacy, 'Private')
    assert.deepEqual(result, { id: 'a', date: undefined, distanceKm: 3, title: 'Private', routeName: 'Private' })
    assert.equal(run.routeId, 'secret')
  }
})

test('only me overrides active switches', () => {
  const privacy = { visibility: 'onlyMe', showMap: true, showPerf: true, showBadges: true }
  assert.equal(sharedActivity({ id: 'a' }, privacy, 'Private'), null)
})
