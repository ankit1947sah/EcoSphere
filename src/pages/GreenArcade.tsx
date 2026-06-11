import { useState, useEffect, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Gamepad2, Trophy, Timer, Zap } from 'lucide-react'
import { GlassCard, PageHeader, Modal, Badge } from '../components/ui'
import { useApp } from '../context/AppContext'

type GameTab = 'sort' | 'balance' | 'quiz'

const sortItems = [
  { name: 'Plastic Bottle', emoji: '🥤', bin: 'recycle' },
  { name: 'Banana Peel', emoji: '🍌', bin: 'recycle' },
  { name: 'Smartphone', emoji: '📱', bin: 'ewaste' },
  { name: 'SUV', emoji: '🚙', bin: 'carbon' },
  { name: 'Newspaper', emoji: '📰', bin: 'recycle' },
  { name: 'Battery', emoji: '🔋', bin: 'ewaste' },
  { name: 'Bicycle', emoji: '🚲', bin: 'eco' },
  { name: 'Glass Bottle', emoji: '🍾', bin: 'recycle' },
]

const bins = [
  { id: 'recycle', label: 'Recycle / Compost', color: 'bg-emerald' },
  { id: 'carbon', label: 'High Carbon', color: 'bg-red-500' },
  { id: 'eco', label: 'Eco-Friendly', color: 'bg-blue-500' },
  { id: 'ewaste', label: 'E-Waste', color: 'bg-purple-500' },
]

const balanceActions = [
  { name: 'Drive Car', emoji: '🚗', impact: +15 },
  { name: 'Ride Bicycle', emoji: '🚲', impact: -8 },
  { name: 'Plant Trees', emoji: '🌳', impact: -12 },
  { name: 'Use Solar Energy', emoji: '☀️', impact: -10 },
  { name: 'Take Flight', emoji: '✈️', impact: +20 },
  { name: 'Use Public Transit', emoji: '🚌', impact: -6 },
  { name: 'Eat Meat', emoji: '🥩', impact: +10 },
  { name: 'Eat Plant-Based', emoji: '🥗', impact: -5 },
]

const quizQuestions = [
  { q: 'What gas is primarily responsible for global warming?', options: ['Oxygen', 'CO₂', 'Nitrogen', 'Helium'], answer: 1, difficulty: 'Easy' },
  { q: 'Which energy source is renewable?', options: ['Coal', 'Natural Gas', 'Solar', 'Oil'], answer: 2, difficulty: 'Easy' },
  { q: 'How much of Earth is covered by oceans?', options: ['50%', '71%', '90%', '30%'], answer: 1, difficulty: 'Medium' },
  { q: 'What is the Paris Agreement target for warming?', options: ['1.5°C', '3°C', '5°C', '0.5°C'], answer: 0, difficulty: 'Medium' },
  { q: 'Which sector emits the most greenhouse gases globally?', options: ['Transport', 'Energy', 'Agriculture', 'Industry'], answer: 1, difficulty: 'Hard' },
  { q: 'How long does a plastic bottle take to decompose?', options: ['1 year', '10 years', '450 years', '50 years'], answer: 2, difficulty: 'Hard' },
]

function EcoSortGame({ onComplete }: { onComplete: (score: number) => void }) {
  const [score, setScore] = useState(0)
  const [timeLeft, setTimeLeft] = useState(60)
  const [current, setCurrent] = useState(sortItems[0])
  const [combo, setCombo] = useState(0)
  const [feedback, setFeedback] = useState<{ text: string; positive: boolean } | null>(null)
  const [gameOver, setGameOver] = useState(false)

  const nextItem = useCallback(() => {
    setCurrent(sortItems[Math.floor(Math.random() * sortItems.length)])
  }, [])

  useEffect(() => {
    if (timeLeft <= 0 || score >= 100) {
      setGameOver(true)
      onComplete(score)
      return
    }
    const timer = setTimeout(() => setTimeLeft((t) => t - 1), 1000)
    return () => clearTimeout(timer)
  }, [timeLeft, score, onComplete])

  const sort = (binId: string) => {
    const isCorrect = current.bin === binId
    if (isCorrect) {
      const points = 10 * (1 + combo * 0.5)
      setScore((s) => s + Math.round(points))
      setCombo((c) => c + 1)
      setFeedback({ text: `+${Math.round(points)}`, positive: true })
    } else {
      setScore((s) => Math.max(0, s - 5))
      setCombo(0)
      setFeedback({ text: '-5', positive: false })
    }
    setTimeout(() => setFeedback(null), 500)
    nextItem()
  }

  if (gameOver) return <p className="text-center text-lg font-bold text-emerald">Game Over! Score: {score}</p>

  return (
    <div className="text-center">
      <div className="flex justify-between mb-6 text-sm font-semibold">
        <span className="flex items-center gap-1"><Trophy className="w-4 h-4" /> {score} pts</span>
        <span className="flex items-center gap-1"><Timer className="w-4 h-4" /> {timeLeft}s</span>
        <span className="flex items-center gap-1"><Zap className="w-4 h-4" /> x{combo + 1} combo</span>
      </div>
      <AnimatePresence mode="wait">
        <motion.div key={current.name} initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }} className="text-6xl mb-2">{current.emoji}</motion.div>
      </AnimatePresence>
      <p className="font-bold text-lg mb-6">{current.name}</p>
      {feedback && (
        <motion.p initial={{ opacity: 1, y: 0 }} animate={{ opacity: 0, y: -30 }} className={`text-xl font-bold mb-4 ${feedback.positive ? 'text-emerald' : 'text-red-500'}`}>
          {feedback.text}
        </motion.p>
      )}
      <div className="grid grid-cols-2 gap-3">
        {bins.map((bin) => (
          <button key={bin.id} onClick={() => sort(bin.id)} className={`${bin.color} text-white p-4 rounded-xl font-medium hover:opacity-90 transition-opacity`}>
            {bin.label}
          </button>
        ))}
      </div>
    </div>
  )
}

function CarbonBalanceGame({ onComplete }: { onComplete: (score: number) => void }) {
  const [balance, setBalance] = useState(50)
  const [moves, setMoves] = useState(0)
  const [won, setWon] = useState(false)

  const act = (impact: number) => {
    const newBalance = Math.max(0, Math.min(100, balance + impact))
    setBalance(newBalance)
    setMoves((m) => m + 1)
    if (newBalance <= 5) {
      setWon(true)
      onComplete(100 - moves * 5)
    }
  }

  if (won) return <p className="text-center text-lg font-bold text-emerald">🎉 Net Zero Achieved in {moves} moves!</p>

  return (
    <div>
      <div className="mb-6">
        <div className="flex justify-between text-sm mb-2">
          <span>Carbon Balance</span>
          <span className="font-bold">{balance}% → Goal: 0%</span>
        </div>
        <div className="h-4 rounded-full bg-red-200 overflow-hidden">
          <motion.div className="h-full bg-gradient-to-r from-red-500 to-emerald" animate={{ width: `${balance}%` }} transition={{ duration: 0.5 }} />
        </div>
      </div>
      <div className="grid grid-cols-2 gap-3">
        {balanceActions.map((action) => (
          <button key={action.name} onClick={() => act(action.impact)} className="p-4 rounded-xl bg-mint/20 hover:bg-mint/40 transition-colors text-left">
            <span className="text-2xl">{action.emoji}</span>
            <p className="font-medium text-sm mt-1">{action.name}</p>
            <p className={`text-xs ${action.impact > 0 ? 'text-red-500' : 'text-emerald'}`}>{action.impact > 0 ? '+' : ''}{action.impact} CO₂</p>
          </button>
        ))}
      </div>
    </div>
  )
}

function QuizGame({ onComplete }: { onComplete: (score: number) => void }) {
  const [qIndex, setQIndex] = useState(0)
  const [score, setScore] = useState(0)
  const [selected, setSelected] = useState<number | null>(null)
  const [done, setDone] = useState(false)
  const q = quizQuestions[qIndex]

  const answer = (idx: number) => {
    if (selected !== null) return
    setSelected(idx)
    const correct = idx === q.answer
    if (correct) setScore((s) => s + (q.difficulty === 'Easy' ? 10 : q.difficulty === 'Medium' ? 20 : 30))
    setTimeout(() => {
      if (qIndex < quizQuestions.length - 1) {
        setQIndex((i) => i + 1)
        setSelected(null)
      } else {
        setDone(true)
        onComplete(score + (correct ? (q.difficulty === 'Easy' ? 10 : q.difficulty === 'Medium' ? 20 : 30) : 0))
      }
    }, 1000)
  }

  if (done) return <p className="text-center text-lg font-bold text-emerald">Quiz Complete! Score: {score}</p>

  return (
    <div>
      <div className="flex justify-between mb-4">
        <Badge variant="emerald">{q.difficulty}</Badge>
        <span className="text-sm">Question {qIndex + 1}/{quizQuestions.length}</span>
      </div>
      <p className="font-bold text-lg mb-6">{q.q}</p>
      <div className="space-y-3">
        {q.options.map((opt, i) => (
          <button key={opt} onClick={() => answer(i)} disabled={selected !== null}
            className={`w-full p-4 rounded-xl text-left transition-colors ${
              selected === i ? (i === q.answer ? 'bg-emerald text-white' : 'bg-red-500 text-white') :
              selected !== null && i === q.answer ? 'bg-emerald/30' : 'bg-mint/20 hover:bg-mint/40'
            }`}>
            {opt}
          </button>
        ))}
      </div>
    </div>
  )
}

export default function GreenArcade() {
  const [tab, setTab] = useState<GameTab>('sort')
  const [showReward, setShowReward] = useState(false)
  const [lastScore, setLastScore] = useState(0)
  const { addXP, addCoins, addBadge } = useApp()
  const navigate = useNavigate()

  const handleRewardClose = () => {
    setShowReward(false)
    navigate('/')
  }

  const handleComplete = (score: number) => {
    setLastScore(score)
    addXP(Math.round(score / 2))
    addCoins(Math.round(score / 5))
    if (score >= 50) addBadge('Carbon Saver')
    setTimeout(() => setShowReward(true), 500)
  }

  const games = [
    { id: 'sort' as const, title: 'Eco Sort', desc: 'Sort items into the right bins' },
    { id: 'balance' as const, title: 'Carbon Balance', desc: 'Reach net zero emissions' },
    { id: 'quiz' as const, title: 'Climate Quiz', desc: 'Test your climate knowledge' },
  ]

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12">
      <PageHeader title="Green Arcade" subtitle="Learn sustainability through fun mini-games" />

      <div className="flex gap-3 mb-8 overflow-x-auto">
        {games.map((g) => (
          <button key={g.id} onClick={() => setTab(g.id)}
            className={`flex items-center gap-2 px-5 py-3 rounded-xl font-medium whitespace-nowrap transition-colors ${tab === g.id ? 'bg-emerald text-white' : 'bg-mint/20 hover:bg-mint/40'}`}>
            <Gamepad2 className="w-4 h-4" /> {g.title}
          </button>
        ))}
      </div>

      <GlassCard>
        <h3 className="text-xl font-bold mb-2 text-forest dark:text-mint">{games.find((g) => g.id === tab)?.title}</h3>
        <p className="text-sm text-gray-500 mb-6">{games.find((g) => g.id === tab)?.desc}</p>
        {tab === 'sort' && <EcoSortGame key="sort" onComplete={handleComplete} />}
        {tab === 'balance' && <CarbonBalanceGame key="balance" onComplete={handleComplete} />}
        {tab === 'quiz' && <QuizGame key="quiz" onComplete={handleComplete} />}
      </GlassCard>

      <Modal open={showReward} onClose={handleRewardClose} title="🏆 Reward Unlocked!">
        <div className="text-center space-y-4">
          <p className="text-4xl">🌿</p>
          <Badge variant="gold">Carbon Saver Badge</Badge>
          <p className="text-sm">Score: {lastScore} points</p>
          <p className="text-sm text-gray-500">+{Math.round(lastScore / 2)} XP • +{Math.round(lastScore / 5)} Carbon Coins</p>
          <p className="text-sm">Great job learning about sustainability!</p>
        </div>
      </Modal>
    </div>
  )
}
