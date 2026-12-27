import { useSyncExternalStore } from 'react'
import {
  BADGES,
  DEFAULT_PREFS,
  DEFAULT_SETTINGS,
  SEED_EARNED_BADGES,
  SEED_FRIENDS,
  SEED_RUNS,
  SEED_SAVED_ROUTE_IDS,
} from '../data/mockData'
import { pickRoute } from '../utils/routes'

// Bump VERSION whenever state shape changes to discard stale localStorage.
const STORAGE_KEY = 'georun:state'
const VERSION = 4

const initialTheme = () =>
  window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'georun-dark' : 'georun-light'

const createInitialState = () => ({
  version: VERSION,
  theme: initialTheme(),
  routeId: DEFAULT_PREFS.routeId,
  prefs: {
    availableMin: DEFAULT_PREFS.availableMin,
    distanceKm: DEFAULT_PREFS.distanceKm,
    minLightingPct: DEFAULT_PREFS.minLightingPct,
    minFountains: DEFAULT_PREFS.minFountains,
    sidewalkOnly: DEFAULT_PREFS.sidewalkOnly,
  },
  savedRouteIds: [...SEED_SAVED_ROUTE_IDS],
  currentRun: null, // { routeId } | { routeId: 'free' }
  lastRun: null,
  runs: [...SEED_RUNS],
  friends: [...SEED_FRIENDS],
  earnedBadges: [...SEED_EARNED_BADGES],
  privacy: { ...DEFAULT_SETTINGS.privacy },
  notifications: { ...DEFAULT_SETTINGS.notifications },
})

function load() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY))
    if (saved?.version === VERSION) {
      const base = createInitialState()
      return {
        ...base,
        ...saved,
        prefs: { ...base.prefs, ...saved.prefs },
        privacy: { ...base.privacy, ...saved.privacy },
        notifications: { ...base.notifications, ...saved.notifications },
      }
    }
  } catch {
    // Corrupted or blocked storage: fall back to fresh demo data.
  }
  return createInitialState()
}

let state = load()
document.documentElement.dataset.theme = state.theme

const listeners = new Set()

function setState(patch) {
  state = { ...state, ...(typeof patch === 'function' ? patch(state) : patch) }
  document.documentElement.dataset.theme = state.theme
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  } catch {
    // Private mode / quota: continue in memory.
  }
  listeners.forEach((fn) => fn())
}

const subscribe = (fn) => {
  listeners.add(fn)
  return () => listeners.delete(fn)
}

export const actions = {
  toggleTheme: () => setState((s) => ({ theme: s.theme === 'georun-dark' ? 'georun-light' : 'georun-dark' })),

  updatePrefs: (patch) => setState((s) => ({ prefs: { ...s.prefs, ...patch } })),

  regenerateRoute() {
    const { route, exact } = pickRoute(state.prefs)
    setState({ routeId: route.id })
    return { routeId: route.id, exact }
  },

  toggleSavedRoute: (id) =>
    setState((s) => ({
      savedRouteIds: s.savedRouteIds.includes(id)
        ? s.savedRouteIds.filter((x) => x !== id)
        : [...s.savedRouteIds, id],
    })),

  startRun: (routeId) => setState({ currentRun: { routeId }, lastRun: null }),

  abandonRun: () => setState({ currentRun: null }),

  finishRun: (run) =>
    setState({ currentRun: null, lastRun: { id: `run-${Date.now()}`, date: new Date().toISOString(), ...run } }),

  saveLastRun() {
    if (!state.lastRun) return
    const runs = [state.lastRun, ...state.runs]
    const unlocked = BADGES.filter((b) => !state.earnedBadges.includes(b.id) && b.earns(state.lastRun, runs)).map((b) => b.id)
    setState((s) => ({
      runs,
      lastRun: null,
      earnedBadges: unlocked.length ? [...s.earnedBadges, ...unlocked] : s.earnedBadges,
    }))
  },

  discardLastRun: () => setState({ lastRun: null }),

  addFriend(name) {
    const trimmed = name.trim()
    if (!trimmed) return
    const id = `f-${Date.now()}`
    setState((s) => ({
      friends: [
        { id, name: trimmed, initials: trimmed[0].toUpperCase(), badgeCount: 0, isNew: false, sharedActivities: [] },
        ...s.friends,
      ],
    }))
  },

  removeFriend: (id) => setState((s) => ({ friends: s.friends.filter((f) => f.id !== id) })),

  updatePrivacy: (patch) => setState((s) => ({ privacy: { ...s.privacy, ...patch } })),

  updateNotifications: (patch) => setState((s) => ({ notifications: { ...s.notifications, ...patch } })),

  resetDemoData: () => setState(createInitialState()),
}

export function useAppStore() {
  const snapshot = useSyncExternalStore(subscribe, () => state)
  return [snapshot, actions]
}
