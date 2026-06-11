import { GlassCard, PageHeader, Badge, Button } from '../components/ui'
import { useApp } from '../context/AppContext'
import { Trophy, Flame, Medal, Target } from 'lucide-react'
import { motion } from 'framer-motion'

const leaderboard = [
  { rank: 1, name: 'Priya Sharma', xp: 4850, city: 'Delhi', badges: ['Net Zero Hero', 'Climate Warrior'] },
  { rank: 2, name: 'Alex Chen', xp: 4200, city: 'Singapore', badges: ['Earth Guardian'] },
  { rank: 3, name: 'Maria Garcia', xp: 3900, city: 'Barcelona', badges: ['Carbon Saver', 'Climate Warrior'] },
  { rank: 4, name: 'James Wilson', xp: 3600, city: 'London', badges: ['Carbon Saver'] },
  { rank: 5, name: 'Aisha Khan', xp: 3400, city: 'Mumbai', badges: ['Green Explorer'] },
]

const cityLeaderboard = [
  { rank: 1, name: 'Copenhagen', xp: 98500 },
  { rank: 2, name: 'Amsterdam', xp: 87200 },
  { rank: 3, name: 'Portland', xp: 76800 },
  { rank: 4, name: 'Bengaluru', xp: 65400 },
  { rank: 5, name: 'Vancouver', xp: 58900 },
]

const dailyChallenges = [
  { id: 'plastic', title: 'Avoid Plastic Today', desc: 'Use zero single-use plastic', points: 25, xp: 15, icon: '🚫' },
  { id: 'walk', title: 'Walk 2 km', desc: 'Replace a car trip with walking', points: 20, xp: 20, icon: '🚶' },
  { id: 'bottle', title: 'Use Reusable Bottle', desc: 'Skip bottled water all day', points: 15, xp: 10, icon: '💧' },
  { id: 'electricity', title: 'Save Electricity', desc: 'Reduce usage by 20% today', points: 30, xp: 25, icon: '⚡' },
]

const allBadges = ['Carbon Saver', 'Climate Warrior', 'Earth Guardian', 'Net Zero Hero']

export default function Community() {
  const { xp, level, streak, badges, completedChallenges, completeChallenge, carbonCoins } = useApp()

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
      <PageHeader title="Community Hub" subtitle="Compete, collaborate, and make a collective impact" />

      {/* User Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
        {[
          { icon: Trophy, label: 'Your XP', value: xp },
          { icon: Medal, label: 'Level', value: level },
          { icon: Flame, label: 'Streak', value: `${streak} days` },
          { icon: Target, label: 'Carbon Coins', value: carbonCoins },
        ].map((stat) => (
          <GlassCard key={stat.label} className="text-center">
            <stat.icon className="w-6 h-6 text-emerald mx-auto mb-2" />
            <p className="text-2xl font-bold text-forest dark:text-mint">{stat.value}</p>
            <p className="text-xs text-gray-500">{stat.label}</p>
          </GlassCard>
        ))}
      </div>

      {/* Daily Challenges */}
      <section className="mb-12" aria-labelledby="challenges">
        <h2 id="challenges" className="text-2xl font-bold mb-6 text-forest dark:text-mint">Daily Challenges</h2>
        <div className="grid md:grid-cols-2 gap-4">
          {dailyChallenges.map((ch) => (
            <GlassCard key={ch.id}>
              <div className="flex items-start gap-4">
                <span className="text-3xl">{ch.icon}</span>
                <div className="flex-1">
                  <h3 className="font-bold text-forest dark:text-mint">{ch.title}</h3>
                  <p className="text-sm text-gray-500 mb-3">{ch.desc}</p>
                  <div className="flex items-center gap-3">
                    <Badge variant="gold">+{ch.points} pts</Badge>
                    <Badge variant="emerald">+{ch.xp} XP</Badge>
                    {completedChallenges.includes(ch.id) ? (
                      <Badge variant="emerald">✓ Completed</Badge>
                    ) : (
                      <Button onClick={() => completeChallenge(ch.id)} className="text-xs px-3 py-1.5">Complete</Button>
                    )}
                  </div>
                </div>
              </div>
            </GlassCard>
          ))}
        </div>
      </section>

      {/* Badges */}
      <section className="mb-12" aria-labelledby="badges">
        <h2 id="badges" className="text-2xl font-bold mb-6 text-forest dark:text-mint">Your Badges</h2>
        <div className="flex flex-wrap gap-3">
          {allBadges.map((badge) => (
            <motion.div key={badge} whileHover={{ scale: 1.05 }}
              className={`px-4 py-3 rounded-xl text-sm font-semibold ${badges.includes(badge) ? 'bg-emerald text-white' : 'bg-gray-200 dark:bg-gray-700 text-gray-400'}`}>
              {badges.includes(badge) ? '🏅' : '🔒'} {badge}
            </motion.div>
          ))}
        </div>
      </section>

      {/* Leaderboards */}
      <div className="grid lg:grid-cols-2 gap-8">
        <section aria-labelledby="user-leaderboard">
          <h2 id="user-leaderboard" className="text-xl font-bold mb-4 text-forest dark:text-mint">Top Eco Warriors</h2>
          <GlassCard hover={false}>
            {leaderboard.map((entry) => (
              <div key={entry.rank} className="flex items-center gap-4 py-3 border-b border-emerald/10 last:border-0">
                <span className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${entry.rank <= 3 ? 'bg-emerald text-white' : 'bg-mint/30'}`}>
                  {entry.rank}
                </span>
                <div className="flex-1">
                  <p className="font-semibold">{entry.name}</p>
                  <p className="text-xs text-gray-500">{entry.city}</p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-emerald">{entry.xp} XP</p>
                  <div className="flex gap-1 mt-1">
                    {entry.badges.slice(0, 2).map((b) => (
                      <span key={b} className="text-[10px] px-1.5 py-0.5 rounded bg-mint/30">{b.split(' ')[0]}</span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </GlassCard>
        </section>

        <section aria-labelledby="city-leaderboard">
          <h2 id="city-leaderboard" className="text-xl font-bold mb-4 text-forest dark:text-mint">Top Cities</h2>
          <GlassCard hover={false}>
            {cityLeaderboard.map((entry) => (
              <div key={entry.rank} className="flex items-center gap-4 py-3 border-b border-emerald/10 last:border-0">
                <span className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${entry.rank <= 3 ? 'bg-emerald text-white' : 'bg-mint/30'}`}>
                  {entry.rank}
                </span>
                <p className="flex-1 font-semibold">{entry.name}</p>
                <p className="font-bold text-emerald">{entry.xp.toLocaleString()} XP</p>
              </div>
            ))}
          </GlassCard>
        </section>
      </div>
    </div>
  )
}
