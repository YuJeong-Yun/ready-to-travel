import React from 'react'
import { TripDay } from '../types/trip'

interface DayTabsProps {
  days: TripDay[]
  activeDay: number
  onSelectDay: (index: number) => void
}

export const DayTabs: React.FC<DayTabsProps> = ({ days, activeDay, onSelectDay }) => {
  return (
    <div className="flex overflow-x-auto gap-2 pb-2 border-b border-gray-200">
      {days.map((day, index) => (
        <button
          key={index}
          onClick={() => onSelectDay(index)}
          className={`px-4 py-2 whitespace-nowrap font-medium rounded-t-lg transition-colors ${
            activeDay === index
              ? 'bg-blue-500 text-white border-b-2 border-blue-500'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
        >
          {day.dayIndex}일차
        </button>
      ))}
    </div>
  )
}

