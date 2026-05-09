import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

const modules = [
  {
    path: '/study',
    icon: '📚',
    title: '学习记录',
    desc: '错题积累 · 真题分类 · 学习计划',
    color: 'from-amber-100 to-orange-100',
  },
  {
    path: '/love',
    icon: '💕',
    title: '恋爱记录',
    desc: '恋爱计时 · 照片墙 · 我们的点滴',
    color: 'from-rose-100 to-pink-100',
  },
  {
    path: '/showcase',
    icon: '✨',
    title: '成果展示',
    desc: 'App 作品 · 项目展示',
    color: 'from-purple-100 to-violet-100',
  },
]

export default function Home() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-16 md:py-24">
      {/* Hero */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center mb-16"
      >
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          <span className="text-gradient">Sissy's home</span>
        </h1>
        <p className="text-text-secondary text-lg">记录考研日常 · 珍藏恋爱时光 · 展示我们的成果</p>
      </motion.div>

      {/* Module cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {modules.map((mod, i) => (
          <motion.div
            key={mod.path}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 + i * 0.15 }}
          >
            <Link
              to={mod.path}
              className={`block p-8 rounded-2xl bg-gradient-to-br ${mod.color} card-hover no-underline text-center`}
            >
              <div className="text-5xl mb-4">{mod.icon}</div>
              <h2 className="text-xl font-semibold text-text-primary mb-2">{mod.title}</h2>
              <p className="text-text-secondary text-sm">{mod.desc}</p>
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
