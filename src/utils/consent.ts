export type ConsentChoice = 'accepted' | 'rejected'

const STORAGE_KEY = 'consent'
const listeners = new Set<() => void>()

let choice: ConsentChoice | null | undefined
let reopenRequests = 0

const isChoice = (value: string | null): value is ConsentChoice => value === 'accepted' || value === 'rejected'

// ── Blocked storage: the choice lasts for the visit ──

const readChoice = () => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    return isChoice(stored) ? stored : null
  } catch {
    return null
  }
}

const saveChoice = (value: ConsentChoice) => {
  try {
    localStorage.setItem(STORAGE_KEY, value)
  } catch {
    return
  }
}

// ── State ──

const currentChoice = () => {
  if (choice === undefined) choice = readChoice()
  return choice
}

const notify = () => listeners.forEach(listener => listener())

export const subscribe = (listener: () => void) => {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

export const isAnalyticsAccepted = () => currentChoice() === 'accepted'
export const hasDecided = () => currentChoice() !== null
export const isNoticeOpen = () => reopenRequests > 0 || !hasDecided()
export const getReopenRequests = () => reopenRequests

export const decide = (value: ConsentChoice) => {
  choice = value
  reopenRequests = 0
  saveChoice(value)
  notify()
}

export const reopenNotice = () => {
  reopenRequests += 1
  notify()
}

export const closeNotice = () => {
  reopenRequests = 0
  notify()
}

// ── Other tabs ──

export const watchOtherTabs = (onChange: () => void) => {
  const onStorage = ({ key }: StorageEvent) => {
    if (key !== null && key !== STORAGE_KEY) return
    choice = readChoice()
    reopenRequests = 0
    notify()
    onChange()
  }
  window.addEventListener('storage', onStorage)
  return () => window.removeEventListener('storage', onStorage)
}
