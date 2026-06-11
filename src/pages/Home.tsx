import { useEffect, useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Calculator, Gamepad2, Brain, BookOpen, Users, Leaf, Zap, TreePine, Wind, AlertTriangle } from 'lucide-react'
import { GlassCard, Button, AnimatedCounter } from '../components/ui'
import { EarthScene, EcoParticles } from '../components/3d/EarthScene'
import { fetchGlobalStats, fetchEnvironmentData, fetchEnvironmentDataByCity } from '../services/environmentApi'
import type { EnvironmentData } from '../types'

const features = [
  { icon: Calculator, title: 'Track Carbon', desc: 'Measure your daily environmental impact with precision', link: '/calculator', color: '#0F5132' },
  { icon: Brain, title: 'AI Sustainability Coach', desc: 'Get personalized eco recommendations powered by AI', link: '/assistant', color: '#198754' },
  { icon: BookOpen, title: 'Learn Climate Science', desc: 'Interactive educational resources and guides', link: '/learn', color: '#B08968' },
  { icon: Gamepad2, title: 'Play Eco Games', desc: 'Learn sustainability through fun mini-games', link: '/arcade', color: '#E9D8A6' },
  { icon: Users, title: 'Join Community Challenges', desc: 'Compete with eco warriors worldwide', link: '/community', color: '#198754' },
]

export default function Home() {
  const [globalStats, setGlobalStats] = useState({ co2Today: 0, treesPlanted: 0, renewablePercent: 0, climateRisk: 0 })
  const [envData, setEnvData] = useState<EnvironmentData | null>(null)
  const [locationLoaded, setLocationLoaded] = useState(false)
  const [searchCity, setSearchCity] = useState('')
  const [searchError, setSearchError] = useState<string | null>(null)
  const [isSearching, setIsSearching] = useState(false)

  useEffect(() => {
    fetchGlobalStats().then(setGlobalStats)

    const loadLocalEnvironment = async (lat?: number, lon?: number) => {
      const data = typeof lat === 'number' && typeof lon === 'number'
        ? await fetchEnvironmentData(lat, lon)
        : await fetchEnvironmentData()
      setEnvData(data)
      setLocationLoaded(true)
    }

    if ('geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => loadLocalEnvironment(position.coords.latitude, position.coords.longitude),
        () => loadLocalEnvironment(),
        { enableHighAccuracy: true, timeout: 7000, maximumAge: 600000 }
      )
    } else {
      loadLocalEnvironment()
    }
  }, [])

  const handleSearchSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!searchCity.trim()) {
      setSearchError('Please enter a city name to search.')
      return
    }

    setIsSearching(true)
    setSearchError(null)

    try {
      const data = await fetchEnvironmentDataByCity(searchCity.trim())
      setEnvData(data)
    } catch (error) {
      setSearchError('City not found or weather service unavailable.')
    } finally {
      setIsSearching(false)
      setLocationLoaded(true)
    }
  }

  return (
    <div className="relative">
      <EcoParticles />

      {/* Hero */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-eco-white via-mint/30 to-sand/20 dark:from-deep-green dark:via-forest/50 dark:to-deep-green" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-20 grid lg:grid-cols-2 gap-12 items-center relative z-10">
          <motion.div initial={{ opacity: 0, x: -40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }}>
            <span className="inline-block px-4 py-1.5 rounded-full bg-emerald/10 text-emerald text-sm font-semibold mb-6">
              🌍 AI-Powered Sustainability Platform
            </span>
            <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-4">
              <span className="gradient-text">Trace.</span><br />
              <span className="gradient-text">Reduce.</span><br />
              <span className="gradient-text">Restore.</span>
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-lg">
              Measure your impact. Learn sustainable habits. Become a Carbon Saver.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/calculator"><Button>Calculate Your Impact</Button></Link>
              <Link to="/arcade"><Button variant="secondary">Play Eco Quest</Button></Link>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1, delay: 0.3 }} className="h-[520px] md:h-[680px]">
            <EarthScene className="w-full h-full rounded-3xl overflow-hidden glow-emerald" />
          </motion.div>
        </div>
      </section>

      {/* Live Global Impact */}
      <section className="py-20 px-4 sm:px-6" aria-labelledby="global-impact">
        <div className="max-w-7xl mx-auto">
          <h2 id="global-impact" className="text-3xl font-bold text-center mb-4 text-forest dark:text-mint">Live Global Impact Dashboard</h2>
          <p className="text-center text-gray-500 mb-12">Real-time environmental data from around the world</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: AlertTriangle, label: 'Global CO₂ Today', value: globalStats.co2Today, suffix: ' tons', color: 'text-red-500' },
              { icon: TreePine, label: 'Trees Planted', value: globalStats.treesPlanted, suffix: '', color: 'text-emerald' },
              { icon: Wind, label: 'Renewable Energy', value: globalStats.renewablePercent, suffix: '%', color: 'text-blue-500' },
              { icon: Zap, label: 'Climate Risk Score', value: globalStats.climateRisk, suffix: '/100', color: 'text-orange-500' },
            ].map((stat, i) => (
              <motion.div key={stat.label} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} viewport={{ once: true }}>
                <GlassCard className="text-center">
                  <stat.icon className={`w-8 h-8 mx-auto mb-3 ${stat.color}`} />
                  <p className="text-3xl font-bold text-forest dark:text-mint">
                    <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                  </p>
                  <p className="text-sm text-gray-500 mt-1">{stat.label}</p>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Environment Data */}
      {envData && (
        <section className="py-12 px-4 sm:px-6 bg-emerald/5">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-6">
              <div>
                <h2 className="text-2xl font-bold text-forest dark:text-mint">Your Local Environment</h2>
                <p className="text-sm text-gray-500">
                  {envData?.location ? `Current area: ${envData.location}` : locationLoaded ? 'Unable to determine local area. Showing general environment data.' : 'Detecting your local environment...'}
                </p>
              </div>
              <form onSubmit={handleSearchSubmit} className="flex w-full md:w-auto gap-2">
                <input
                  type="text"
                  value={searchCity}
                  onChange={(event) => setSearchCity(event.target.value)}
                  placeholder="Search city name"
                  className="w-full md:w-72 rounded-xl border border-slate-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-emerald/80"
                />
                <Button type="submit" disabled={isSearching}>
                  {isSearching ? 'Searching...' : 'Search'}
                </Button>
              </form>
            </div>
            {searchError && <p className="text-center text-sm text-red-600 mb-4">{searchError}</p>}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {[
                { label: 'AQI', value: envData.aqi },
                { label: 'Temperature', value: `${envData.temperature}°C` },
                { label: 'Humidity', value: `${envData.humidity}%` },
                { label: 'Pollution', value: envData.pollution },
                { label: 'Weather', value: envData.weather },
                { label: 'City Score', value: `${envData.cityScore}/100` },
              ].map((item) => (
                <GlassCard key={item.label} hover={false} className="text-center py-4">
                  <p className="text-lg font-bold text-emerald">{item.value}</p>
                  <p className="text-xs text-gray-500">{item.label}</p>
                </GlassCard>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Why EcoSphere */}
      <section className="py-20 px-4 sm:px-6" aria-labelledby="why-ecosphere">
        <div className="max-w-7xl mx-auto">
          <h2 id="why-ecosphere" className="text-3xl font-bold text-center mb-4 text-forest dark:text-mint">Why EcoSphere AI</h2>
          <p className="text-center text-gray-500 mb-12">Everything you need to become a climate champion</p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f, i) => (
              <motion.div key={f.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} viewport={{ once: true }}>
                <Link to={f.link}>
                  <GlassCard className="h-full">
                    <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-4" style={{ backgroundColor: `${f.color}20` }}>
                      <f.icon className="w-6 h-6" style={{ color: f.color }} />
                    </div>
                    <h3 className="text-lg font-bold mb-2 text-forest dark:text-mint">{f.title}</h3>
                    <p className="text-sm text-gray-500">{f.desc}</p>
                  </GlassCard>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Community Impact */}
      <section className="py-20 px-4 sm:px-6 bg-gradient-to-r from-forest to-emerald text-white">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-12">Community Impact</h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { label: 'Trees Saved', value: 125000, icon: '🌳' },
              { label: 'Waste Recycled', value: 89000, suffix: ' kg', icon: '♻️' },
              { label: 'Challenges Completed', value: 45600, icon: '🏆' },
              { label: 'Carbon Reduced', value: 3200, suffix: ' tons', icon: '🌍' },
            ].map((stat) => (
              <div key={stat.label}>
                <span className="text-4xl mb-2 block">{stat.icon}</span>
                <p className="text-4xl font-bold">
                  <AnimatedCounter target={stat.value} suffix={stat.suffix || ''} />
                </p>
                <p className="text-mint/80 mt-2">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4 sm:px-6">
        <div className="max-w-3xl mx-auto text-center">
          <Leaf className="w-16 h-16 text-emerald mx-auto mb-6" />
          <h2 className="text-3xl font-bold mb-4 text-forest dark:text-mint">Start Your Sustainability Journey</h2>
          <p className="text-gray-500 mb-8">Join thousands of eco warriors making a real difference. Every action counts.</p>
          <Link to="/calculator"><Button className="text-lg px-8 py-4">Get Started Free</Button></Link>
        </div>
      </section>
    </div>
  )
}
