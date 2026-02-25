import axios from 'axios';


const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Types based on your backend responses
export interface CalculationRequest {
  city: string;
  avgKmPerDay: number;
  years: number;
  mileage?: number;
  evEfficiency?: number;
}

export interface CalculationResponse {
  totalKm: number;
  petrolCost: number;
  evCost: number;
  petrolCO2: number;
  evCO2: number;
  savings: number;
  carbonSaved: number;
  recommendation: 'EV' | 'Petrol';
  yearWiseData: Array<{
    year: number;
    petrolCost: number;
    evCost: number;
    petrolCO2: number;
    evCO2: number;
  }>;
}

export interface Vehicle {
  vehicleId: string;
  name: string;
  type: 'ev' | 'petrol' | 'diesel';
  price: number;
  energyConsumptionPerKm?: number;
  manufacturingEmission: number;
  batteryEmission?: number;
}

export interface RecommendationRequest {
  dailyKm: number;
  years: number;
  city: string;
  minPrice: number;
  maxPrice: number;
}

export interface RecommendedVehicle {
  name: string;
  type: string;
  price: number;
  totalCarbon: number;
}

export interface RecommendationResponse {
  recommended: RecommendedVehicle;
  comparison: RecommendedVehicle[];
}

// API Service Functions
export const apiService = {
  // Calculate comparison between EV and Petrol/Diesel
  async calculateComparison(data: CalculationRequest): Promise<CalculationResponse> {
    try {
      const response = await api.post('/api/calculate', data);
      return response.data;
    } catch (error) {
      console.error('Error calculating comparison:', error);
      throw error;
    }
  },

  // Get all vehicles
  async getVehicles(): Promise<Vehicle[]> {
    try {
      const response = await api.get('/api/vehicles');
      return response.data;
    } catch (error) {
      console.error('Error fetching vehicles:', error);
      throw error;
    }
  },

  // Get vehicle recommendation based on budget
  async getRecommendation(data: RecommendationRequest): Promise<RecommendationResponse> {
    try {
      const response = await api.post('/api/vehicles/recommend', data);
      return response.data;
    } catch (error) {
      console.error('Error getting recommendation:', error);
      throw error;
    }
  },

  // Calculate single vehicle CO2
  async calculateVehicleCO2(data: {
    vehicleId: string;
    dailyKm: number;
    years: number;
    city: string;
  }): Promise<{ vehicle: string; totalCarbon: number }> {
    try {
      const response = await api.post('/api/vehicles/calculate', data);
      return response.data;
    } catch (error) {
      console.error('Error calculating vehicle CO2:', error);
      throw error;
    }
  },
};

export default apiService;
