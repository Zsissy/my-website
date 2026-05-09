import { useState, useEffect, useCallback } from 'react'

interface Props {
  startDate: string
  onDateChange: (date: string) => void
}

export default function LoveCounter({ startDate, onDateChange }: Props) {
  const [elapsed, setElapsed] = useState({ totalDays: 0, years: 0, months: 0, days: 0 })
  const [editing, setEditing] = useState(false)
  const [inputDate, setInputDate] = useState(startDate)

  const calcElapsed = useCallback(() => {
    const start = new Date(startDate).getTime()
    const now = Date.now()
    const diff = now - start
    const totalDays = Math.floor(diff / (1000 * 60 * 60 * 24))
    const years = Math.floor(totalDays / 365)
    const remain = totalDays - years * 365
    const months = Math.floor(remain / 30)
    const days = remain - months * 30
    setElapsed({ totalDays, years, months, days })
  }, [startDate])

  useEffect(() => {
    calcElapsed()
    const id = setInterval(calcElapsed, 60000)
    return () => clearInterval(id)
  }, [calcElapsed])

  const handleSave = () => {
    onDateChange(inputDate)
    setEditing(false)
  }

  return (
    <div className="flex justify-center py-4">
      {editing ? (
        <div className="glass rounded-2xl px-6 py-4 flex items-center gap-3 animate-in">
          <span className="text-text-secondary text-sm whitespace-nowrap">开始日期</span>
          <input
            type="date"
            value={inputDate}
            onChange={(e) => setInputDate(e.target.value)}
            className="px-3 py-1.5 rounded-xl border border-rose-light bg-white text-sm text-text-primary outline-none focus:ring-2 focus:ring-rose-primary"
          />
          <button onClick={handleSave} className="px-4 py-1.5 rounded-xl bg-rose-dark text-white text-sm hover:bg-rose-primary transition-colors">
            确定
          </button>
          <button onClick={() => { setInputDate(startDate); setEditing(false) }} className="text-text-secondary text-sm hover:text-rose-dark">
            取消
          </button>
        </div>
      ) : (
        <div
          className="glass rounded-2xl px-6 py-4 flex items-center gap-3 cursor-pointer card-hover select-none"
          onClick={() => setEditing(true)}
          title="点击修改开始日期"
        >
          <span className="text-lg md:text-xl font-medium text-text-primary">
            小茭和小猪已经相爱{' '}
            <span className="text-2xl md:text-3xl font-bold text-gradient">{elapsed.totalDays}</span>
            {' '}天
          </span>
          <span className="text-text-secondary text-sm">
            ({elapsed.years}年{elapsed.months}月{elapsed.days}天)
          </span>
        </div>
      )}
    </div>
  )
}
