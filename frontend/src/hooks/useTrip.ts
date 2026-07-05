import { useState, useCallback } from 'react'
import { Trip } from '../types/trip'

export const useTrip = () => {
  const [trip, setTrip] = useState<Trip | null>(null)
  const [activeDay, setActiveDay] = useState<number>(0)
  const [completedPlaces, setCompletedPlaces] = useState<Set<number>>(new Set())
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  // Trip 저장 (LocalStorage)
  const saveTrip = useCallback((newTrip: Trip) => {
    setTrip(newTrip)
    localStorage.setItem('revle_trip', JSON.stringify(newTrip))
    setActiveDay(0)
    setCompletedPlaces(new Set())
  }, [])

  // Trip 로드
  const loadTrip = useCallback(() => {
    const stored = localStorage.getItem('revle_trip')
    if (stored) {
      try {
        const loadedTrip = JSON.parse(stored) as Trip
        setTrip(loadedTrip)
        return loadedTrip
      } catch (err) {
        console.error('Failed to load trip from storage', err)
      }
    }
    return null
  }, [])

  // Trip 초기화
  const clearTrip = useCallback(() => {
    setTrip(null)
    setActiveDay(0)
    setCompletedPlaces(new Set())
    localStorage.removeItem('revle_trip')
  }, [])

  // 장소 완료 토글
  const togglePlaceCompleted = useCallback((placeIndex: number) => {
    setCompletedPlaces((prev) => {
      const next = new Set(prev)
      if (next.has(placeIndex)) {
        next.delete(placeIndex)
      } else {
        next.add(placeIndex)
      }
      return next
    })
  }, [])

  return {
    trip,
    setTrip,
    activeDay,
    setActiveDay,
    completedPlaces,
    togglePlaceCompleted,
    isLoading,
    setIsLoading,
    error,
    setError,
    saveTrip,
    loadTrip,
    clearTrip,
  }
}

