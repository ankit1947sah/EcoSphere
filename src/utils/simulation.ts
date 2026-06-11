import type { SimulationState, SimulationResult } from '../types'

export function runClimateSimulation(state: SimulationState): SimulationResult {
  const co2Reduction =
    state.evAdoption * 0.15 +
    state.renewableEnergy * 0.25 +
    state.recyclingRate * 0.1 +
    state.treePlantation * 0.12

  const temperatureImpact = -(co2Reduction * 0.08)
  const sustainabilityScore = Math.min(100, Math.round(co2Reduction * 80 + 20))

  let futureOutcome = 'Critical — Immediate action required'
  if (sustainabilityScore >= 80) futureOutcome = 'Excellent — Net Zero trajectory achieved'
  else if (sustainabilityScore >= 60) futureOutcome = 'Good — Significant progress toward climate goals'
  else if (sustainabilityScore >= 40) futureOutcome = 'Moderate — More action needed to meet targets'

  return {
    co2Reduction: +co2Reduction.toFixed(2),
    temperatureImpact: +temperatureImpact.toFixed(2),
    sustainabilityScore,
    futureOutcome,
  }
}

export function simulateChatResponse(message: string): string {
  const lower = message.toLowerCase()

  if (lower.includes('carbon footprint') || lower.includes('what is co2')) {
    return 'A carbon footprint is the total greenhouse gas emissions caused by an individual, organization, or product. It\'s measured in tons of CO₂ equivalent. Your daily choices in energy, transport, diet, and waste all contribute to it.'
  }
  if (lower.includes('reduce') || lower.includes('lower')) {
    return 'Here are top ways to reduce your footprint:\n\n1. Switch to renewable energy\n2. Use public transport or bike\n3. Eat more plant-based meals\n4. Reduce, reuse, recycle\n5. Buy local and seasonal food\n\nWould you like a personalized plan?'
  }
  if (lower.includes('transport') || lower.includes('travel') || lower.includes('car')) {
    return 'Transportation accounts for ~25% of global emissions. Try:\n• Walking/biking for short trips\n• Public transit for commutes\n• Carpooling\n• Electric vehicles\n• Avoiding unnecessary flights\n\nEach km by car emits ~0.21kg CO₂.'
  }
  if (lower.includes('diet') || lower.includes('food') || lower.includes('meat')) {
    return 'Food production causes ~26% of global emissions. A vegan diet can reduce food emissions by 50%. Even reducing meat to 2 days/week makes a significant difference. Local, seasonal produce also helps!'
  }
  if (lower.includes('recycle') || lower.includes('waste')) {
    return 'Proper waste management saves significant CO₂:\n• Recycling aluminum saves 95% energy vs new production\n• Composting reduces methane from landfills\n• Avoid single-use plastics\n• Repair and reuse before discarding'
  }
  if (lower.includes('renewable') || lower.includes('solar') || lower.includes('wind')) {
    return 'Renewable energy is key to decarbonization. Solar panels can reduce household emissions by 80%. Wind and hydro are also excellent. Many regions offer incentives for switching to green energy providers.'
  }
  if (lower.includes('plan') || lower.includes('roadmap')) {
    return 'I\'d recommend a 30-day sustainability roadmap:\n\nWeek 1: Energy efficiency\nWeek 2: Green transportation\nWeek 3: Waste reduction\nWeek 4: Long-term habits\n\nVisit our Calculator page for a personalized plan with PDF export!'
  }
  if (lower.includes('hello') || lower.includes('hi')) {
    return 'Hello! I\'m your EcoSphere AI Sustainability Coach. I can help you understand carbon footprints, suggest greener alternatives, answer climate questions, and create sustainability plans. What would you like to know?'
  }

  return 'That\'s a great sustainability question! Based on current climate science, small daily actions compound into significant impact. I recommend starting with our Carbon Calculator to measure your baseline, then tackling your highest-emission category first. Would you like specific tips for housing, travel, diet, or waste?'
}
