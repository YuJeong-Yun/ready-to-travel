/**
 * Google Maps 길찾기 URL 생성
 * @param origin 시작점 (lat,lng)
 * @param destination 도착점 (lat,lng)
 * @param waypoints 경유지 배열 (lat,lng | lat,lng | ...)
 * @param mode 이동 수단 (driving, walking, transit)
 */
export const generateGoogleMapsUrl = (
  origin: { lat: number; lng: number },
  destination: { lat: number; lng: number },
  waypoints?: { lat: number; lng: number }[],
  mode: 'driving' | 'walking' | 'transit' = 'walking'
): string => {
  const baseUrl = 'https://www.google.com/maps/dir/?api=1'
  const originStr = `&origin=${origin.lat},${origin.lng}`
  const destStr = `&destination=${destination.lat},${destination.lng}`
  const waypointsStr =
    waypoints && waypoints.length > 0
      ? `&waypoints=${waypoints.map((w) => `${w.lat},${w.lng}`).join('|')}`
      : ''
  const modeStr = `&travelmode=${mode}`

  return `${baseUrl}${originStr}${destStr}${waypointsStr}${modeStr}`
}

/**
 * 이동 모드 아이콘
 */
export const getModeIcon = (mode: string): string => {
  switch (mode) {
    case 'WALK':
      return '🚶'
    case 'TRANSIT':
      return '🚇'
    case 'DRIVING':
      return '🚗'
    default:
      return '➜'
  }
}

/**
 * 이동 모드 한글명
 */
export const getModeName = (mode: string): string => {
  switch (mode) {
    case 'WALK':
      return '도보'
    case 'TRANSIT':
      return '지하철'
    case 'DRIVING':
      return '자동차'
    default:
      return '이동'
  }
}

/**
 * 초(sec)를 분(min) 문자열로 변환
 */
export const secondsToMinutes = (seconds: number): string => {
  const minutes = Math.round(seconds / 60)
  return `${minutes}분`
}

/**
 * 시간 포맷팅 (HH:MM)
 */
export const formatTime = (hours: number, minutes: number = 0): string => {
  return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}`
}

/**
 * 날짜 포맷팅 (YYYY-MM-DD -> "10월 15일")
 */
export const formatDateKorean = (dateString: string): string => {
  const date = new Date(dateString + 'T00:00:00')
  const month = date.getMonth() + 1
  const day = date.getDate()
  return `${month}월 ${day}일`
}

