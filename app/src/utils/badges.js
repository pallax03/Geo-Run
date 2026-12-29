import { BADGES } from '../data/mockData.js'

export function getFriendBadgeIds(friend) {
    if (!friend) return []
    if (Array.isArray(friend.earnedBadges)) return friend.earnedBadges
    const count = Math.max(0, Math.min(BADGES.length, friend.badgeCount ?? 0))
    if (count === 0) return []
    const seed = [...String(friend.id ?? '')].reduce((sum, ch) => sum + ch.charCodeAt(0), 0)
    const start = seed % BADGES.length
    return Array.from({ length: count }, (_, i) => BADGES[(start + i) % BADGES.length].id)
}