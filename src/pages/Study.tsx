import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import StudyStats from '../components/StudyStats'

// --- Types ---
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

// --- Subject config ---
const subjects = ['全部', '政治', '英语', '专业课']
const subjectColors: Record<string, string> = {
  '政治': 'bg-rose-100 text-rose-700',
  '英语': 'bg-pink-100 text-pink-700',
  '专业课': 'bg-purple-100 text-purple-700',
}

// --- Helpers ---
const STORAGE_KEYS = {
  wrong: 'study-wrong-questions',
  exam: 'study-exam-questions',
  plan: 'study-plans',
}

async function loadInitial<T>(key: string, url: string): Promise<T[]> {
  const saved = localStorage.getItem(key)
  if (saved) return JSON.parse(saved)
  try {
    const res = await fetch(url)
    const data = await res.json()
    localStorage.setItem(key, JSON.stringify(data))
    return data
  } catch { return [] }
}

// --- Main ---
export default function Study() {
  const [tab, setTab] = useState<Tab>('wrong')
  const [subjectFilter, setSubjectFilter] = useState('全部')
  const [expandedId, setExpandedId] = useState<number | null>(null)

  // Data states
  const [wrongQ, setWrongQ] = useState<WrongQuestion[]>([])
  const [examQ, setExamQ] = useState<ExamQuestion[]>([])
  const [plans, setPlans] = useState<StudyPlan[]>([])

  // Editing state
  const [editingId, setEditingId] = useState<number | null>(null)
  const [showAddForm, setShowAddForm] = useState(false)
  const [editForm, setEditForm] = useState<Record<string, string>>({})

  useEffect(() => {
    loadInitial<WrongQuestion>(STORAGE_KEYS.wrong, '/my-website/data/study/wrong-questions.json').then(setWrongQ)
    loadInitial<ExamQuestion>(STORAGE_KEYS.exam, '/my-website/data/study/exam-questions.json').then(setExamQ)
    loadInitial<StudyPlan>(STORAGE_KEYS.plan, '/my-website/data/study/study-plans.json').then(setPlans)
  }, [])

  const save = useCallback((key: string, data: unknown[]) => {
    localStorage.setItem(key, JSON.stringify(data))
  }, [])

  // --- CRUD: Wrong Questions ---
  const addWrong = () => {
    const now = new Date().toISOString().slice(0, 10)
    const item: WrongQuestion = {
      id: Date.now(), subject: editForm.subject || '政治', topic: editForm.topic || '',
      question: editForm.question || '', answer: editForm.answer || '',
      analysis: editForm.analysis || '', tags: editForm.tags ? editForm.tags.split(',').map((s: string) => s.trim()) : [],
      date: editForm.date || now,
    }
    const updated = [...wrongQ, item]
    setWrongQ(updated)
    save(STORAGE_KEYS.wrong, updated)
    setShowAddForm(false)
    setEditForm({})
  }

  const updateWrong = (id: number) => {
    const updated = wrongQ.map((q) => {
      if (q.id !== id) return q
      return {
        ...q,
        subject: editForm.subject || q.subject,
        topic: editForm.topic || q.topic,
        question: editForm.question || q.question,
        answer: editForm.answer || q.answer,
        analysis: editForm.analysis || q.analysis,
        tags: editForm.tags !== undefined ? editForm.tags.split(',').map((s: string) => s.trim()) : q.tags,
        date: editForm.date || q.date,
      }
    })
    setWrongQ(updated)
    save(STORAGE_KEYS.wrong, updated)
    setEditingId(null)
    setEditForm({})
  }

  const deleteWrong = (id: number) => {
    const updated = wrongQ.filter((q) => q.id !== id)
    setWrongQ(updated)
    save(STORAGE_KEYS.wrong, updated)
  }

  // --- CRUD: Exam Questions ---
  const addExam = () => {
    const item: ExamQuestion = {
      id: Date.now(), subject: editForm.subject || '政治', year: Number(editForm.year) || 2026,
      type: editForm.type || '选择题', topic: editForm.topic || '',
      question: editForm.question || '', answer: editForm.answer || '',
      analysis: editForm.analysis || '',
    }
    const updated = [...examQ, item]
    setExamQ(updated)
    save(STORAGE_KEYS.exam, updated)
    setShowAddForm(false)
    setEditForm({})
  }

  const updateExam = (id: number) => {
    const updated = examQ.map((q) => {
      if (q.id !== id) return q
      return {
        ...q,
        subject: editForm.subject || q.subject,
        year: editForm.year ? Number(editForm.year) : q.year,
        type: editForm.type || q.type,
        topic: editForm.topic || q.topic,
        question: editForm.question || q.question,
        answer: editForm.answer || q.answer,
        analysis: editForm.analysis || q.analysis,
      }
    })
    setExamQ(updated)
    save(STORAGE_KEYS.exam, updated)
    setEditingId(null)
    setEditForm({})
  }

  const deleteExam = (id: number) => {
    const updated = examQ.filter((q) => q.id !== id)
    setExamQ(updated)
    save(STORAGE_KEYS.exam, updated)
  }

  // --- CRUD: Plans ---
  const addPlan = () => {
    const item: StudyPlan = {
      id: Date.now(), date: editForm.date || new Date().toISOString().slice(0, 10),
      subject: editForm.subject || '政治', task: editForm.task || '', completed: false,
    }
    const updated = [...plans, item]
    setPlans(updated)
    save(STORAGE_KEYS.plan, updated)
    setShowAddForm(false)
    setEditForm({})
  }

  const updatePlan = (id: number) => {
    const updated = plans.map((p) => {
      if (p.id !== id) return p
      return {
        ...p,
        subject: editForm.subject || p.subject,
        task: editForm.task || p.task,
        date: editForm.date || p.date,
      }
    })
    setPlans(updated)
    save(STORAGE_KEYS.plan, updated)
    setEditingId(null)
    setEditForm({})
  }

  const togglePlan = (id: number) => {
    const updated = plans.map((p) => (p.id === id ? { ...p, completed: !p.completed } : p))
    setPlans(updated)
    save(STORAGE_KEYS.plan, updated)
  }

  const deletePlan = (id: number) => {
    const updated = plans.filter((p) => p.id !== id)
    setPlans(updated)
    save(STORAGE_KEYS.plan, updated)
  }

  // --- Filter ---
  const filteredWrong = wrongQ.filter((q) => subjectFilter === '全部' ? true : q.subject === subjectFilter)
  const filteredExam = examQ.filter((q) => subjectFilter === '全部' ? true : q.subject === subjectFilter)

  const completedCount = plans.filter((p) => p.completed).length
  const totalCount = plans.length
  const progress = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0

  const tabs: { key: Tab; label: string; icon: string }[] = [
    { key: 'wrong', label: '错题积累', icon: '❌' },
    { key: 'exam', label: '真题分类', icon: '📝' },
    { key: 'plan', label: '学习计划', icon: '📋' },
  ]

  // --- Shared form fields ---
  const startEdit = (item: object) => {
    setEditingId((item as { id: number }).id)
    const form: Record<string, string> = {}
    for (const [k, v] of Object.entries(item)) {
      if (k === 'tags' && Array.isArray(v)) form[k] = v.join(', ')
      else if (k !== 'id' && k !== 'completed' && k !== 'options') form[k] = String(v ?? '')
    }
    setEditForm(form)
  }

  const field = (key: string, placeholder: string, type = 'text') => (
    <input
      type={type}
      placeholder={placeholder}
      value={editForm[key] || ''}
      onChange={(e) => setEditForm((prev) => ({ ...prev, [key]: e.target.value }))}
      className="w-full px-3 py-2 rounded-xl border border-rose-light/60 bg-white text-sm text-text-primary outline-none focus:ring-2 focus:ring-rose-primary mb-2"
    />
  )

  const subjectSelect = () => (
    <select
      value={editForm.subject || '政治'}
      onChange={(e) => setEditForm((prev) => ({ ...prev, subject: e.target.value }))}
      className="px-3 py-2 rounded-xl border border-rose-light/60 bg-white text-sm text-text-primary outline-none focus:ring-2 focus:ring-rose-primary mb-2"
    >
      {subjects.filter((s) => s !== '全部').map((s) => (<option key={s} value={s}>{s}</option>))}
    </select>
  )

  const actionButtons = (onSave: () => void, onDelete: () => void) => (
    <div className="flex gap-2 mt-2">
      <button onClick={onSave} className="px-4 py-1.5 rounded-xl bg-rose-dark text-white text-xs font-medium hover:bg-rose-primary">保存</button>
      <button onClick={() => { setEditingId(null); setShowAddForm(false); setEditForm({}) }} className="px-4 py-1.5 rounded-xl bg-gray-100 text-gray-500 text-xs">取消</button>
      <div className="flex-1" />
      <button onClick={onDelete} className="px-4 py-1.5 rounded-xl bg-red-50 text-red-500 text-xs">删除</button>
    </div>
  )

  // --- Stats inline ---
  const statsSection = (
    <div className="mt-6">
      <StudyStats />
    </div>
  )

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
            onClick={() => { setTab(t.key); setExpandedId(null); setEditingId(null); setShowAddForm(false) }}
            className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all ${
              tab === t.key ? 'bg-rose-light text-rose-dark shadow-sm' : 'text-text-secondary hover:bg-rose-light/30'
            }`}
          >
            {t.icon} {t.label}
          </button>
        ))}
      </div>

      {/* Subject filter & add button */}
      <div className="flex justify-between items-center mb-6">
        <div className="flex gap-2">
          {subjects.map((s) => (
            <button
              key={s}
              onClick={() => setSubjectFilter(s)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                subjectFilter === s ? 'bg-rose-dark text-white' : 'bg-white text-text-secondary hover:bg-rose-light/50 border border-rose-light/30'
              }`}
            >
              {s}
            </button>
          ))}
        </div>
        <button
          onClick={() => { setShowAddForm(true); setEditingId(null); setEditForm({ subject: '政治' }) }}
          className="px-4 py-1.5 rounded-xl bg-rose-dark text-white text-xs font-medium hover:bg-rose-primary transition-colors"
        >
          + 新增
        </button>
      </div>

      {/* Add form */}
      <AnimatePresence>
        {showAddForm && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden">
            <div className="glass rounded-2xl p-5 mb-4">
              <h3 className="font-semibold text-rose-dark mb-3 text-sm">新增{tabs.find((t) => t.key === tab)?.label}</h3>
              {tab === 'wrong' && (
                <>
                  <div className="flex gap-2">{subjectSelect()}{field('date', '日期', 'date')}</div>
                  {field('topic', '知识点（如：马原-唯物辩证法）')}
                  {field('question', '题目内容')}
                  {field('answer', '正确答案')}
                  {field('analysis', '解析')}
                  {field('tags', '标签，逗号分隔（如：选择题, 易错）')}
                  {actionButtons(addWrong, () => { setShowAddForm(false); setEditForm({}) })}
                </>
              )}
              {tab === 'exam' && (
                <>
                  <div className="flex gap-2">{subjectSelect()}{field('year', '年份', 'number')}{field('type', '题型（如：选择题）')}</div>
                  {field('topic', '知识点')}
                  {field('question', '题目内容')}
                  {field('answer', '正确答案')}
                  {field('analysis', '解析')}
                  {actionButtons(addExam, () => { setShowAddForm(false); setEditForm({}) })}
                </>
              )}
              {tab === 'plan' && (
                <>
                  <div className="flex gap-2">{subjectSelect()}{field('date', '日期', 'date')}</div>
                  {field('task', '任务内容')}
                  {actionButtons(addPlan, () => { setShowAddForm(false); setEditForm({}) })}
                </>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Content */}
      <AnimatePresence mode="wait">
        {tab === 'wrong' && (
          <motion.div key="wrong" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
            <div className="space-y-3">
              {filteredWrong.map((q) => (
                <div key={q.id} className="glass rounded-2xl p-4 transition-all">
                  {editingId === q.id ? (
                    <>
                      <div className="flex gap-2">{subjectSelect()}{field('date', '日期', 'date')}</div>
                      {field('topic', '知识点')}
                      {field('question', '题目内容')}
                      {field('answer', '正确答案')}
                      {field('analysis', '解析')}
                      {field('tags', '标签，逗号分隔')}
                      {actionButtons(() => updateWrong(q.id), () => deleteWrong(q.id))}
                    </>
                  ) : (
                    <div onClick={() => setExpandedId(expandedId === q.id ? null : q.id)} className="cursor-pointer">
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1 min-w-0">
                          <div className="flex gap-2 mb-2 flex-wrap">
                            <span className={`px-2 py-0.5 rounded-full text-xs ${subjectColors[q.subject] || ''}`}>{q.subject}</span>
                            <span className="text-text-secondary text-xs">{q.topic}</span>
                            {q.tags?.map((tag: string) => (
                              <span key={tag} className="px-2 py-0.5 rounded-full text-xs bg-rose-light/50 text-rose-dark">{tag}</span>
                            ))}
                          </div>
                          <p className="font-medium text-sm">{q.question}</p>
                        </div>
                        <div className="flex items-center gap-2 flex-shrink-0">
                          <span className="text-text-secondary text-xs">{q.date}</span>
                          <button onClick={(e) => { e.stopPropagation(); startEdit(q) }} className="text-xs text-rose-dark hover:underline">编辑</button>
                        </div>
                      </div>
                      {expandedId === q.id && (
                        <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} className="mt-3 pt-3 border-t border-rose-light/30">
                          <div className="mb-2"><span className="text-emerald-600 font-medium text-sm">✅ 答案：</span><p className="mt-1 text-sm text-text-secondary">{q.answer}</p></div>
                          <div><span className="text-rose-dark font-medium text-sm">💡 解析：</span><p className="mt-1 text-sm text-text-secondary">{q.analysis}</p></div>
                        </motion.div>
                      )}
                    </div>
                  )}
                </div>
              ))}
              {filteredWrong.length === 0 && <p className="text-center text-text-secondary py-8 text-sm">暂无错题，点击"+ 新增"添加</p>}
            </div>
            {statsSection}
          </motion.div>
        )}

        {tab === 'exam' && (
          <motion.div key="exam" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
            <div className="space-y-3">
              {filteredExam.map((q) => (
                <div key={q.id} className="glass rounded-2xl p-4 transition-all">
                  {editingId === q.id ? (
                    <>
                      <div className="flex gap-2">{subjectSelect()}{field('year', '年份', 'number')}{field('type', '题型')}</div>
                      {field('topic', '知识点')}
                      {field('question', '题目内容')}
                      {field('answer', '正确答案')}
                      {field('analysis', '解析')}
                      {actionButtons(() => updateExam(q.id), () => deleteExam(q.id))}
                    </>
                  ) : (
                    <div onClick={() => setExpandedId(expandedId === q.id ? null : q.id)} className="cursor-pointer">
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1 min-w-0">
                          <div className="flex gap-2 mb-2 flex-wrap">
                            <span className={`px-2 py-0.5 rounded-full text-xs ${subjectColors[q.subject] || ''}`}>{q.subject}</span>
                            <span className="px-2 py-0.5 rounded-full text-xs bg-gray-100 text-gray-500">{q.year}</span>
                            <span className={`px-2 py-0.5 rounded-full text-xs bg-rose-light/50 text-rose-dark`}>{q.type}</span>
                            <span className="text-text-secondary text-xs">{q.topic}</span>
                          </div>
                          <p className="font-medium text-sm">{q.question}</p>
                        </div>
                        <button onClick={(e) => { e.stopPropagation(); startEdit(q) }} className="text-xs text-rose-dark hover:underline flex-shrink-0">编辑</button>
                      </div>
                      {expandedId === q.id && (
                        <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} className="mt-3 pt-3 border-t border-rose-light/30">
                          <div className="mb-2"><span className="text-emerald-600 font-medium text-sm">✅ 答案：{q.answer}</span></div>
                          <div><span className="text-rose-dark font-medium text-sm">💡 解析：</span><p className="mt-1 text-sm text-text-secondary">{q.analysis}</p></div>
                        </motion.div>
                      )}
                    </div>
                  )}
                </div>
              ))}
              {filteredExam.length === 0 && <p className="text-center text-text-secondary py-8 text-sm">暂无真题，点击"+ 新增"添加</p>}
            </div>
            {statsSection}
          </motion.div>
        )}

        {tab === 'plan' && (
          <motion.div key="plan" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
            <div className="glass rounded-2xl p-4 mb-4">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-sm font-semibold text-rose-dark">📋 完成进度</h3>
                <span className="text-rose-dark font-medium text-sm">{progress}%</span>
              </div>
              <div className="w-full h-2.5 bg-rose-light rounded-full overflow-hidden">
                <motion.div className="h-full bg-gradient-to-r from-rose-primary to-rose-dark rounded-full" initial={{ width: 0 }} animate={{ width: `${progress}%` }} transition={{ duration: 1 }} />
              </div>
            </div>

            <div className="space-y-2">
              {plans.map((p) => (
                <div key={p.id} className={`glass rounded-2xl p-3 flex items-center gap-3 transition-all ${p.completed ? 'opacity-60' : ''}`}>
                  {editingId === p.id ? (
                    <div className="flex-1">
                      <div className="flex gap-2">{subjectSelect()}{field('date', '日期', 'date')}</div>
                      {field('task', '任务内容')}
                      {actionButtons(() => updatePlan(p.id), () => deletePlan(p.id))}
                    </div>
                  ) : (
                    <>
                      <div
                        onClick={() => togglePlan(p.id)}
                        className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 cursor-pointer ${
                          p.completed ? 'bg-rose-dark border-rose-dark text-white' : 'border-rose-primary hover:bg-rose-light'
                        }`}
                      >
                        {p.completed && <span className="text-xs">✓</span>}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className={`text-sm ${p.completed ? 'line-through text-text-secondary' : 'font-medium'}`}>{p.task}</p>
                        <div className="flex gap-2 mt-1">
                          <span className={`px-2 py-0.5 rounded-full text-xs ${subjectColors[p.subject] || ''}`}>{p.subject}</span>
                          <span className="text-text-secondary text-xs">{p.date}</span>
                        </div>
                      </div>
                      <button onClick={() => startEdit(p)} className="text-xs text-rose-dark hover:underline flex-shrink-0">编辑</button>
                    </>
                  )}
                </div>
              ))}
              {plans.length === 0 && <p className="text-center text-text-secondary py-8 text-sm">暂无计划，点击"+ 新增"添加</p>}
            </div>
            {statsSection}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
