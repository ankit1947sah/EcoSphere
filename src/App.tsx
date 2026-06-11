import { lazy, Suspense } from 'react'
import { Routes, Route } from 'react-router-dom'
import { Layout } from './components/layout/Layout'

const Home = lazy(() => import('./pages/Home'))
const Calculator = lazy(() => import('./pages/Calculator'))
const AIAssistant = lazy(() => import('./pages/AIAssistant'))
const GreenArcade = lazy(() => import('./pages/GreenArcade'))
const ClimateAction = lazy(() => import('./pages/ClimateAction'))
const Analytics = lazy(() => import('./pages/Analytics'))
const Community = lazy(() => import('./pages/Community'))
const WasteRecognition = lazy(() => import('./pages/WasteRecognition'))
const ClimateSimulator = lazy(() => import('./pages/ClimateSimulator'))
const Admin = lazy(() => import('./pages/Admin'))

function Loading() {
  return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <div className="text-center">
        <div className="w-12 h-12 border-4 border-emerald border-t-transparent rounded-full animate-spin mx-auto mb-4" />
        <p className="text-emerald font-medium">Loading EcoSphere...</p>
      </div>
    </div>
  )
}

export default function App() {
  return (
    <Layout>
      <Suspense fallback={<Loading />}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/calculator" element={<Calculator />} />
          <Route path="/assistant" element={<AIAssistant />} />
          <Route path="/arcade" element={<GreenArcade />} />
          <Route path="/learn" element={<ClimateAction />} />
          <Route path="/analytics" element={<Analytics />} />
          <Route path="/community" element={<Community />} />
          <Route path="/waste" element={<WasteRecognition />} />
          <Route path="/simulator" element={<ClimateSimulator />} />
          <Route path="/admin" element={<Admin />} />
        </Routes>
      </Suspense>
    </Layout>
  )
}
