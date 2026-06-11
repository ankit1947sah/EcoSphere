import { createContext, useContext, useState, useEffect, useCallback, type ReactNode } from 'react'

interface AppState {
  darkMode: boolean
  highContrast: boolean
  reducedMotion: boolean
  xp: number
  level: number
  carbonCoins: number
  streak: number
  badges: string[]
  toggleDarkMode: () => void
  toggleHighContrast: () => void
  addXP: (amount: number) => void
  addCoins: (amount: number) => void
  addBadge: (badge: string) => void
  completeChallenge: (id: string) => void
  completedChallenges: string[]
}

const AppContext = createContext<AppState | null>(null)

const STORAGE_KEY = 'ecosphere-state'

function loadState() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved) return JSON.parse(saved)
  } catch { /* ignore */ }
  return { xp: 150, level: 2, carbonCoins: 50, streak: 3, badges: ['Carbon Saver'], completedChallenges: [] }
}

export function AppProvider({ children }: { children: ReactNode }) {
  const saved = loadState()
  const [darkMode, setDarkMode] = useState(() => localStorage.getItem('ecosphere-dark') === 'true')
  const [highContrast, setHighContrast] = useState(false)
  const [reducedMotion, setReducedMotion] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const [xp, setXp] = useState(saved.xp)
  const [level, setLevel] = useState(saved.level)
  const [carbonCoins, setCarbonCoins] = useState(saved.carbonCoins)
  const [streak] = useState(saved.streak)
  const [badges, setBadges] = useState<string[]>(saved.badges)
  const [completedChallenges, setCompletedChallenges] = useState<string[]>(saved.completedChallenges)

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode)
    localStorage.setItem('ecosphere-dark', String(darkMode))
  }, [darkMode])

  useEffect(() => {
    document.documentElement.classList.toggle('high-contrast', highContrast)
  }, [highContrast])

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches)
    mq.addEventListener('change', handler)
    return () => mq.removeEventListener('change', handler)
  }, [])

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ xp, level, carbonCoins, streak, badges, completedChallenges }))
  }, [xp, level, carbonCoins, streak, badges, completedChallenges])

  const toggleDarkMode = useCallback(() => setDarkMode((d) => !d), [])
  const toggleHighContrast = useCallback(() => setHighContrast((h) => !h), [])

  const addXP = useCallback((amount: number) => {
    setXp((prev: number) => {
      const next = prev + amount
      setLevel(Math.floor(next / 100) + 1)
      return next
    })
  }, [])

  const addCoins = useCallback((amount: number) => setCarbonCoins((c: number) => c + amount), [])
  const addBadge = useCallback((badge: string) => {
    setBadges((prev) => (prev.includes(badge) ? prev : [...prev, badge]))
  }, [])

  const completeChallenge = useCallback((id: string) => {
    setCompletedChallenges((prev) => (prev.includes(id) ? prev : [...prev, id]))
    addXP(25)
    addCoins(10)
  }, [addXP, addCoins])

  return (
    <AppContext.Provider
      value={{
        darkMode, highContrast, reducedMotion, xp, level, carbonCoins, streak, badges,
        toggleDarkMode, toggleHighContrast, addXP, addCoins, addBadge, completeChallenge, completedChallenges,
      }}
    >
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used within AppProvider')
  return ctx
}
