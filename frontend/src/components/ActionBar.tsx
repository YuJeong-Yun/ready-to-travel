import React from 'react'
import { Trip } from '../types/trip'

interface ActionBarProps {
  trip: Trip
  activeDay: number
}

export const ActionBar: React.FC<ActionBarProps> = ({ trip, activeDay }) => {
  const currentDay = trip.days[activeDay]

  const handleOpenGoogleMaps = () => {
    // 더미: Day의 모든 장소를 Google Maps에서 열기
    if (currentDay.places.length === 0) {
      alert('이 날짜에는 일정이 없습니다.')
      return
    }

    const first = currentDay.places[0]
    const last = currentDay.places[currentDay.places.length - 1]
    const waypoints = currentDay.places.slice(1, -1)

    const url = new URL('https://www.google.com/maps/dir/')
    url.searchParams.append('api', '1')
    url.searchParams.append('origin', `${first.lat},${first.lng}`)
    url.searchParams.append('destination', `${last.lat},${last.lng}`)
    if (waypoints.length > 0) {
      url.searchParams.append(
        'waypoints',
        waypoints.map((p) => `${p.lat},${p.lng}`).join('|')
      )
    }
    url.searchParams.append('travelmode', 'walking')

    window.open(url.toString(), '_blank')
  }

  const handleDownloadPDF = () => {
    // 더미: PDF 다운로드
    alert('PDF 다운로드 기능은 추후 구현될 예정입니다.')
  }

  return (
    <div className="flex gap-3 justify-center mt-8 pb-4">
      <button onClick={handleOpenGoogleMaps} className="btn-primary">
        Google Maps
      </button>
      <button onClick={handleDownloadPDF} className="btn-primary">
        PDF 저장
      </button>
    </div>
  )
}

