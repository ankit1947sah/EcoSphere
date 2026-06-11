export interface CarbonData {
  housing: HousingData
  travel: TravelData
  diet: DietData
  waste: WasteData
}

export interface HousingData {
  homeType: 'apartment' | 'house' | 'villa'
  electricity: number
  water: number
  acUsage: number
}

export interface TravelData {
  carKm: number
  bikeKm: number
  publicTransport: number
  flights: number
}

export interface DietData {
  type: 'vegetarian' | 'vegan' | 'mixed' | 'meat-heavy'
}

export interface WasteData {
  recycling: number
  composting: number
  plastic: number
}

export interface CarbonResult {
  total: number
  breakdown: { category: string; value: number; color: string }[]
  equivalencies: {
    trees: number
    carKm: number
    flights: number
    electricityYears: number
  }
  score: number
  level: string
}

export interface UserProfile {
  id: string
  name: string
  email: string
  xp: number
  level: number
  carbonCoins: number
  streak: number
  badges: string[]
  carbonSaved: number
}

export interface Challenge {
  id: string
  title: string
  description: string
  points: number
  xp: number
  completed: boolean
  icon: string
}

export interface LeaderboardEntry {
  rank: number
  name: string
  xp: number
  city?: string
  badges: string[]
}

export interface ChatMessage {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: Date
}

export interface GameScore {
  game: string
  score: number
  xp: number
  badges: string[]
}

export interface WasteDetection {
  itemType: string
  category: string
  disposalMethod: string
  recyclingBenefits: string
  co2Saved: number
  confidence: number
}

export interface SimulationState {
  evAdoption: number
  renewableEnergy: number
  recyclingRate: number
  treePlantation: number
}

export interface SimulationResult {
  co2Reduction: number
  temperatureImpact: number
  sustainabilityScore: number
  futureOutcome: string
}

export interface EnvironmentData {
  aqi: number
  temperature: number
  humidity: number
  pollution: string
  cityScore: number
  weather: string
  location?: string
}
