import { motion } from 'framer-motion'

interface ProjectCardProps {
  name: string
  type: string
  owner: string
  description: string
  tech: string[]
  image?: string
  links?: Record<string, string>
  index: number
}

const techColors: Record<string, string> = {
  SwiftUI: 'bg-orange-100 text-orange-700',
  'Core Data': 'bg-blue-100 text-blue-700',
  'React Native': 'bg-cyan-100 text-cyan-700',
  Expo: 'bg-gray-100 text-gray-700',
  Flutter: 'bg-sky-100 text-sky-700',
  Dart: 'bg-indigo-100 text-indigo-700',
  Python: 'bg-yellow-100 text-yellow-700',
  Flask: 'bg-teal-100 text-teal-700',
  SQLite: 'bg-green-100 text-green-700',
}

const typeConfig: Record<string, { label: string; icon: string }> = {
  app: { label: '📱 App', icon: '📱' },
  project: { label: '💻 项目', icon: '💻' },
}

export default function ProjectCard({ name, type, owner, description, tech, image, links, index }: ProjectCardProps) {
  const ti = typeConfig[type] || { label: type, icon: '📦' }

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-30px' }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -6, rotateX: 3, rotateY: -1 }}
      className="group perspective-1000"
    >
      <div className="relative rounded-2xl overflow-hidden transition-all duration-500" style={{ transformStyle: 'preserve-3d' }}>
        {/* Glass background */}
        <div className="absolute inset-0 bg-gradient-to-br from-white/70 via-white/40 to-rose-light/30 backdrop-blur-md" />

        {/* Gradient border */}
        <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-rose-primary via-purple-300 to-pink-300 opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10 blur-[1px]" />
        <div className="absolute inset-[1px] rounded-2xl bg-white/90 -z-10" />

        <div className="relative p-6">
          {/* Owner badge */}
          <div className="flex items-center justify-between mb-3">
            <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${owner === 'me' ? 'bg-rose-light text-rose-dark' : 'bg-purple-100 text-purple-600'}`}>
              {owner === 'me' ? '🌸 我的' : '🌟 男朋友的'}
            </span>
            <span className="text-xs text-text-secondary">{ti.icon} {ti.label}</span>
          </div>

          {/* Image placeholder */}
          {image ? (
            <img src={image} alt={name} className="w-full h-40 object-cover rounded-xl mb-4" />
          ) : (
            <div className="w-full h-40 rounded-xl mb-4 flex items-center justify-center bg-gradient-to-br from-rose-light/50 via-purple-100/50 to-pink-100/50">
              <span className="text-5xl">{ti.icon}</span>
            </div>
          )}

          {/* Content */}
          <h3 className="text-xl font-bold text-text-primary mb-2 group-hover:text-rose-dark transition-colors">{name}</h3>
          <p className="text-text-secondary text-sm leading-relaxed mb-4">{description}</p>

          {/* Tech stack */}
          <div className="flex flex-wrap gap-1.5 mb-4">
            {tech.map((t) => (
              <span key={t} className={`px-2 py-0.5 rounded text-xs ${techColors[t] || 'bg-gray-100 text-gray-600'}`}>
                {t}
              </span>
            ))}
          </div>

          {/* Links */}
          {links && Object.keys(links).length > 0 && (
            <div className="flex gap-3">
              {links.github && (
                <a
                  href={links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm text-text-secondary hover:text-rose-dark transition-colors no-underline"
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 21.795 24 17.295 24 12c0-6.63-5.37-12-12-12z"/>
                  </svg>
                  GitHub
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </motion.div>
  )
}
