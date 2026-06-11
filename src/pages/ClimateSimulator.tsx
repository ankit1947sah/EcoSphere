import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import { Globe, Thermometer, Leaf, TrendingDown } from 'lucide-react'
import { GlassCard, PageHeader, Slider, ProgressRing, Badge } from '../components/ui'
import { runClimateSimulation } from '../utils/simulation'
import type { SimulationState } from '../types'

export default function ClimateSimulator() {
  const [state, setState] = useState<SimulationState>({
    evAdoption: 30,
    renewableEnergy: 40,
    recyclingRate: 50,
    treePlantation: 25,
  })

  const result = useMemo(() => runClimateSimulation(state), [state])

  const update = (key: keyof SimulationState, value: number) => {
    setState((prev) => ({ ...prev, [key]: value }))
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
      <PageHeader title="Climate Impact Simulator" subtitle="Explore how policy changes affect our planet's future" />

      <div className="grid lg:grid-cols-2 gap-8">
        <GlassCard>
          <h3 className="text-xl font-bold mb-6 flex items-center gap-2 text-forest dark:text-mint">
            <Globe className="w-6 h-6 text-emerald" /> Simulation Controls
          </h3>
          <div className="space-y-8">
            <Slider label="EV Adoption Rate" value={state.evAdoption} min={0} max={100} unit="%" onChange={(v) => update('evAdoption', v)} />
            <Slider label="Renewable Energy Share" value={state.renewableEnergy} min={0} max={100} unit="%" onChange={(v) => update('renewableEnergy', v)} />
            <Slider label="Recycling Rate" value={state.recyclingRate} min={0} max={100} unit="%" onChange={(v) => update('recyclingRate', v)} />
            <Slider label="Tree Plantation (millions/yr)" value={state.treePlantation} min={0} max={100} unit="M" onChange={(v) => update('treePlantation', v)} />
          </div>
        </GlassCard>

        <div className="space-y-6">
          <GlassCard className="text-center">
            <ProgressRing value={result.sustainabilityScore} label="Score" size={180} />
            <Badge variant="emerald" className="mt-4">{result.futureOutcome}</Badge>
          </GlassCard>

          <div className="grid grid-cols-2 gap-4">
            {[
              { icon: TrendingDown, label: 'CO₂ Reduction', value: `${result.co2Reduction} Gt`, color: 'text-emerald' },
              { icon: Thermometer, label: 'Temperature Impact', value: `${result.temperatureImpact}°C`, color: 'text-blue-500' },
            ].map((stat) => (
              <motion.div key={stat.label} layout>
                <GlassCard hover={false} className="text-center">
                  <stat.icon className={`w-8 h-8 mx-auto mb-2 ${stat.color}`} />
                  <p className="text-2xl font-bold text-forest dark:text-mint">{stat.value}</p>
                  <p className="text-xs text-gray-500">{stat.label}</p>
                </GlassCard>
              </motion.div>
            ))}
          </div>

          <GlassCard hover={false}>
            <h4 className="font-bold mb-4 flex items-center gap-2 text-forest dark:text-mint">
              <Leaf className="w-5 h-5 text-emerald" /> Future Climate Outcome
            </h4>
            <div className="space-y-3">
              {[
                { label: 'EV Impact', value: state.evAdoption * 0.15 },
                { label: 'Renewable Impact', value: state.renewableEnergy * 0.25 },
                { label: 'Recycling Impact', value: state.recyclingRate * 0.1 },
                { label: 'Reforestation Impact', value: state.treePlantation * 0.12 },
              ].map((item) => (
                <div key={item.label}>
                  <div className="flex justify-between text-sm mb-1">
                    <span>{item.label}</span>
                    <span className="font-semibold text-emerald">{item.value.toFixed(1)} Gt</span>
                  </div>
                  <div className="h-2 rounded-full bg-mint/30 overflow-hidden">
                    <motion.div
                      className="h-full bg-gradient-to-r from-forest to-emerald rounded-full"
                      animate={{ width: `${Math.min(100, item.value * 3)}%` }}
                      transition={{ duration: 0.5 }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>
      </div>

      {/* Visual Earth representation */}
      <GlassCard className="mt-8 text-center py-8">
        <motion.div
          animate={{
            scale: [1, 1 + result.sustainabilityScore * 0.002, 1],
            rotate: [0, 5, 0],
          }}
          transition={{ duration: 4, repeat: Infinity }}
          className="text-8xl mb-4 inline-block"
        >
          {result.sustainabilityScore >= 70 ? '🌍' : result.sustainabilityScore >= 40 ? '🌎' : '🌏'}
        </motion.div>
        <p className="text-lg font-medium text-forest dark:text-mint">
          {result.sustainabilityScore >= 70
            ? 'Earth is healing with these policies in place'
            : result.sustainabilityScore >= 40
            ? 'Moderate improvement — more action needed'
            : 'Critical state — urgent intervention required'}
        </p>
      </GlassCard>
    </div>
  )
}
