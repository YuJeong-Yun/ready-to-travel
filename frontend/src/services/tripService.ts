import axios, { AxiosInstance } from 'axios'
import { Trip, ApiResponse } from '../types/trip'

// @ts-ignore
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080/api'

class TripService {
  private api: AxiosInstance

  constructor() {
    this.api = axios.create({
      baseURL: API_BASE_URL,
      headers: {
        'Content-Type': 'application/json',
      },
    })
  }

  // Trip 생성 (붙여넣기 또는 AI)
  async createTripFromImport(text: string): Promise<ApiResponse<Trip>> {
    const response = await this.api.post<ApiResponse<Trip>>('/trips/import', {
      text,
    })
    return response.data
  }

  async createTripFromAI(payload: {
    location: string
    startDate: string
    endDate: string
    styles: string[]
  }): Promise<ApiResponse<Trip>> {
    const response = await this.api.post<ApiResponse<Trip>>('/trips/generate', payload)
    return response.data
  }

  // Trip 조회
  async getTrip(id: string): Promise<ApiResponse<Trip>> {
    const response = await this.api.get<ApiResponse<Trip>>(`/trips/${id}`)
    return response.data
  }

  // Trip 목록 (나중에 사용)
  async listTrips(): Promise<ApiResponse<Trip[]>> {
    const response = await this.api.get<ApiResponse<Trip[]>>('/trips')
    return response.data
  }
}

export default new TripService()

