import { EMPTY_PROFILE } from './types'
import type { BusinessProfile, PlatformStatus } from './types'

const PROFILE_KEY = 'visiboost:profile'
const STATUS_KEY = 'visiboost:statuses'

export function loadProfile(): BusinessProfile | null {
  try {
    const raw = localStorage.getItem(PROFILE_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw) as Partial<BusinessProfile>
    // Fusion défensive : les champs ajoutés dans une future version restent valides.
    return {
      ...EMPTY_PROFILE,
      ...parsed,
      socials: { ...EMPTY_PROFILE.socials, ...(parsed.socials ?? {}) },
    }
  } catch {
    return null
  }
}

export function saveProfile(profile: BusinessProfile): void {
  localStorage.setItem(PROFILE_KEY, JSON.stringify(profile))
}

export function loadStatuses(): Record<string, PlatformStatus> {
  try {
    const raw = localStorage.getItem(STATUS_KEY)
    return raw ? (JSON.parse(raw) as Record<string, PlatformStatus>) : {}
  } catch {
    return {}
  }
}

export function saveStatuses(statuses: Record<string, PlatformStatus>): void {
  localStorage.setItem(STATUS_KEY, JSON.stringify(statuses))
}
