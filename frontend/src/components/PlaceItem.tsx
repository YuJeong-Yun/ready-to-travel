import React from 'react'
import { Place } from '../types/trip'

interface PlaceItemProps {
  place: Place
  isCompleted: boolean
  onToggle: () => void
  onOpenMap: () => void
}

export const PlaceItem: React.FC<PlaceItemProps> = ({
  place,
  isCompleted,
  onToggle,
  onOpenMap,
}) => {
  return (
    <div className="flex gap-3 items-start py-3 px-3 rounded-lg hover:bg-gray-50 transition-colors">
      {/* Checkbox */}
      <input
        type="checkbox"
        checked={isCompleted}
        onChange={onToggle}
        className="mt-1 w-5 h-5 cursor-pointer accent-blue-500"
        aria-label={`${place.name} 완료 여부`}
      />

      {/* Place Info */}
      <div className="flex-1 min-w-0">
        <div className={`font-medium transition-all ${isCompleted ? 'line-through text-gray-400' : 'text-gray-900'}`}>
          {place.name}
        </div>
        {place.address && (
          <p className="text-xs text-gray-500 truncate">{place.address}</p>
        )}
      </div>

      {/* Action Button */}
      <button
        onClick={onOpenMap}
        className="flex-shrink-0 text-blue-500 text-sm font-medium hover:text-blue-600 hover:underline"
      >
        지도
      </button>
    </div>
  )
}

