import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown, Download, BookOpen, Zap, Recycle, Leaf, Cpu } from 'lucide-react'
import { GlassCard, PageHeader, Button } from '../components/ui'
import jsPDF from 'jspdf'

const topics = [
  {
    id: 'climate',
    icon: Leaf,
    title: 'Climate Change',
    content: 'Climate change refers to long-term shifts in temperatures and weather patterns. Since the 1800s, human activities have been the main driver, primarily due to burning fossil fuels which generates greenhouse gas emissions.',
    facts: ['Global temperatures have risen 1.1°C since pre-industrial times', 'Arctic ice is melting at 13% per decade', 'Sea levels are rising 3.3mm per year'],
  },
  {
    id: 'renewable',
    icon: Zap,
    title: 'Renewable Energy',
    content: 'Renewable energy comes from natural sources that are constantly replenished. Solar, wind, hydro, and geothermal power produce electricity with minimal environmental impact compared to fossil fuels.',
    facts: ['Solar capacity grew 22% in 2024', 'Wind power could supply 35% of global electricity by 2050', 'Renewables are now cheaper than coal in most countries'],
  },
  {
    id: 'recycling',
    icon: Recycle,
    title: 'Recycling',
    content: 'Recycling converts waste materials into new products, reducing the need for raw materials and energy. Proper sorting and recycling can significantly reduce landfill waste and carbon emissions.',
    facts: ['Recycling aluminum saves 95% of energy vs new production', 'Only 9% of plastic ever made has been recycled', 'Paper can be recycled 5-7 times before fibers break down'],
  },
  {
    id: 'tech',
    icon: Cpu,
    title: 'Green Technology',
    content: 'Green technology encompasses innovations designed to reduce environmental impact. From electric vehicles to smart grids, technology is enabling the transition to a sustainable economy.',
    facts: ['EV sales grew 40% globally in 2024', 'Smart thermostats can reduce energy use by 15%', 'Green building materials market worth $500B by 2030'],
  },
  {
    id: 'lifestyle',
    icon: BookOpen,
    title: 'Sustainable Lifestyle',
    content: 'A sustainable lifestyle means making choices that reduce your environmental impact. Small daily changes in consumption, transport, and diet can collectively make a massive difference.',
    facts: ['Plant-based diets can reduce food emissions by 50%', 'Walking 2km instead of driving saves 0.4kg CO₂', 'Reducing food waste could cut emissions by 8%'],
  },
]

const downloads = [
  { title: 'Eco Guide', desc: 'Complete guide to sustainable living', pages: 12 },
  { title: 'Sustainability Checklist', desc: 'Daily, weekly, and monthly eco tasks', pages: 4 },
  { title: 'Carbon Reduction Handbook', desc: 'Step-by-step emission reduction plan', pages: 20 },
]

export default function ClimateAction() {
  const [openTopic, setOpenTopic] = useState<string | null>('climate')

  const downloadPDF = (title: string) => {
    const doc = new jsPDF()
    doc.setFontSize(20)
    doc.text(`EcoSphere AI — ${title}`, 20, 20)
    doc.setFontSize(12)
    doc.text('Downloaded from EcoSphere AI Climate Action Center', 20, 35)
    doc.text('Visit ecosphere.ai for more resources', 20, 45)
    const topic = topics.find((t) => title.includes(t.title.split(' ')[0])) || topics[0]
    doc.text(topic.content, 20, 60, { maxWidth: 170 })
    let y = 90
    topic.facts.forEach((fact) => {
      doc.text(`• ${fact}`, 25, y)
      y += 10
    })
    doc.save(`ecosphere-${title.toLowerCase().replace(/\s/g, '-')}.pdf`)
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12">
      <PageHeader title="Climate Action Center" subtitle="Educational resources to understand and fight climate change" />

      <section className="mb-16" aria-labelledby="topics">
        <h2 id="topics" className="text-2xl font-bold mb-6 text-forest dark:text-mint">Learn & Explore</h2>
        <div className="space-y-3">
          {topics.map((topic) => (
            <GlassCard key={topic.id} hover={false} className="!p-0 overflow-hidden">
              <button
                onClick={() => setOpenTopic(openTopic === topic.id ? null : topic.id)}
                className="w-full flex items-center justify-between p-6 text-left"
                aria-expanded={openTopic === topic.id}
              >
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-emerald/10 flex items-center justify-center">
                    <topic.icon className="w-5 h-5 text-emerald" />
                  </div>
                  <span className="font-bold text-forest dark:text-mint">{topic.title}</span>
                </div>
                <ChevronDown className={`w-5 h-5 transition-transform ${openTopic === topic.id ? 'rotate-180' : ''}`} />
              </button>
              <AnimatePresence>
                {openTopic === topic.id && (
                  <motion.div initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }} className="overflow-hidden">
                    <div className="px-6 pb-6 border-t border-emerald/10 pt-4">
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">{topic.content}</p>
                      <div className="grid sm:grid-cols-3 gap-3">
                        {topic.facts.map((fact) => (
                          <div key={fact} className="p-3 rounded-xl bg-mint/20 text-xs">{fact}</div>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </GlassCard>
          ))}
        </div>
      </section>

      <section aria-labelledby="downloads">
        <h2 id="downloads" className="text-2xl font-bold mb-6 text-forest dark:text-mint">Download Center</h2>
        <div className="grid md:grid-cols-3 gap-4">
          {downloads.map((dl) => (
            <GlassCard key={dl.title}>
              <BookOpen className="w-8 h-8 text-emerald mb-3" />
              <h3 className="font-bold mb-1 text-forest dark:text-mint">{dl.title}</h3>
              <p className="text-sm text-gray-500 mb-4">{dl.desc}</p>
              <p className="text-xs text-gray-400 mb-4">{dl.pages} pages • PDF</p>
              <Button variant="secondary" onClick={() => downloadPDF(dl.title)} className="w-full text-sm">
                <Download className="w-4 h-4 inline mr-2" /> Download
              </Button>
            </GlassCard>
          ))}
        </div>
      </section>
    </div>
  )
}
