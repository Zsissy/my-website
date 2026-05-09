import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { useData } from '../hooks/useData'
import LoveCounter from '../components/LoveCounter'
import HeartPhotoWall from '../components/HeartPhotoWall'

interface LoveConfig {
  startDate: string
}

const STORAGE_KEY = 'love-start-date'

const subPages = [
  { path: '/love/notes', icon: '💌', label: '恋爱心语', desc: '每句心语都是爱你的印记' },
  { path: '/love/expenses', icon: '💳', label: '消费日记', desc: '记录我们的小日子' },
  { path: '/love/travel', icon: '✈️', label: '旅行计划', desc: '一起去看世界' },
]

export default function Love() {
  const config = useData<LoveConfig>('/my-website/data/love/config.json')

  const [startDate, setStartDate] = useState(() => {
    return localStorage.getItem(STORAGE_KEY) || config.data?.startDate || '2024-06-01'
  })

  useEffect(() => {
    if (config.data && !localStorage.getItem(STORAGE_KEY)) {
      setStartDate(config.data.startDate)
    }
  }, [config.data])

  const handleDateChange = (date: string) => {
    setStartDate(date)
    localStorage.setItem(STORAGE_KEY, date)
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6 text-center">
        <span className="text-gradient">💕 恋爱记录</span>
      </h1>

      {/* Love counter - compact horizontal */}
      <LoveCounter startDate={startDate} onDateChange={handleDateChange} />

      {/* Heart photo wall */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <h2 className="text-xl font-semibold text-center mb-2 mt-6">
          📸 我们的心形照片墙
        </h2>
        <HeartPhotoWall />
      </motion.div>

      {/* Sub page buttons */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="mt-10"
      >
        <h2 className="text-xl font-semibold text-center mb-6">更多回忆</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {subPages.map((page) => (
            <Link
              key={page.path}
              to={page.path}
              className="glass rounded-2xl p-6 text-center no-underline card-hover"
            >
              <div className="text-4xl mb-3">{page.icon}</div>
              <h3 className="text-lg font-semibold text-text-primary mb-1">{page.label}</h3>
              <p className="text-text-secondary text-sm">{page.desc}</p>
            </Link>
          ))}
        </div>
      </motion.div>
    </div>
  )
}
