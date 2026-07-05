import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { MainLayout } from '../layouts/MainLayout'
import { useTrip } from '../hooks/useTrip'
import tripService from '../services/tripService'

export const ImportPage: React.FC = () => {
  const navigate = useNavigate()
  const [text, setText] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const { saveTrip, setIsLoading: setTripLoading} = useTrip()

  const handleImport = async () => {
    if (!text.trim()) {
      setError('일정을 붙여넣어 주세요.')
      return
    }

    setIsLoading(true)
    setError(null)

    try {
      setTripLoading(true)
      const response = await tripService.createTripFromImport(text)

      if (response.success && response.data) {
        saveTrip(response.data)
        navigate('/result')
      } else {
        setError(response.message || '일정 변환에 실패했습니다.')
      }
    } catch (err) {
      console.error('Import error:', err)
      setError('서버 오류가 발생했습니다. 다시 시도해 주세요.')
    } finally {
      setIsLoading(false)
      setTripLoading(false)
    }
  }

  const handleBack = () => {
    navigate('/')
  }

  return (
    <MainLayout>
      <div className="min-h-[calc(100vh-200px)] flex flex-col px-4 py-12">
        {/* Header */}
        <div className="mb-8">
          <button
            onClick={handleBack}
            className="text-blue-500 text-sm font-medium hover:text-blue-600 mb-4"
          >
            ← 돌아가기
          </button>
          <h2 className="text-3xl font-bold text-gray-900">여행 일정 붙여넣기</h2>
          <p className="text-gray-600 mt-2">
            여행 일정을 붙여넣으면 • 장소 자동 인식 • 지도 생성 • 이동 경로 계산 을 자동으로 진행합니다.
          </p>
        </div>

        {/* Main Content */}
        <div className="max-w-2xl mx-auto w-full space-y-6">
          {/* Input Area */}
          <div>
            <label htmlFor="import-text" className="block text-sm font-medium text-gray-700 mb-2">
              여행 일정을 붙여넣어 주세요.
            </label>
            <textarea
              id="import-text"
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Day1: Sensoji, Ueno Park, Akihabara&#10;Day2: Shibuya, Meiji Shrine&#10;Day3: ..."
              className="input-base h-64 resize-none"
            />
          </div>

          {/* Error Message */}
          {error && (
            <div className="p-4 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
              {error}
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex gap-3">
            <button
              onClick={handleImport}
              disabled={isLoading || !text.trim()}
              className="btn-primary flex-1 disabled:opacity-50"
            >
              {isLoading ? '변환 중...' : '여행 계획 변환하기'}
            </button>
            <button
              onClick={handleBack}
              className="btn-secondary"
            >
              취소
            </button>
          </div>

          {/* Example */}
          <details className="mt-8 p-4 bg-gray-50 rounded-lg">
            <summary className="cursor-pointer font-medium text-gray-700">
              예시 형식 보기
            </summary>
            <pre className="mt-4 text-xs text-gray-600 overflow-x-auto bg-white p-3 rounded border border-gray-200">
{`Day1: 센소지, 나카미세, 우에노공원
Day2: 시부야, 메이지신궁, 하라주쿠
Day3: 아키하바라, 도쿄역

또는

Day1 (2026-10-10)
- 센소지 (09:00, 60분)
- 나카미세 (10:00, 30분)
- 우에노공원 (12:00, 90분)`}</pre>
          </details>
        </div>
      </div>
    </MainLayout>
  )
}

