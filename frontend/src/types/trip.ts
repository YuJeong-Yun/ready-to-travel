// Trip 관련 타입 정의
export interface Place {
  index: number
  name: string
  lat: number
  lng: number
  address?: string
  visitMinutes?: number
}

export interface RouteSegment {
  from: number
  to: number
  mode: 'WALK' | 'TRANSIT' | 'DRIVING'
  durationSec: number
  distanceMeters?: number
  polyline?: string
}

export interface TripDay {
  dayIndex: number
  date?: string
  places: Place[]
  routes: RouteSegment[]
}

export interface Trip {
  id: string
  title: string
  description?: string
  startDate: string
  endDate: string
  days: TripDay[]
  createdAt?: string
}

export interface ApiResponse<T> {
  success: boolean
  data: T
  message: string
}

