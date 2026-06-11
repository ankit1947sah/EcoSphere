import { Link, useLocation } from 'react-router-dom'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Leaf, Menu, X, Sun, Moon, Contrast, Volume2,
  Calculator, MessageCircle, Gamepad2, BookOpen, BarChart3,
  Users, Camera, Globe, Shield, Home,
} from 'lucide-react'
import { useApp } from '../../context/AppContext'
import { cn } from '../../utils/cn'

const navItems = [
  { path: '/', label: 'Eco Hub', icon: Home },
  { path: '/calculator', label: 'Calculator', icon: Calculator },
  { path: '/assistant', label: 'AI Coach', icon: MessageCircle },
  { path: '/arcade', label: 'Green Arcade', icon: Gamepad2 },
  { path: '/learn', label: 'Learn', icon: BookOpen },
  { path: '/analytics', label: 'Analytics', icon: BarChart3 },
  { path: '/community', label: 'Community', icon: Users },
  { path: '/waste', label: 'Waste AI', icon: Camera },
  { path: '/simulator', label: 'Simulator', icon: Globe },
  { path: '/admin', label: 'Admin', icon: Shield },
]

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const location = useLocation()
  const { darkMode, toggleDarkMode, toggleHighContrast, xp, level, carbonCoins } = useApp()

  const speak = (text: string) => {
    if ('speechSynthesis' in window) {
      const utter = new SpeechSynthesisUtterance(text)
      utter.rate = 0.9
      speechSynthesis.speak(utter)
    }
  }

  return (
    <header className="sticky top-0 z-40 glass border-b border-white/20" role="banner">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-2 group" aria-label="EcoSphere AI Home">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-forest to-emerald flex items-center justify-center group-hover:scale-110 transition-transform">
              <Leaf className="w-6 h-6 text-white" />
            </div>
            <div>
              <span className="font-bold text-lg text-forest dark:text-mint font-[Poppins]">EcoSphere AI</span>
              <p className="text-[10px] text-emerald -mt-1">Trace. Reduce. Restore.</p>
            </div>
          </Link>

          <nav className="hidden lg:flex items-center gap-1" role="navigation" aria-label="Main navigation">
            {navItems.slice(0, 6).map(({ path, label }) => (
              <Link
                key={path}
                to={path}
                className={cn(
                  'px-3 py-2 rounded-lg text-sm font-medium transition-colors',
                  location.pathname === path
                    ? 'bg-emerald/20 text-emerald'
                    : 'text-gray-600 dark:text-gray-300 hover:bg-mint/30'
                )}
              >
                {label}
              </Link>
            ))}
            <div className="relative group">
              <button className="px-3 py-2 rounded-lg text-sm font-medium text-gray-600 dark:text-gray-300 hover:bg-mint/30">
                More ▾
              </button>
              <div className="absolute right-0 top-full pt-1 hidden group-hover:block group-focus-within:block">
                <div className="glass-card rounded-xl p-2 min-w-[160px] shadow-xl">
                  {navItems.slice(6).map(({ path, label, icon: Icon }) => (
                    <Link key={path} to={path} className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm hover:bg-mint/30">
                      <Icon className="w-4 h-4" /> {label}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </nav>

          <div className="flex items-center gap-2">
            <div className="hidden sm:flex items-center gap-3 mr-2 text-xs">
              <span className="px-2 py-1 rounded-full bg-mint/50 text-forest font-semibold">Lv.{level}</span>
              <span className="text-emerald font-semibold">{xp} XP</span>
              <span className="text-clay font-semibold">🪙 {carbonCoins}</span>
            </div>

            <button onClick={toggleDarkMode} className="p-2 rounded-lg hover:bg-mint/30 transition-colors" aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}>
              {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
            <button onClick={toggleHighContrast} className="p-2 rounded-lg hover:bg-mint/30 transition-colors" aria-label="Toggle high contrast">
              <Contrast className="w-5 h-5" />
            </button>
            <button onClick={() => speak('Welcome to EcoSphere AI. Trace, Reduce, Restore.')} className="p-2 rounded-lg hover:bg-mint/30 transition-colors hidden sm:block" aria-label="Voice guidance">
              <Volume2 className="w-5 h-5" />
            </button>
            <button className="lg:hidden p-2 rounded-lg hover:bg-mint/30" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Toggle menu" aria-expanded={mobileOpen}>
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="lg:hidden border-t border-white/20 overflow-hidden"
            role="navigation"
            aria-label="Mobile navigation"
          >
            <div className="px-4 py-4 space-y-1">
              {navItems.map(({ path, label, icon: Icon }) => (
                <Link
                  key={path}
                  to={path}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    'flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium',
                    location.pathname === path ? 'bg-emerald/20 text-emerald' : 'hover:bg-mint/30'
                  )}
                >
                  <Icon className="w-5 h-5" /> {label}
                </Link>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}

export function Footer() {
  return (
    <footer className="border-t border-emerald/10 bg-forest/5 dark:bg-black/20 mt-auto" role="contentinfo">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Leaf className="w-6 h-6 text-emerald" />
              <span className="font-bold text-forest dark:text-mint">EcoSphere AI</span>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">Trace. Reduce. Restore. Building a sustainable future together.</p>
          </div>
          <div>
            <h4 className="font-semibold mb-3 text-forest dark:text-mint">Platform</h4>
            <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
              <li><Link to="/calculator" className="hover:text-emerald">Carbon Calculator</Link></li>
              <li><Link to="/assistant" className="hover:text-emerald">AI Coach</Link></li>
              <li><Link to="/arcade" className="hover:text-emerald">Green Arcade</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-3 text-forest dark:text-mint">Resources</h4>
            <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
              <li><Link to="/learn" className="hover:text-emerald">Climate Education</Link></li>
              <li><Link to="/analytics" className="hover:text-emerald">Analytics</Link></li>
              <li><Link to="/community" className="hover:text-emerald">Community</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-3 text-forest dark:text-mint">Impact</h4>
            <p className="text-sm text-gray-600 dark:text-gray-400">Join 50,000+ eco warriors making a difference worldwide.</p>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t border-emerald/10 text-center text-sm text-gray-500">
          © 2026 EcoSphere AI. Built for a sustainable future. 🌍
        </div>
      </div>
    </footer>
  )
}

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col gradient-bg dark:gradient-bg">
      <a href="#main-content" className="skip-link">Skip to main content</a>
      <Header />
      <main id="main-content" className="flex-1" role="main">{children}</main>
      <Footer />
    </div>
  )
}
