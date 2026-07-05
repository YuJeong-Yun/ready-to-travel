import React from 'react'
import { TripDay } from '../types/trip'

interface DayMapProps {
  day: TripDay
  completedPlaces: Set<number>
}

export const DayMap: React.FC<DayMapProps> = ({ day}) => {
  return (
    <div className="card p-6">
      <h3 className="text-lg font-bold text-gray-900 mb-4">🗺 지도</h3>
      
      {/* Map Container (더미) */}
      <div className="w-full h-80 bg-gray-200 rounded-lg flex items-center justify-center mb-4">
        <div className="text-center">
          <p className="text-gray-600 text-sm">
            Google Maps 통합 예정
          </p>
          <p className="text-gray-500 text-xs mt-2">
            {day.places.length}개 장소 · {day.routes.length}개 경로
          </p>
        </div>
      </div>

      {/* Quick Info */}
      <div className="space-y-2 text-sm">
        <div className="flex justify-between items-center">
          <span className="text-gray-600">총 이동시간</span>
          <span className="font-bold text-gray-900">
            {day.routes.length > 0
              ? `${Math.round(day.routes.reduce((sum, r) => sum + r.durationSec, 0) / 60)}분`
              : '-'}
          </span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-gray-600">방문 장소</span>
          <span className="font-bold text-gray-900">
            {day.places.length}곳
          </span>
        </div>
      </div>
    </div>
  )
}

