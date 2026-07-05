import React from 'react'
import { TripDay, Place } from '../types/trip'
import { PlaceItem } from './PlaceItem'
import { generateGoogleMapsUrl, getModeIcon, getModeName, secondsToMinutes } from '../utils/helpers'

interface ScheduleListProps {
  day: TripDay
  completedPlaces: Set<number>
  onTogglePlace: (index: number) => void
}

export const ScheduleList: React.FC<ScheduleListProps> = ({
  day,
  completedPlaces,
  onTogglePlace,
}) => {
  const handleOpenGoogleMaps = (place: Place) => {
    // 더미: 첫 번째 장소에서 현재 장소로의 경로
    const origin = day.places[0] || place
    const url = generateGoogleMapsUrl(
      { lat: origin.lat, lng: origin.lng },
      { lat: place.lat, lng: place.lng },
      undefined,
      'walking'
    )
    window.open(url, '_blank')
  }

  const buildScheduleItems = () => {
    const items: React.ReactNode[] = []

    day.places.forEach((place, idx) => {
      // Place Item
      items.push(
        <PlaceItem
          key={`place-${idx}`}
          place={place}
          isCompleted={completedPlaces.has(idx)}
          onToggle={() => onTogglePlace(idx)}
          onOpenMap={() => handleOpenGoogleMaps(place)}
        />
      )

      // Route to next place
      if (idx < day.routes.length) {
        const route = day.routes[idx]
        items.push(
          <div key={`route-${idx}`} className="flex flex-col items-center gap-2 py-2">
            <div className="text-gray-400 text-lg">↓</div>
            <div className="text-xs text-gray-600 text-center">
              <span>{getModeIcon(route.mode)} {getModeName(route.mode)}</span>
              <br />
              <span className="font-medium">{secondsToMinutes(route.durationSec)}</span>
            </div>
            <div className="text-gray-400 text-lg">↓</div>
          </div>
        )
      }
    })

    return items
  }

  return (
    <div className="card p-6">
      <h3 className="text-lg font-bold text-gray-900 mb-4">📋 일정</h3>

      {day.places.length === 0 ? (
        <p className="text-gray-500 text-sm">이 날짜에는 일정이 없습니다.</p>
      ) : (
        <div className="space-y-2">{buildScheduleItems()}</div>
      )}
    </div>
  )
}

