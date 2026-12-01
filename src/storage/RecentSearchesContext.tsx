import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import { addRecent, removeRecent } from '../lib/recentSearches'
import { loadRecent, saveRecent } from './recentStore'

type RecentValue = {
  recent: string[]
  add: (city: string) => void
  remove: (city: string) => void
}

const RecentSearchesContext = createContext<RecentValue | null>(null)

export function RecentSearchesProvider({ children }: { children: ReactNode }) {
  const [recent, setRecent] = useState<string[]>([])

  // load once when the app starts
  useEffect(() => {
    loadRecent().then(setRecent)
  }, [])

  // write only when the list changes
  function add(city: string) {
    setRecent((old) => {
      const next = addRecent(old, city)
      saveRecent(next)
      return next
    })
  }

  function remove(city: string) {
    setRecent((old) => {
      const next = removeRecent(old, city)
      saveRecent(next)
      return next
    })
  }

  return (
    <RecentSearchesContext value={{ recent, add, remove }}>{children}</RecentSearchesContext>
  )
}

export function useRecentSearches() {
  const value = useContext(RecentSearchesContext)
  if (!value) throw new Error('useRecentSearches must be inside RecentSearchesProvider')
  return value
}
