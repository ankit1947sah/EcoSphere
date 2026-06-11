import { useState, useRef, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Send, Bot, User, Sparkles } from 'lucide-react'
import { GlassCard, PageHeader } from '../components/ui'
import { simulateChatResponse } from '../utils/simulation'
import type { ChatMessage } from '../types'

const suggestions = [
  'What is a carbon footprint?',
  'How can I reduce my emissions?',
  'Tips for sustainable transport',
  'Create a sustainability plan',
]

export default function AIAssistant() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: '0', role: 'assistant', content: 'Hello! I\'m your EcoSphere AI Sustainability Coach. Ask me anything about carbon footprints, climate science, or sustainable living!', timestamp: new Date() },
  ])
  const [input, setInput] = useState('')
  const [typing, setTyping] = useState(false)
  const bottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const send = (text: string) => {
    if (!text.trim()) return
    const userMsg: ChatMessage = { id: Date.now().toString(), role: 'user', content: text, timestamp: new Date() }
    setMessages((prev) => [...prev, userMsg])
    setInput('')
    setTyping(true)

    setTimeout(() => {
      const response = simulateChatResponse(text)
      setMessages((prev) => [...prev, { id: (Date.now() + 1).toString(), role: 'assistant', content: response, timestamp: new Date() }])
      setTyping(false)
    }, 800 + Math.random() * 700)
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 min-h-screen flex flex-col">
      <PageHeader title="AI Eco Assistant" subtitle="Your personal sustainability coach powered by AI" />

      <GlassCard className="flex-1 min-h-[60vh] flex flex-col overflow-hidden mb-4">
        <div className="flex items-center gap-3 pb-4 border-b border-emerald/10">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-forest to-emerald flex items-center justify-center">
            <Bot className="w-5 h-5 text-white" />
          </div>
          <div>
            <p className="font-semibold text-forest dark:text-mint">EcoSphere Coach</p>
            <p className="text-xs text-emerald">Online • Ready to help</p>
          </div>
        </div>

        <div className="flex-1 min-h-0 overflow-y-auto py-4 space-y-4" role="log" aria-live="polite" aria-label="Chat messages">
          {messages.map((msg) => (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}
            >
              <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${msg.role === 'user' ? 'bg-clay' : 'bg-emerald'}`}>
                {msg.role === 'user' ? <User className="w-4 h-4 text-white" /> : <Sparkles className="w-4 h-4 text-white" />}
              </div>
              <div className={`max-w-[80%] p-4 rounded-2xl text-sm whitespace-pre-line ${msg.role === 'user' ? 'bg-emerald text-white rounded-br-sm' : 'bg-mint/30 dark:bg-forest/30 rounded-bl-sm'}`}>
                {msg.content}
              </div>
            </motion.div>
          ))}
          {typing && (
            <div className="flex gap-3">
              <div className="w-8 h-8 rounded-full bg-emerald flex items-center justify-center"><Bot className="w-4 h-4 text-white" /></div>
              <div className="bg-mint/30 p-4 rounded-2xl rounded-bl-sm">
                <div className="flex gap-1">
                  {[0, 1, 2].map((i) => (
                    <div key={i} className="w-2 h-2 rounded-full bg-emerald animate-bounce" style={{ animationDelay: `${i * 0.15}s` }} />
                  ))}
                </div>
              </div>
            </div>
          )}
          <div ref={bottomRef} />
        </div>

        <div className="flex flex-wrap gap-2 pb-3">
          {suggestions.map((s) => (
            <button key={s} onClick={() => send(s)} className="px-3 py-1.5 rounded-full text-xs bg-mint/30 hover:bg-mint/50 transition-colors text-forest dark:text-mint">
              {s}
            </button>
          ))}
        </div>

        <form onSubmit={(e) => { e.preventDefault(); send(input) }} className="flex gap-3 pt-3 border-t border-emerald/10">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about sustainability..."
            className="flex-1 px-4 py-3 rounded-xl bg-white/50 dark:bg-forest/20 border border-emerald/20 focus:outline-none focus:ring-2 focus:ring-emerald/50"
            aria-label="Chat message input"
          />
          <button type="submit" className="btn-primary px-4" aria-label="Send message">
            <Send className="w-5 h-5" />
          </button>
        </form>
      </GlassCard>
    </div>
  )
}
