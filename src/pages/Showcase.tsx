import { useState, useEffect, useCallback } from 'react'
import { motion } from 'framer-motion'
import ProjectCard from '../components/ProjectCard'
import AnimatedSection from '../components/AnimatedSection'

interface GitHubRepo {
  id: number
  name: string
  description: string | null
  html_url: string
  language: string | null
  topics: string[]
  stargazers_count: number
  forks_count: number
}

interface RepoWithOwner extends GitHubRepo {
  owner: 'me' | 'partner'
}

const MY_USERNAME = 'Zsissy'
const STORAGE_KEY = 'partner-github-username'

const filters = [
  { key: 'all', label: '全部', icon: '✨' },
  { key: 'me', label: '我的作品', icon: '🌸' },
  { key: 'partner', label: '男朋友的作品', icon: '🌟' },
]

async function fetchRepos(username: string): Promise<GitHubRepo[]> {
  const res = await fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=50&type=owner`)
  if (!res.ok) throw new Error(`获取 ${username} 仓库失败 (${res.status})`)
  return res.json()
}

export default function Showcase() {
  const [filter, setFilter] = useState('all')
  const [myRepos, setMyRepos] = useState<GitHubRepo[]>([])
  const [partnerRepos, setPartnerRepos] = useState<GitHubRepo[]>([])
  const [loadingMy, setLoadingMy] = useState(true)
  const [loadingPartner, setLoadingPartner] = useState(false)
  const [partnerInput, setPartnerInput] = useState(() => localStorage.getItem(STORAGE_KEY) || '')
  const [partnerUsername, setPartnerUsername] = useState(() => localStorage.getItem(STORAGE_KEY) || '')
  const [partnerError, setPartnerError] = useState('')

  // Auto-fetch my repos
  useEffect(() => {
    fetchRepos(MY_USERNAME)
      .then(setMyRepos)
      .catch(console.error)
      .finally(() => setLoadingMy(false))
  }, [])

  // Fetch partner repos when username is set
  useEffect(() => {
    if (!partnerUsername) return
    setLoadingPartner(true)
    setPartnerError('')
    fetchRepos(partnerUsername)
      .then(setPartnerRepos)
      .catch((err) => {
        setPartnerError(err.message)
        setPartnerRepos([])
      })
      .finally(() => setLoadingPartner(false))
  }, [partnerUsername])

  const handlePartnerSubmit = useCallback(() => {
    const trimmed = partnerInput.trim()
    if (!trimmed) return
    // Extract username from GitHub URL or use as-is
    const match = trimmed.match(/github\.com\/([^/\s?#]+)/)
    const username = match ? match[1] : trimmed.replace(/^@/, '')
    setPartnerUsername(username)
    setPartnerInput(username)
    localStorage.setItem(STORAGE_KEY, username)
  }, [partnerInput])

  const allRepos: RepoWithOwner[] = [
    ...myRepos.map((r) => ({ ...r, owner: 'me' as const })),
    ...partnerRepos.map((r) => ({ ...r, owner: 'partner' as const })),
  ]

  const filtered = allRepos.filter((r) => {
    if (filter === 'all') return true
    if (filter === 'me') return r.owner === 'me'
    if (filter === 'partner') return r.owner === 'partner'
    return true
  })

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      {/* Hero */}
      <AnimatedSection className="text-center mb-12">
        <h1 className="text-3xl md:text-4xl font-bold mb-4">
          <span className="text-gradient">✨ 成果展示</span>
        </h1>

        {/* Partner GitHub input */}
        <div className="flex items-center justify-center gap-3 mt-4">
          <span className="text-text-secondary text-sm whitespace-nowrap">男朋友地址导入：</span>
          <input
            type="text"
            placeholder="输入 GitHub 用户名或主页链接"
            value={partnerInput}
            onChange={(e) => setPartnerInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handlePartnerSubmit()}
            className="px-4 py-2 rounded-xl border border-rose-light bg-white text-sm text-text-primary outline-none focus:ring-2 focus:ring-rose-primary w-72"
          />
          <button
            onClick={handlePartnerSubmit}
            className="px-5 py-2 rounded-xl bg-rose-dark text-white text-sm font-medium hover:bg-rose-primary transition-colors"
          >
            导入
          </button>
        </div>
        {partnerUsername && !loadingPartner && !partnerError && (
          <p className="text-xs text-text-secondary mt-2">
            已导入 <span className="text-rose-dark font-medium">@{partnerUsername}</span> 的 {partnerRepos.length} 个项目
          </p>
        )}
        {partnerError && (
          <p className="text-xs text-red-500 mt-2">{partnerError}，请检查用户名是否正确</p>
        )}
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
      {(loadingMy || loadingPartner) && (!myRepos.length && !partnerRepos.length) ? (
        <div className="text-center text-text-secondary py-16">
          <div className="animate-spin inline-block w-8 h-8 border-2 border-rose-primary border-t-transparent rounded-full mb-3" />
          <p>正在从 GitHub 获取项目...</p>
        </div>
      ) : (
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filtered.map((repo, i) => (
            <ProjectCard
              key={repo.id}
              name={repo.name}
              owner={repo.owner}
              description={repo.description || ''}
              language={repo.language || ''}
              topics={repo.topics || []}
              html_url={repo.html_url}
              stars={repo.stargazers_count}
              forks={repo.forks_count}
              index={i}
            />
          ))}
          {filtered.length === 0 && !loadingMy && !loadingPartner && (
            <div className="col-span-full text-center text-text-secondary py-12">
              暂无项目，请先导入 GitHub 数据
            </div>
          )}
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
