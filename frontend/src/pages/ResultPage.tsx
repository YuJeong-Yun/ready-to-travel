import React, { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { MainLayout } from '../layouts/MainLayout'
import { useTrip } from '../hooks/useTrip'
import { DayTabs } from '../components/DayTabs'
import { DayMap } from '../components/DayMap'
import { ScheduleList } from '../components/ScheduleList'
import { ActionBar } from '../components/ActionBar'

export const ResultPage: React.FC = () => {
  const navigate = useNavigate()
  const {
    trip,
    activeDay,
    setActiveDay,
    completedPlaces,
    togglePlaceCompleted,
    loadTrip,
  } = useTrip()

  useEffect(() => {
    // Trip이 없으면 로컬스토리지에서 로드
    if (!trip) {
      const loaded = loadTrip()
      if (!loaded) {
        // Trip이 없으면 홈으로 리다이렉트
        navigate('/')
      }
    }
  }, [trip, loadTrip, navigate])

  if (!trip) {
    return (
      <MainLayout>
        <div className="flex items-center justify-center min-h-[calc(100vh-200px)]">
          <p className="text-gray-500">여행 계획을 로드 중입니다...</p>
        </div>
      </MainLayout>
    )
  }

  const currentDay = trip.days[activeDay]

  return (
    <MainLayout>
      <div className="min-h-[calc(100vh-200px)] flex flex-col px-4 py-6">
        {/* Title */}
        <div className="mb-6">
          <h2 className="text-3xl font-bold text-gray-900">{trip.title}</h2>
          <p className="text-sm text-gray-600 mt-1">
            {trip.startDate} ~ {trip.endDate}
          </p>
        </div>

        {/* Day Tabs */}
        <DayTabs
          days={trip.days}
          activeDay={activeDay}
          onSelectDay={setActiveDay}
        />

        {/* Main Layout: Map (top) + Schedule (bottom) on mobile, side-by-side on desktop */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 my-6">
          {/* Map */}
          <div className="lg:row-span-2">
            <DayMap
              day={currentDay}
              completedPlaces={completedPlaces}
            />
          </div>

          {/* Schedule */}
          <div>
            <ScheduleList
              day={currentDay}
              completedPlaces={completedPlaces}
              onTogglePlace={togglePlaceCompleted}
            />
          </div>
        </div>

        {/* Action Bar */}
        <ActionBar trip={trip} activeDay={activeDay} />

        {/* Back Button */}
        <div className="mt-8 text-center">
          <button
            onClick={() => navigate('/')}
            className="text-blue-500 text-sm font-medium hover:text-blue-600"
          >
            ← 홈으로 돌아가기
          </button>
        </div>
      </div>
    </MainLayout>
  )
}

