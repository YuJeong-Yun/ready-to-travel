import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { MainLayout } from '../layouts/MainLayout'
import { useTrip } from '../hooks/useTrip'
import tripService from '../services/tripService'

const STYLES = ['관광', '맛집', '쇼핑', '자연', '휴양']

export const GeneratePage: React.FC = () => {
  const navigate = useNavigate()
  const [location, setLocation] = useState('')
  const [startDate, setStartDate] = useState('')
  const [endDate, setEndDate] = useState('')
  const [selectedStyles, setSelectedStyles] = useState<string[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const { saveTrip, setIsLoading: setTripLoading} = useTrip()

  const handleToggleStyle = (style: string) => {
    setSelectedStyles((prev) =>
      prev.includes(style) ? prev.filter((s) => s !== style) : [...prev, style]
    )
  }

  const handleGenerate = async () => {
    // Validation
    if (!location.trim()) {
      setError('여행지를 입력해 주세요.')
      return
    }
    if (!startDate || !endDate) {
      setError('여행 기간을 입력해 주세요.')
      return
    }
    if (new Date(startDate) > new Date(endDate)) {
      setError('시작일이 종료일보다 이전이어야 합니다.')
      return
    }

    setIsLoading(true)
    setError(null)

    try {
      setTripLoading(true)
      const response = await tripService.createTripFromAI({
        location,
        startDate,
        endDate,
        styles: selectedStyles,
      })

      if (response.success && response.data) {
        saveTrip(response.data)
        navigate('/result')
      } else {
        setError(response.message || '일정 생성에 실패했습니다.')
      }
    } catch (err) {
      console.error('Generate error:', err)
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
          <h2 className="text-3xl font-bold text-gray-900">AI 여행 일정 생성</h2>
        </div>

        {/* Form */}
        <div className="max-w-2xl mx-auto w-full space-y-8">
          {/* Location */}
          <div>
            <label htmlFor="location" className="block text-sm font-medium text-gray-700 mb-2">
              여행지 <span className="text-red-500">*</span>
            </label>
            <input
              id="location"
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="예: 도쿄, 일본"
              className="input-base"
            />
          </div>

          {/* Dates */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label htmlFor="startDate" className="block text-sm font-medium text-gray-700 mb-2">
                여행 시작일 <span className="text-red-500">*</span>
              </label>
              <input
                id="startDate"
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="input-base"
              />
            </div>
            <div>
              <label htmlFor="endDate" className="block text-sm font-medium text-gray-700 mb-2">
                여행 종료일 <span className="text-red-500">*</span>
              </label>
              <input
                id="endDate"
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                className="input-base"
              />
            </div>
          </div>

          {/* Styles */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">
              여행 스타일 (선택)
            </label>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-2">
              {STYLES.map((style) => (
                <button
                  key={style}
                  onClick={() => handleToggleStyle(style)}
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                    selectedStyles.includes(style)
                      ? 'bg-blue-500 text-white'
                      : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                  }`}
                >
                  {style}
                </button>
              ))}
            </div>
          </div>

          {/* Error Message */}
          {error && (
            <div className="p-4 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
              {error}
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex gap-3 pt-4">
            <button
              onClick={handleGenerate}
              disabled={isLoading || !location.trim() || !startDate || !endDate}
              className="btn-primary flex-1 disabled:opacity-50"
            >
              {isLoading ? '생성 중...' : '일정 생성하기'}
            </button>
            <button
              onClick={handleBack}
              className="btn-secondary"
            >
              취소
            </button>
          </div>
        </div>
      </div>
    </MainLayout>
  )
}

