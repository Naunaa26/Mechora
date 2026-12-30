export type ActivityCategory =
  | 'Data Import'
  | 'AI Diagnostics'
  | 'Maintenance'
  | 'Authentication'

export type Activity = {
  id: string
  category: ActivityCategory
  title: string
  description: string
  timestamp: string
}

const storageKey = 'mechora-activity-history'

export function getActivities(): Activity[] {
  try {
    const data = localStorage.getItem(storageKey)
    const parsed = data ? JSON.parse(data) : []

    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

export function recordActivity(
  category: ActivityCategory,
  title: string,
  description: string
) {
  try {
    const activities = getActivities()

    const newActivity: Activity = {
      id: crypto.randomUUID(),
      category,
      title,
      description,
      timestamp: new Date().toISOString(),
    }

    localStorage.setItem(
      storageKey,
      JSON.stringify([newActivity, ...activities].slice(0, 500))
    )

    return true
  } catch {
    return false
  }
}