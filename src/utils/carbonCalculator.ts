import type { CarbonData, CarbonResult } from '../types'

const HOME_TYPE_FACTOR = { apartment: 1.2, house: 1.8, villa: 2.5 }
const DIET_FACTOR = { vegan: 0.8, vegetarian: 1.2, mixed: 2.0, 'meat-heavy': 3.5 }

export function calculateCarbonFootprint(data: CarbonData): CarbonResult {
  const housing =
    HOME_TYPE_FACTOR[data.housing.homeType] * 0.5 +
    data.housing.electricity * 0.004 +
    data.housing.water * 0.001 +
    data.housing.acUsage * 0.02

  const travel =
    data.travel.carKm * 0.00021 +
    data.travel.bikeKm * 0 +
    data.travel.publicTransport * 0.00005 +
    data.travel.flights * 0.25

  const diet = DIET_FACTOR[data.diet.type] * 1.5
  const waste =
    2.0 -
    data.waste.recycling * 0.015 -
    data.waste.composting * 0.01 +
    data.waste.plastic * 0.008

  const total = Math.max(0.5, housing + travel + diet + waste)

  const breakdown = [
    { category: 'Housing', value: +housing.toFixed(2), color: '#0F5132' },
    { category: 'Travel', value: +travel.toFixed(2), color: '#198754' },
    { category: 'Diet', value: +diet.toFixed(2), color: '#B08968' },
    { category: 'Waste', value: +waste.toFixed(2), color: '#E9D8A6' },
  ]

  const score = Math.max(0, Math.min(100, Math.round(100 - total * 15)))

  let level = 'Beginner'
  if (score >= 80) level = 'Net Zero Hero'
  else if (score >= 60) level = 'Climate Champion'
  else if (score >= 40) level = 'Green Explorer'

  return {
    total: +total.toFixed(2),
    breakdown,
    equivalencies: {
      trees: Math.round(total * 45),
      carKm: Math.round(total * 4000),
      flights: Math.round(total * 1.25),
      electricityYears: +(total / 2.4).toFixed(1),
    },
    score,
    level,
  }
}

export function generateAIInsights(data: CarbonData, result: CarbonResult): string[] {
  const insights: string[] = []
  const travel = result.breakdown.find((b) => b.category === 'Travel')?.value ?? 0
  const housing = result.breakdown.find((b) => b.category === 'Housing')?.value ?? 0

  if (travel > result.total * 0.35) {
    insights.push('Your transportation emissions are 35% above average. Consider public transport twice a week to reduce ~180kg CO₂ yearly.')
  }
  if (housing > result.total * 0.3) {
    insights.push('Switching to LED lighting can reduce household emissions by 15%.')
  }
  if (data.diet.type === 'meat-heavy') {
    insights.push('Reducing meat consumption by 2 days/week could cut diet emissions by 25%.')
  }
  if (data.waste.recycling < 50) {
    insights.push('Increasing recycling to 80% could save up to 200kg CO₂ annually.')
  }
  if (data.travel.flights > 2) {
    insights.push('Each avoided short-haul flight saves approximately 0.25 tons of CO₂.')
  }
  if (insights.length === 0) {
    insights.push('Great job! Your footprint is below average. Keep up sustainable habits!')
    insights.push('Consider planting trees to offset remaining emissions.')
  }
  return insights
}

export function generateRoadmap(_result: CarbonResult) {
  return [
    {
      week: 1,
      title: 'Energy Reduction',
      actions: [
        'Switch to LED bulbs in all rooms',
        'Unplug devices when not in use',
        'Set AC to 24°C instead of 20°C',
        'Use natural light during daytime',
      ],
    },
    {
      week: 2,
      title: 'Transportation Changes',
      actions: [
        'Walk or bike for trips under 2km',
        'Use public transport twice a week',
        'Carpool with colleagues',
        'Combine errands into single trips',
      ],
    },
    {
      week: 3,
      title: 'Waste Reduction',
      actions: [
        'Carry reusable bags and bottles',
        'Start composting kitchen waste',
        'Buy products with minimal packaging',
        'Repair instead of replace items',
      ],
    },
    {
      week: 4,
      title: 'Long-Term Sustainable Habits',
      actions: [
        'Meal prep to reduce food waste',
        'Support local and seasonal produce',
        'Track monthly carbon footprint',
        'Join community eco challenges',
      ],
    },
  ]
}

export function getSustainabilityLevel(score: number): string {
  if (score >= 80) return 'Net Zero Hero'
  if (score >= 60) return 'Climate Champion'
  if (score >= 40) return 'Green Explorer'
  return 'Beginner'
}

export function formatNumber(n: number): string {
  return new Intl.NumberFormat('en-US').format(n)
}

export function animateCounter(target: number, duration: number, callback: (v: number) => void) {
  const start = performance.now()
  const step = (now: number) => {
    const progress = Math.min((now - start) / duration, 1)
    callback(Math.floor(target * progress))
    if (progress < 1) requestAnimationFrame(step)
  }
  requestAnimationFrame(step)
}
