import { GlassCard, PageHeader, ProgressRing, Badge } from '../components/ui'
import {
  PieChart, Pie, Cell, ResponsiveContainer, AreaChart, Area,
  XAxis, YAxis, CartesianGrid, Tooltip, RadarChart, PolarGrid,
  PolarAngleAxis, PolarRadiusAxis, Radar, LineChart, Line, Legend,
} from 'recharts'

const breakdownData = [
  { name: 'Housing', value: 35, color: '#0F5132' },
  { name: 'Travel', value: 28, color: '#198754' },
  { name: 'Diet', value: 22, color: '#B08968' },
  { name: 'Waste', value: 15, color: '#E9D8A6' },
]

const monthlyTrends = [
  { month: 'Jan', emissions: 2.8, saved: 0.2 },
  { month: 'Feb', emissions: 2.6, saved: 0.4 },
  { month: 'Mar', emissions: 2.5, saved: 0.5 },
  { month: 'Apr', emissions: 2.3, saved: 0.7 },
  { month: 'May', emissions: 2.2, saved: 0.8 },
  { month: 'Jun', emissions: 2.0, saved: 1.0 },
]

const radarData = [
  { category: 'Energy', score: 72 },
  { category: 'Transport', score: 55 },
  { category: 'Diet', score: 68 },
  { category: 'Waste', score: 80 },
  { category: 'Water', score: 75 },
  { category: 'Shopping', score: 60 },
]

const forecastData = [
  { month: 'Jul', actual: 2.0, forecast: 1.9 },
  { month: 'Aug', actual: null, forecast: 1.8 },
  { month: 'Sep', actual: null, forecast: 1.7 },
  { month: 'Oct', actual: null, forecast: 1.6 },
  { month: 'Nov', actual: null, forecast: 1.5 },
  { month: 'Dec', actual: null, forecast: 1.4 },
]

export default function Analytics() {
  const score = 68
  const level = score >= 80 ? 'Net Zero Hero' : score >= 60 ? 'Climate Champion' : score >= 40 ? 'Green Explorer' : 'Beginner'

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
      <PageHeader title="Climate Analytics Dashboard" subtitle="Track your environmental impact with interactive visualizations" />

      <div className="grid lg:grid-cols-4 gap-6 mb-8">
        <GlassCard className="flex flex-col items-center lg:col-span-1">
          <ProgressRing value={score} label="/ 100" />
          <Badge variant="emerald" className="mt-4">{level}</Badge>
          <p className="text-sm text-gray-500 mt-2">Carbon Saver Rating</p>
        </GlassCard>

        <GlassCard className="lg:col-span-3">
          <h3 className="font-bold mb-4 text-forest dark:text-mint">Carbon Breakdown</h3>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie data={breakdownData} cx="50%" cy="50%" innerRadius={60} outerRadius={100} dataKey="value" label={({ name, percent }) => `${name} ${((percent ?? 0) * 100).toFixed(0)}%`}>
                {breakdownData.map((entry) => (
                  <Cell key={entry.name} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </GlassCard>
      </div>

      <div className="grid lg:grid-cols-2 gap-6 mb-8">
        <GlassCard>
          <h3 className="font-bold mb-4 text-forest dark:text-mint">Monthly Trends</h3>
          <ResponsiveContainer width="100%" height={280}>
            <AreaChart data={monthlyTrends}>
              <CartesianGrid strokeDasharray="3 3" stroke="#D1FAE5" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Area type="monotone" dataKey="emissions" stackId="1" stroke="#0F5132" fill="#0F5132" fillOpacity={0.3} name="Emissions (tons)" />
              <Area type="monotone" dataKey="saved" stackId="2" stroke="#198754" fill="#198754" fillOpacity={0.6} name="Saved (tons)" />
            </AreaChart>
          </ResponsiveContainer>
        </GlassCard>

        <GlassCard>
          <h3 className="font-bold mb-4 text-forest dark:text-mint">Category Analysis</h3>
          <ResponsiveContainer width="100%" height={280}>
            <RadarChart data={radarData}>
              <PolarGrid stroke="#D1FAE5" />
              <PolarAngleAxis dataKey="category" />
              <PolarRadiusAxis angle={30} domain={[0, 100]} />
              <Radar name="Score" dataKey="score" stroke="#198754" fill="#198754" fillOpacity={0.4} />
              <Tooltip />
            </RadarChart>
          </ResponsiveContainer>
        </GlassCard>
      </div>

      <GlassCard>
        <h3 className="font-bold mb-4 text-forest dark:text-mint">Emission Forecast</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={forecastData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#D1FAE5" />
            <XAxis dataKey="month" />
            <YAxis domain={[1, 2.5]} />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="actual" stroke="#0F5132" strokeWidth={2} dot={{ r: 5 }} name="Actual" connectNulls={false} />
            <Line type="monotone" dataKey="forecast" stroke="#198754" strokeWidth={2} strokeDasharray="5 5" dot={{ r: 4 }} name="Forecast" />
          </LineChart>
        </ResponsiveContainer>
      </GlassCard>
    </div>
  )
}
