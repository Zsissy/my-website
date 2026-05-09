import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useData } from '../hooks/useData'
import StudyStats from '../components/StudyStats'

interface WrongQuestion {
  id: number; subject: string; topic: string; question: string
  answer: string; analysis: string; tags: string[]; date: string
}
interface ExamQuestion {
  id: number; subject: string; year: number; type: string
  topic: string; question: string; answer: string; analysis: string
  options?: string[]
}
interface StudyPlan {
  id: number; date: string; subject: string; task: string; completed: boolean
}

type Tab = 'wrong' | 'exam' | 'plan'

const subjectColors: Record<string, string> = {
  '政治': 'bg-amber-100 text-amber-700',
  '英语': 'bg-blue-100 text-blue-700',
  '数学': 'bg-emerald-100 text-emerald-700',
  '专业课': 'bg-purple-100 text-purple-700',
}

const typeColors: Record<string, string> = {
  '简答题': 'bg-amber-50 text-amber-600',
  '选择题': 'bg-blue-50 text-blue-600',
  '阅读理解': 'bg-green-50 text-green-600',
  '细节题': 'bg-purple-50 text-purple-600',
  '计算题': 'bg-rose-50 text-rose-600',
  '易错': 'bg-red-50 text-red-600',
  '翻译': 'bg-indigo-50 text-indigo-600',
}

export default function Study() {
  const [tab, setTab] = useState<Tab>('wrong')
  const [subjectFilter, setSubjectFilter] = useState('全部')
  const [expandedId, setExpandedId] = useState<number | null>(null)

  const wrongQ = useData<WrongQuestion[]>('/my-website/data/study/wrong-questions.json')
  const examQ = useData<ExamQuestion[]>('/my-website/data/study/exam-questions.json')
  const plans = useData<StudyPlan[]>('/my-website/data/study/study-plans.json')

  const tabs: { key: Tab; label: string; icon: string }[] = [
    { key: 'wrong', label: '错题积累', icon: '❌' },
    { key: 'exam', label: '真题分类', icon: '📝' },
    { key: 'plan', label: '学习计划', icon: '📋' },
  ]

  const subjects = ['全部', '政治', '英语', '数学', '专业课']

  const filteredWrong = wrongQ.data?.filter((q) =>
    subjectFilter === '全部' ? true : q.subject === subjectFilter
  )

  const filteredExam = examQ.data?.filter((q) =>
    subjectFilter === '全部' ? true : q.subject === subjectFilter
  )

  const completedCount = plans.data?.filter((p) => p.completed).length || 0
  const totalCount = plans.data?.length || 0
  const progress = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8 text-center">
        <span className="text-gradient">📚 学习记录</span>
      </h1>

      {/* Tab bar */}
      <div className="flex justify-center gap-2 mb-6">
        {tabs.map((t) => (
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all ${
              tab === t.key
                ? 'bg-rose-light text-rose-dark shadow-sm'
                : 'text-text-secondary hover:bg-rose-light/30'
            }`}
          >
            {t.icon} {t.label}
          </button>
        ))}
      </div>

      {/* Subject filter */}
      {tab !== 'plan' && (
        <div className="flex justify-center gap-2 mb-8">
          {subjects.map((s) => (
            <button
              key={s}
              onClick={() => setSubjectFilter(s)}
              className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all ${
                subjectFilter === s
                  ? 'bg-rose-dark text-white'
                  : 'bg-white text-text-secondary hover:bg-rose-light/50 border border-rose-light/30'
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      )}

      {/* Content area */}
      <AnimatePresence mode="wait">
        {tab === 'wrong' && (
          <motion.div
            key="wrong"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
          >
            {wrongQ.loading ? (
              <div className="text-center text-text-secondary py-12">加载中...</div>
            ) : (
              <div className="space-y-4">
                {filteredWrong?.map((q) => (
                  <div
                    key={q.id}
                    className="glass rounded-2xl p-5 cursor-pointer transition-all"
                    onClick={() => setExpandedId(expandedId === q.id ? null : q.id)}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex gap-2 mb-2">
                          <span className={`px-2 py-0.5 rounded text-xs ${subjectColors[q.subject] || ''}`}>{q.subject}</span>
                          <span className="text-text-secondary text-xs">{q.topic}</span>
                          {q.tags.map((tag) => (
                            <span key={tag} className={`px-2 py-0.5 rounded text-xs ${typeColors[tag] || 'bg-gray-50 text-gray-500'}`}>{tag}</span>
                          ))}
                        </div>
                        <p className="font-medium">{q.question}</p>
                      </div>
                      <span className="text-text-secondary text-xs whitespace-nowrap">{q.date}</span>
                    </div>
                    {expandedId === q.id && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        className="mt-4 pt-4 border-t border-rose-light/30"
                      >
                        <div className="mb-3">
                          <span className="text-emerald-600 font-medium">✅ 答案：</span>
                          <p className="mt-1 text-text-secondary">{q.answer}</p>
                        </div>
                        <div>
                          <span className="text-rose-dark font-medium">💡 解析：</span>
                          <p className="mt-1 text-text-secondary">{q.analysis}</p>
                        </div>
                      </motion.div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </motion.div>
        )}

        {tab === 'exam' && (
          <motion.div
            key="exam"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
          >
            {examQ.loading ? (
              <div className="text-center text-text-secondary py-12">加载中...</div>
            ) : (
              <div className="space-y-4">
                {filteredExam?.map((q) => (
                  <div
                    key={q.id}
                    className="glass rounded-2xl p-5 cursor-pointer transition-all"
                    onClick={() => setExpandedId(expandedId === q.id ? null : q.id)}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex gap-2 mb-2">
                          <span className={`px-2 py-0.5 rounded text-xs ${subjectColors[q.subject] || ''}`}>{q.subject}</span>
                          <span className="bg-gray-100 text-gray-500 px-2 py-0.5 rounded text-xs">{q.year}</span>
                          <span className={`px-2 py-0.5 rounded text-xs ${typeColors[q.type] || ''}`}>{q.type}</span>
                          <span className="text-text-secondary text-xs">{q.topic}</span>
                        </div>
                        <p className="font-medium">{q.question}</p>
                        {q.options && (
                          <div className="flex gap-4 mt-2 text-sm text-text-secondary">
                            {q.options.map((opt) => <span key={opt}>{opt}</span>)}
                          </div>
                        )}
                      </div>
                    </div>
                    {expandedId === q.id && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        className="mt-4 pt-4 border-t border-rose-light/30"
                      >
                        <div className="mb-3">
                          <span className="text-emerald-600 font-medium">✅ 答案：{q.answer}</span>
                        </div>
                        <div>
                          <span className="text-rose-dark font-medium">💡 解析：</span>
                          <p className="mt-1 text-text-secondary">{q.analysis}</p>
                        </div>
                      </motion.div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </motion.div>
        )}

        {tab === 'plan' && (
          <motion.div
            key="plan"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
          >
            {/* Progress bar */}
            <div className="glass rounded-2xl p-6 mb-6">
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-semibold">📋 本周进度</h3>
                <span className="text-rose-dark font-medium">{progress}%</span>
              </div>
              <div className="w-full h-3 bg-rose-light rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-gradient-to-r from-rose-primary to-rose-dark rounded-full"
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 1 }}
                />
              </div>
            </div>

            {plans.loading ? (
              <div className="text-center text-text-secondary py-12">加载中...</div>
            ) : (
              <div className="space-y-3">
                {plans.data?.map((p) => (
                  <div
                    key={p.id}
                    className={`glass rounded-2xl p-4 flex items-center gap-4 transition-all ${
                      p.completed ? 'opacity-60' : ''
                    }`}
                  >
                    <div
                      className={`w-6 h-6 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${
                        p.completed
                          ? 'bg-rose-dark border-rose-dark text-white'
                          : 'border-rose-primary'
                      }`}
                    >
                      {p.completed && '✓'}
                    </div>
                    <div className="flex-1">
                      <p className={p.completed ? 'line-through text-text-secondary' : 'font-medium'}>
                        {p.task}
                      </p>
                      <div className="flex gap-2 mt-1">
                        <span className={`px-2 py-0.5 rounded text-xs ${subjectColors[p.subject] || ''}`}>{p.subject}</span>
                        <span className="text-text-secondary text-xs">{p.date}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Stats always visible below */}
      <div className="mt-12">
        <StudyStats />
      </div>
    </div>
  )
}
