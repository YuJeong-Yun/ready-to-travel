import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { MainLayout } from '../layouts/MainLayout'

export const HomePage: React.FC = () => {
  const navigate = useNavigate()
  const [, setSelectedMode] = useState<'import' | 'generate' | null>(null)

  const handleImportClick = () => {
    setSelectedMode('import')
    navigate('/import')
  }

  const handleGenerateClick = () => {
    setSelectedMode('generate')
    navigate('/generate')
  }

  return (
    <MainLayout>
      <div className="min-h-[calc(100vh-200px)] flex flex-col items-center justify-center px-4 py-12">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            여행 계획을 <br /> 실제 여행으로
          </h2>
          <p className="text-lg text-gray-600">
            AI가 만든 일정을 바로 사용할 수 있도록 변환해 드립니다.
          </p>
        </div>

        {/* Main CTA Cards */}
        <div className="w-full max-w-md space-y-6">
          {/* CTA 1: Import (Primary) */}
          <button
            onClick={handleImportClick}
            className="w-full p-6 bg-blue-50 border-2 border-blue-500 rounded-lg hover:bg-blue-100 transition-colors text-left group"
          >
            <div className="flex items-start space-x-4">
              <span className="text-3xl group-hover:scale-110 transition-transform">📋</span>
              <div>
                <h3 className="text-xl font-bold text-gray-900">일정 붙여넣기</h3>
                <p className="text-sm text-gray-600 mt-2">
                  ChatGPT, Gemini 등에서 만든 여행 일정을 붙여넣어 보세요.
                </p>
              </div>
            </div>
          </button>

          {/* Divider */}
          <div className="divider">
            <span>또는</span>
          </div>

          {/* CTA 2: Generate (Secondary) */}
          <button
            onClick={handleGenerateClick}
            className="w-full p-6 bg-gray-50 border-2 border-gray-300 rounded-lg hover:bg-gray-100 transition-colors text-left group"
          >
            <div className="flex items-start space-x-4">
              <span className="text-3xl group-hover:scale-110 transition-transform">✨</span>
              <div>
                <h3 className="text-xl font-bold text-gray-900">AI로 새 일정 만들기</h3>
                <p className="text-sm text-gray-600 mt-2">
                  여행 정보를 입력하면 AI가 일정을 생성해 드립니다.
                </p>
              </div>
            </div>
          </button>
        </div>

        {/* Footer Hint */}
        <div className="mt-16 text-center text-sm text-gray-500 max-w-md">
          <p>Revle은 AI가 만든 계획을 여행에 실제로 사용할 수 있도록 변환하는 서비스입니다.</p>
        </div>
      </div>
    </MainLayout>
  )
}

