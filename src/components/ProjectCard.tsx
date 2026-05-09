import { motion } from 'framer-motion'

interface ProjectCardProps {
  name: string
  owner: 'me' | 'partner'
  description: string
  language: string
  topics: string[]
  html_url: string
  stars: number
  forks: number
  index: number
}

const langColors: Record<string, string> = {
  TypeScript: 'bg-blue-100 text-blue-700',
  JavaScript: 'bg-yellow-100 text-yellow-700',
  Python: 'bg-green-100 text-green-700',
  Swift: 'bg-orange-100 text-orange-700',
  Kotlin: 'bg-purple-100 text-purple-700',
  Java: 'bg-red-100 text-red-700',
  Dart: 'bg-cyan-100 text-cyan-700',
  HTML: 'bg-orange-100 text-orange-700',
  CSS: 'bg-pink-100 text-pink-700',
  Shell: 'bg-gray-100 text-gray-700',
  Go: 'bg-teal-100 text-teal-700',
  Rust: 'bg-amber-100 text-amber-700',
  Ruby: 'bg-red-100 text-red-700',
  C: 'bg-indigo-100 text-indigo-700',
  'C++': 'bg-violet-100 text-violet-700',
  'C#': 'bg-emerald-100 text-emerald-700',
  'Jupyter Notebook': 'bg-orange-100 text-orange-700',
}

export default function ProjectCard({ name, owner, description, language, topics, html_url, stars, forks, index }: ProjectCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-30px' }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -6, rotateX: 3, rotateY: -1 }}
      className="group"
    >
      <a
        href={html_url}
        target="_blank"
        rel="noopener noreferrer"
        className="block relative rounded-2xl overflow-hidden transition-all duration-500 no-underline"
        style={{ transformStyle: 'preserve-3d' }}
      >
        {/* Glass background */}
        <div className="absolute inset-0 bg-gradient-to-br from-white/70 via-white/40 to-rose-light/30 backdrop-blur-md" />

        {/* Gradient border on hover */}
        <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-rose-primary via-purple-300 to-pink-300 opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10 blur-[1px]" />
        <div className="absolute inset-[1px] rounded-2xl bg-white/90 -z-10" />

        <div className="relative p-6">
          {/* Owner badge & stars */}
          <div className="flex items-center justify-between mb-3">
            <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${
              owner === 'me' ? 'bg-rose-light text-rose-dark' : 'bg-purple-100 text-purple-600'
            }`}>
              {owner === 'me' ? '🌸 我的' : '🌟 男朋友的'}
            </span>
            <div className="flex items-center gap-3 text-xs text-text-secondary">
              <span className="flex items-center gap-1">⭐ {stars}</span>
              {forks > 0 && <span className="flex items-center gap-1">🔀 {forks}</span>}
            </div>
          </div>

          {/* Repo name */}
          <h3 className="text-xl font-bold text-text-primary mb-2 group-hover:text-rose-dark transition-colors">
            📦 {name}
          </h3>

          {/* Description */}
          <p className="text-text-secondary text-sm leading-relaxed mb-4 line-clamp-2">
            {description || '暂无描述'}
          </p>

          {/* Language & topics */}
          <div className="flex flex-wrap gap-1.5">
            {language && (
              <span className={`px-2 py-0.5 rounded text-xs font-medium ${langColors[language] || 'bg-gray-100 text-gray-600'}`}>
                {language}
              </span>
            )}
            {topics.slice(0, 4).map((t) => (
              <span key={t} className="px-2 py-0.5 rounded text-xs bg-gray-100 text-gray-500">
                {t}
              </span>
            ))}
          </div>
        </div>
      </a>
    </motion.div>
  )
}
