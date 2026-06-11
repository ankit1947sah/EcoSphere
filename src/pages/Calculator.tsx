import { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Home, Car, Utensils, Trash2, ChevronRight, ChevronLeft, Download, Sparkles } from 'lucide-react'
import { GlassCard, Button, Slider, ProgressRing, PageHeader, Badge } from '../components/ui'
import { calculateCarbonFootprint, generateAIInsights, generateRoadmap } from '../utils/carbonCalculator'
import type { CarbonData } from '../types'
import jsPDF from 'jspdf'

const steps = [
  { id: 'housing', label: 'Housing', icon: Home },
  { id: 'travel', label: 'Travel', icon: Car },
  { id: 'diet', label: 'Diet', icon: Utensils },
  { id: 'waste', label: 'Waste', icon: Trash2 },
]

const defaultData: CarbonData = {
  housing: { homeType: 'apartment', electricity: 200, water: 150, acUsage: 40 },
  travel: { carKm: 500, bikeKm: 50, publicTransport: 100, flights: 2 },
  diet: { type: 'mixed' },
  waste: { recycling: 60, composting: 30, plastic: 40 },
}

export default function Calculator() {
  const [step, setStep] = useState(0)
  const [data, setData] = useState<CarbonData>(defaultData)
  const [showResults, setShowResults] = useState(false)

  const result = useMemo(() => calculateCarbonFootprint(data), [data])
  const insights = useMemo(() => generateAIInsights(data, result), [data, result])
  const roadmap = useMemo(() => generateRoadmap(result), [result])

  const exportPDF = () => {
    const doc = new jsPDF()
    doc.setFontSize(20)
    doc.text('EcoSphere AI — Sustainability Roadmap', 20, 20)
    doc.setFontSize(12)
    doc.text(`Carbon Footprint: ${result.total} tons CO₂/year`, 20, 35)
    doc.text(`Sustainability Score: ${result.score}/100 (${result.level})`, 20, 45)
    let y = 60
    roadmap.forEach((week) => {
      doc.setFontSize(14)
      doc.text(`Week ${week.week}: ${week.title}`, 20, y)
      y += 10
      doc.setFontSize(10)
      week.actions.forEach((action) => {
        doc.text(`• ${action}`, 25, y)
        y += 7
      })
      y += 5
    })
    doc.save('ecosphere-roadmap.pdf')
  }

  const next = () => step < 3 ? setStep(step + 1) : setShowResults(true)
  const prev = () => step > 0 && setStep(step - 1)

  if (showResults) {
    return (
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        <PageHeader title="Your Carbon Footprint" subtitle={`${result.total} tons CO₂ per year`} />

        <div className="grid lg:grid-cols-3 gap-8 mb-12">
          <GlassCard className="flex flex-col items-center">
            <ProgressRing value={result.score} label="Score" />
            <Badge variant="emerald" className="mt-4">{result.level}</Badge>
          </GlassCard>

          <GlassCard className="lg:col-span-2">
            <h3 className="font-bold text-lg mb-4 text-forest dark:text-mint">Carbon Equivalencies</h3>
            <div className="grid grid-cols-2 gap-4">
              {[
                { emoji: '🌳', label: 'Trees Required', value: result.equivalencies.trees },
                { emoji: '🚗', label: 'Car km Driving', value: result.equivalencies.carKm },
                { emoji: '✈️', label: 'Flights', value: result.equivalencies.flights },
                { emoji: '⚡', label: 'Years Electricity', value: result.equivalencies.electricityYears },
              ].map((eq) => (
                <div key={eq.label} className="flex items-center gap-3 p-3 rounded-xl bg-mint/20">
                  <span className="text-2xl">{eq.emoji}</span>
                  <div>
                    <p className="font-bold text-forest dark:text-mint">{eq.value}</p>
                    <p className="text-xs text-gray-500">{eq.label}</p>
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>

        {/* AI Insights */}
        <section className="mb-12" aria-labelledby="ai-insights">
          <h2 id="ai-insights" className="text-2xl font-bold mb-6 flex items-center gap-2 text-forest dark:text-mint">
            <Sparkles className="w-6 h-6 text-emerald" /> AI Sustainability Coach
          </h2>
          <div className="grid md:grid-cols-2 gap-4">
            {insights.map((insight, i) => (
              <motion.div key={i} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.1 }}>
                <GlassCard hover={false} className="border-l-4 border-emerald">
                  <p className="text-sm">{insight}</p>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Roadmap */}
        <section className="mb-12" aria-labelledby="roadmap">
          <div className="flex justify-between items-center mb-6">
            <h2 id="roadmap" className="text-2xl font-bold text-forest dark:text-mint">30-Day Sustainability Roadmap</h2>
            <Button onClick={exportPDF} variant="secondary"><Download className="w-4 h-4 inline mr-2" />Export PDF</Button>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {roadmap.map((week) => (
              <GlassCard key={week.week} hover={false}>
                <Badge variant="emerald">Week {week.week}</Badge>
                <h3 className="font-bold mt-3 mb-3 text-forest dark:text-mint">{week.title}</h3>
                <ul className="space-y-2">
                  {week.actions.map((action) => (
                    <li key={action} className="text-sm text-gray-600 dark:text-gray-400 flex items-start gap-2">
                      <span className="text-emerald mt-0.5">✓</span> {action}
                    </li>
                  ))}
                </ul>
              </GlassCard>
            ))}
          </div>
        </section>

        <div className="text-center">
          <Button onClick={() => { setShowResults(false); setStep(0) }} variant="secondary">Recalculate</Button>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12">
      <PageHeader title="Carbon Footprint Calculator" subtitle="Multi-step wizard to measure your environmental impact" />

      {/* Progress */}
      <div className="flex items-center justify-between mb-8">
        {steps.map((s, i) => (
          <div key={s.id} className="flex items-center flex-1">
            <div className={`flex items-center justify-center w-10 h-10 rounded-full ${i <= step ? 'bg-emerald text-white' : 'bg-mint/30 text-gray-400'}`}>
              <s.icon className="w-5 h-5" />
            </div>
            {i < steps.length - 1 && <div className={`flex-1 h-1 mx-2 rounded ${i < step ? 'bg-emerald' : 'bg-mint/30'}`} />}
          </div>
        ))}
      </div>

      {/* Real-time meter */}
      <GlassCard className="mb-8 flex items-center justify-center gap-8">
        <ProgressRing value={Math.round(result.total * 10)} max={50} size={100} strokeWidth={8} label="Tons/yr" />
        <div className="text-center">
          <p className="text-3xl font-bold text-forest dark:text-mint">{result.total}</p>
          <p className="text-sm text-gray-500">Tons CO₂ / year</p>
        </div>
      </GlassCard>

      <AnimatePresence mode="wait">
        <motion.div key={step} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
          <GlassCard>
            {step === 0 && (
              <div className="space-y-6">
                <h3 className="text-xl font-bold text-forest dark:text-mint">Housing</h3>
                <div>
                  <label className="text-sm font-medium mb-2 block">Home Type</label>
                  <div className="grid grid-cols-3 gap-3">
                    {(['apartment', 'house', 'villa'] as const).map((type) => (
                      <button key={type} onClick={() => setData({ ...data, housing: { ...data.housing, homeType: type } })}
                        className={`p-3 rounded-xl text-sm capitalize font-medium transition-colors ${data.housing.homeType === type ? 'bg-emerald text-white' : 'bg-mint/20 hover:bg-mint/40'}`}>
                        {type}
                      </button>
                    ))}
                  </div>
                </div>
                <Slider label="Electricity Use" value={data.housing.electricity} min={50} max={500} unit=" kWh/mo" onChange={(v) => setData({ ...data, housing: { ...data.housing, electricity: v } })} />
                <Slider label="Water Consumption" value={data.housing.water} min={50} max={400} unit=" L/day" onChange={(v) => setData({ ...data, housing: { ...data.housing, water: v } })} />
                <Slider label="AC Usage" value={data.housing.acUsage} min={0} max={100} unit="%" onChange={(v) => setData({ ...data, housing: { ...data.housing, acUsage: v } })} />
              </div>
            )}
            {step === 1 && (
              <div className="space-y-6">
                <h3 className="text-xl font-bold text-forest dark:text-mint">Travel</h3>
                <Slider label="Car Usage" value={data.travel.carKm} min={0} max={2000} unit=" km/mo" onChange={(v) => setData({ ...data, travel: { ...data.travel, carKm: v } })} />
                <Slider label="Bike Usage" value={data.travel.bikeKm} min={0} max={500} unit=" km/mo" onChange={(v) => setData({ ...data, travel: { ...data.travel, bikeKm: v } })} />
                <Slider label="Public Transport" value={data.travel.publicTransport} min={0} max={1000} unit=" km/mo" onChange={(v) => setData({ ...data, travel: { ...data.travel, publicTransport: v } })} />
                <Slider label="Flights per Year" value={data.travel.flights} min={0} max={20} onChange={(v) => setData({ ...data, travel: { ...data.travel, flights: v } })} />
              </div>
            )}
            {step === 2 && (
              <div className="space-y-6">
                <h3 className="text-xl font-bold text-forest dark:text-mint">Diet</h3>
                <div className="grid grid-cols-2 gap-3">
                  {(['vegan', 'vegetarian', 'mixed', 'meat-heavy'] as const).map((type) => (
                    <button key={type} onClick={() => setData({ ...data, diet: { type } })}
                      className={`p-4 rounded-xl text-sm capitalize font-medium transition-colors ${data.diet.type === type ? 'bg-emerald text-white' : 'bg-mint/20 hover:bg-mint/40'}`}>
                      {type.replace('-', ' ')}
                    </button>
                  ))}
                </div>
              </div>
            )}
            {step === 3 && (
              <div className="space-y-6">
                <h3 className="text-xl font-bold text-forest dark:text-mint">Waste</h3>
                <Slider label="Recycling Habits" value={data.waste.recycling} min={0} max={100} unit="%" onChange={(v) => setData({ ...data, waste: { ...data.waste, recycling: v } })} />
                <Slider label="Composting Habits" value={data.waste.composting} min={0} max={100} unit="%" onChange={(v) => setData({ ...data, waste: { ...data.waste, composting: v } })} />
                <Slider label="Plastic Consumption" value={data.waste.plastic} min={0} max={100} unit=" items/wk" onChange={(v) => setData({ ...data, waste: { ...data.waste, plastic: v } })} />
              </div>
            )}
          </GlassCard>
        </motion.div>
      </AnimatePresence>

      <div className="flex justify-between mt-8">
        <Button variant="secondary" onClick={prev} disabled={step === 0}><ChevronLeft className="w-4 h-4 inline" /> Back</Button>
        <Button onClick={next}>{step === 3 ? 'See Results' : 'Next'} <ChevronRight className="w-4 h-4 inline" /></Button>
      </div>
    </div>
  )
}
