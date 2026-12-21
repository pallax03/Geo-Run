import { useSyncExternalStore } from 'react'

// Hash routing (#/today) works on GitHub Pages without server rewrites
// and gives the browser back button for free.
const subscribe = (callback) => {
  window.addEventListener('hashchange', callback)
  return () => window.removeEventListener('hashchange', callback)
}

const getPath = () => window.location.hash.slice(1) || '/'

export const useHashRoute = () => useSyncExternalStore(subscribe, getPath)

export function navigate(path, { replace = false } = {}) {
  if (replace) window.location.replace(`#${path}`)
  else window.location.hash = path
}
