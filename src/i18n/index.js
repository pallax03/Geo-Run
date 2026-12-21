import it from './it.json'

// Tiny i18n helper: t('home.title') or t('run.ahead', { m: 300 }).
export function t(key, vars = {}) {
  const value = key.split('.').reduce((node, part) => node?.[part], it)
  if (typeof value !== 'string') return key
  return value.replace(/\{(\w+)\}/g, (_, name) => vars[name] ?? `{${name}}`)
}
