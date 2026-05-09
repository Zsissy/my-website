import { useState } from 'react'
import { motion } from 'framer-motion'
import { useData } from '../hooks/useData'
import ProjectCard from '../components/ProjectCard'
import AnimatedSection from '../components/AnimatedSection'

interface Project {
  id: number
  name: string
  type: string
  owner: string
  description: string
  tech: string[]
  image: string
  links: Record<string, string>
}

const filters = [
  { key: 'all', label: '全部', icon: '✨' },
  { key: 'me', label: '我的作品', icon: '🌸' },
  { key: 'partner', label: '男朋友的作品', icon: '🌟' },
]

export default function Showcase() {
  const [filter, setFilter] = useState('all')
  const projects = useData<Project[]>('/my-website/data/showcase/projects.json')

  const filtered = projects.data?.filter((p) => {
    if (filter === 'all') return true
    if (filter === 'me') return p.owner === 'me'
    if (filter === 'partner') return p.owner === 'partner'
    return true
  })

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      {/* Hero */}
      <AnimatedSection className="text-center mb-12">
        <h1 className="text-3xl md:text-4xl font-bold mb-4">
          <span className="text-gradient">✨ 成果展示</span>
        </h1>
        <p className="text-text-secondary text-lg">记录我们打造的产品与项目</p>
      </AnimatedSection>

      {/* Filter tabs */}
      <AnimatedSection className="flex justify-center gap-3 mb-10">
        {filters.map((f) => (
          <button
            key={f.key}
            onClick={() => setFilter(f.key)}
            className={`px-6 py-3 rounded-2xl font-medium transition-all duration-300 ${
              filter === f.key
                ? 'bg-gradient-to-r from-rose-primary to-rose-dark text-white shadow-lg shadow-rose-primary/25'
                : 'glass text-text-secondary hover:shadow-md'
            }`}
          >
            <span className="mr-1.5">{f.icon}</span>
            {f.label}
          </button>
        ))}
      </AnimatedSection>

      {/* Project grid */}
      {projects.loading ? (
        <div className="text-center text-text-secondary py-16">加载中...</div>
      ) : (
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {filtered?.map((p, i) => (
            <ProjectCard key={p.id} {...p} index={i} />
          ))}
        </motion.div>
      )}

      {/* Decorative section */}
      <AnimatedSection className="mt-20 text-center glass rounded-3xl p-10">
        <div className="text-4xl md:text-5xl mb-4">🚀</div>
        <h2 className="text-2xl font-bold text-gradient mb-3">更多项目正在路上</h2>
        <p className="text-text-secondary">
          我们一起成长，一起创造。每一个项目都是我们的心血，未完待续...
        </p>
      </AnimatedSection>
    </div>
  )
}
