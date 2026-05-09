import { useState, useEffect } from 'react'

interface Props {
  startDate: string
  myName: string
  partnerName: string
}

export default function LoveCounter({ startDate, myName, partnerName }: Props) {
  const [elapsed, setElapsed] = useState({ years: 0, months: 0, days: 0, hours: 0, minutes: 0, seconds: 0, totalDays: 0 })

  useEffect(() => {
    const start = new Date(startDate).getTime()

    const tick = () => {
      const now = Date.now()
      const diff = now - start

      const totalDays = Math.floor(diff / (1000 * 60 * 60 * 24))

      let years = Math.floor(totalDays / 365)
      let remain = totalDays - years * 365
      const months = Math.floor(remain / 30)
      remain = remain - months * 30
      const days = remain

      const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60))
      const seconds = Math.floor((diff % (1000 * 60)) / 1000)

      setElapsed({ years, months, days, hours, minutes, seconds, totalDays })
    }

    tick()
    const id = setInterval(tick, 1000)
    return () => clearInterval(id)
  }, [startDate])

  return (
    <div className="text-center py-10">
      <div className="inline-block glass rounded-3xl px-8 md:px-12 py-8">
        <p className="text-rose-dark text-lg mb-2">
          {myName} ♥ {partnerName}
        </p>
        <p className="text-5xl md:text-7xl font-bold text-gradient mb-4">
          {elapsed.totalDays}
        </p>
        <p className="text-text-secondary mb-4">天</p>
        <div className="flex justify-center gap-6 md:gap-10 text-text-secondary">
          <div>
            <span className="text-2xl font-bold text-rose-dark">{elapsed.years}</span>
            <span className="text-sm ml-1">年</span>
          </div>
          <div>
            <span className="text-2xl font-bold text-rose-dark">{elapsed.months}</span>
            <span className="text-sm ml-1">月</span>
          </div>
          <div>
            <span className="text-2xl font-bold text-rose-dark">{elapsed.days}</span>
            <span className="text-sm ml-1">日</span>
          </div>
        </div>
        <div className="flex justify-center gap-4 mt-3 text-xs text-text-secondary">
          <span>{String(elapsed.hours).padStart(2, '0')} 时</span>
          <span>{String(elapsed.minutes).padStart(2, '0')} 分</span>
          <span>{String(elapsed.seconds).padStart(2, '0')} 秒</span>
        </div>
      </div>
    </div>
  )
}
