import { GlassCard, PageHeader, AnimatedCounter, Badge } from '../components/ui'
import { Users, Trophy, TreePine, Recycle, Activity, BarChart3, TrendingUp } from 'lucide-react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts'

const stats = [
  { icon: Users, label: 'Total Users', value: 52847, color: 'text-emerald' },
  { icon: Trophy, label: 'Challenges Completed', value: 128934, color: 'text-yellow-500' },
  { icon: TrendingUp, label: 'Carbon Reduced (tons)', value: 8432, color: 'text-blue-500' },
  { icon: TreePine, label: 'Trees Equivalent', value: 245000, color: 'text-green-600' },
  { icon: Recycle, label: 'Waste Recycled (kg)', value: 567890, color: 'text-purple-500' },
  { icon: Activity, label: 'Active Users (24h)', value: 3847, color: 'text-orange-500' },
]

const weeklyActivity = [
  { day: 'Mon', users: 3200, challenges: 450 },
  { day: 'Tue', users: 3400, challenges: 520 },
  { day: 'Wed', users: 3100, challenges: 480 },
  { day: 'Thu', users: 3600, challenges: 610 },
  { day: 'Fri', users: 3800, challenges: 580 },
  { day: 'Sat', users: 2900, challenges: 420 },
  { day: 'Sun', users: 2700, challenges: 390 },
]

const monthlyGrowth = [
  { month: 'Jan', users: 35000 },
  { month: 'Feb', users: 38000 },
  { month: 'Mar', users: 41000 },
  { month: 'Apr', users: 44000 },
  { month: 'May', users: 48000 },
  { month: 'Jun', users: 52847 },
]

const topChallenges = [
  { name: 'Avoid Plastic', completions: 12450, rate: 89 },
  { name: 'Walk 2km', completions: 9870, rate: 76 },
  { name: 'Save Electricity', completions: 8540, rate: 68 },
  { name: 'Reusable Bottle', completions: 7230, rate: 62 },
]

export default function Admin() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
      <PageHeader title="Admin Analytics" subtitle="Platform overview for organizers and administrators" />

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-12">
        {stats.map((stat) => (
          <GlassCard key={stat.label} className="text-center">
            <stat.icon className={`w-6 h-6 mx-auto mb-2 ${stat.color}`} />
            <p className="text-2xl font-bold text-forest dark:text-mint">
              <AnimatedCounter target={stat.value} />
            </p>
            <p className="text-xs text-gray-500 mt-1">{stat.label}</p>
          </GlassCard>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-8 mb-8">
        <GlassCard>
          <h3 className="font-bold mb-4 flex items-center gap-2 text-forest dark:text-mint">
            <BarChart3 className="w-5 h-5 text-emerald" /> Weekly Activity
          </h3>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={weeklyActivity}>
              <CartesianGrid strokeDasharray="3 3" stroke="#D1FAE5" />
              <XAxis dataKey="day" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="users" fill="#0F5132" name="Active Users" radius={[4, 4, 0, 0]} />
              <Bar dataKey="challenges" fill="#198754" name="Challenges" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </GlassCard>

        <GlassCard>
          <h3 className="font-bold mb-4 text-forest dark:text-mint">User Growth</h3>
          <ResponsiveContainer width="100%" height={280}>
            <LineChart data={monthlyGrowth}>
              <CartesianGrid strokeDasharray="3 3" stroke="#D1FAE5" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="users" stroke="#198754" strokeWidth={3} dot={{ r: 5, fill: '#0F5132' }} />
            </LineChart>
          </ResponsiveContainer>
        </GlassCard>
      </div>

      <GlassCard>
        <h3 className="font-bold mb-6 text-forest dark:text-mint">Top Eco Challenges</h3>
        <div className="space-y-4">
          {topChallenges.map((ch) => (
            <div key={ch.name} className="flex items-center gap-4">
              <div className="flex-1">
                <div className="flex justify-between mb-1">
                  <span className="font-medium">{ch.name}</span>
                  <span className="text-sm text-gray-500">{ch.completions.toLocaleString()} completions</span>
                </div>
                <div className="h-2 rounded-full bg-mint/30 overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-forest to-emerald rounded-full" style={{ width: `${ch.rate}%` }} />
                </div>
              </div>
              <Badge variant="emerald">{ch.rate}%</Badge>
            </div>
          ))}
        </div>
      </GlassCard>
    </div>
  )
}
