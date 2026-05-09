import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

const STORAGE_KEY = 'profile-tags'
const DEFAULT_TAGS = [
  { label: 'Student', icon: '🎓' },
  { label: 'Female', icon: '🌸' },
  { label: 'Stationary Lover', icon: '💕' },
  { label: 'Developer', icon: '💻' },
  { label: 'Zhejiang', icon: '📍' },
  { label: 'Lifelong Learner', icon: '📖' },
]

interface Tag {
  label: string
  icon: string
}

const modules = [
  { path: '/study', icon: '📚', title: '学习记录', desc: '错题积累 · 真题分类 · 学习计划', color: 'from-amber-100 to-orange-100' },
  { path: '/love', icon: '💕', title: '恋爱记录', desc: '恋爱计时 · 照片墙 · 我们的点滴', color: 'from-rose-100 to-pink-100' },
  { path: '/showcase', icon: '✨', title: '成果展示', desc: 'GitHub 仓库 · 项目展示', color: 'from-purple-100 to-violet-100' },
]

export default function Home() {
  const [tags, setTags] = useState<Tag[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      return saved ? JSON.parse(saved) : DEFAULT_TAGS
    } catch { return DEFAULT_TAGS }
  })
  const [editingIndex, setEditingIndex] = useState<number | null>(null)
  const [editIcon, setEditIcon] = useState('')
  const [editLabel, setEditLabel] = useState('')
  const [adding, setAdding] = useState(false)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tags))
  }, [tags])

  const startEdit = (i: number) => {
    setEditingIndex(i)
    setEditIcon(tags[i].icon)
    setEditLabel(tags[i].label)
  }

  const saveEdit = () => {
    if (editingIndex === null || !editLabel.trim()) return
    setTags((prev) => prev.map((t, i) => (i === editingIndex ? { icon: editIcon || '🏷️', label: editLabel.trim() } : t)))
    setEditingIndex(null)
  }

  const deleteTag = (i: number) => {
    setTags((prev) => prev.filter((_, idx) => idx !== i))
  }

  const addTag = () => {
    if (!editLabel.trim()) return
    setTags((prev) => [...prev, { icon: editIcon || '🏷️', label: editLabel.trim() }])
    setEditIcon('')
    setEditLabel('')
    setAdding(false)
  }

  const cancelEdit = () => {
    setEditingIndex(null)
    setAdding(false)
    setEditIcon('')
    setEditLabel('')
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-16 md:py-24">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center mb-16"
      >
        <div className="inline-flex items-center justify-center w-24 h-24 md:w-28 md:h-28 rounded-full bg-gradient-to-br from-rose-light via-rose-primary to-purple-200 mb-6 shadow-lg shadow-rose-primary/20">
          <span className="text-4xl md:text-5xl">👧</span>
        </div>

        <h1 className="text-4xl md:text-5xl font-bold mb-3">
          <span className="text-gradient">Sissy's home</span>
        </h1>

        <p className="text-text-secondary text-lg mb-6">
          记录考研日常 · 珍藏恋爱时光 · 展示我们的成果
        </p>

        {/* Editable tags */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="flex flex-wrap justify-center gap-2.5"
        >
          {tags.map((tag, i) => (
            <div key={i} className="relative group">
              {editingIndex === i ? (
                <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full glass border border-rose-dark">
                  <input
                    value={editIcon}
                    onChange={(e) => setEditIcon(e.target.value)}
                    className="w-8 text-center text-sm bg-transparent outline-none"
                    placeholder="🎓"
                  />
                  <input
                    value={editLabel}
                    onChange={(e) => setEditLabel(e.target.value)}
                    className="w-24 text-sm bg-transparent outline-none text-text-primary"
                    autoFocus
                    onKeyDown={(e) => e.key === 'Enter' && saveEdit()}
                  />
                  <button onClick={saveEdit} className="text-emerald-500 text-xs hover:text-emerald-600">✓</button>
                  <button onClick={cancelEdit} className="text-gray-400 text-xs hover:text-gray-500">✕</button>
                </div>
              ) : (
                <span
                  onClick={() => startEdit(i)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full glass text-sm font-medium text-text-primary card-hover cursor-pointer select-none"
                  title="点击编辑"
                >
                  <span>{tag.icon}</span>
                  {tag.label}
                  <button
                    onClick={(e) => { e.stopPropagation(); deleteTag(i) }}
                    className="ml-0.5 text-gray-300 hover:text-red-400 text-xs leading-none opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    ✕
                  </button>
                </span>
              )}
            </div>
          ))}

          {/* Add new tag */}
          {adding ? (
            <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full glass border border-rose-dark">
              <input
                value={editIcon}
                onChange={(e) => setEditIcon(e.target.value)}
                className="w-8 text-center text-sm bg-transparent outline-none"
                placeholder="🏷️"
              />
              <input
                value={editLabel}
                onChange={(e) => setEditLabel(e.target.value)}
                className="w-24 text-sm bg-transparent outline-none text-text-primary"
                placeholder="新标签"
                autoFocus
                onKeyDown={(e) => e.key === 'Enter' && addTag()}
              />
              <button onClick={addTag} className="text-emerald-500 text-xs hover:text-emerald-600">✓</button>
              <button onClick={cancelEdit} className="text-gray-400 text-xs hover:text-gray-500">✕</button>
            </div>
          ) : (
            <button
              onClick={() => { setAdding(true); setEditLabel(''); setEditIcon('🏷️') }}
              className="inline-flex items-center gap-1 px-3 py-2 rounded-full border border-dashed border-rose-primary/40 text-rose-primary/60 hover:border-rose-dark hover:text-rose-dark text-sm transition-colors"
            >
              + 添加
            </button>
          )}
        </motion.div>

        <div className="mt-10 flex items-center justify-center gap-4">
          <div className="h-px flex-1 max-w-24 bg-gradient-to-r from-transparent to-rose-light/50" />
          <span className="text-rose-primary text-xs">✦</span>
          <div className="h-px flex-1 max-w-24 bg-gradient-to-l from-transparent to-rose-light/50" />
        </div>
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
