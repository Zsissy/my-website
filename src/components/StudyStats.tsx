import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts'

const weeklyData = [
  { day: '周一', hours: 6 },
  { day: '周二', hours: 7.5 },
  { day: '周三', hours: 5 },
  { day: '周四', hours: 8 },
  { day: '周五', hours: 6.5 },
  { day: '周六', hours: 4 },
  { day: '周日', hours: 3 },
]

const subjectData = [
  { name: '政治', value: 12, color: '#f4a7b9' },
  { name: '英语', value: 15, color: '#e8b4bc' },
  { name: '专业课', value: 13, color: '#fce4ec' },
]

export default function StudyStats() {
  return (
    <div className="grid grid-cols-2 gap-4">
      <div className="glass rounded-2xl p-4">
        <h3 className="text-sm font-semibold text-rose-dark mb-2">📊 本周学习时长</h3>
        <ResponsiveContainer width="100%" height={160}>
          <BarChart data={weeklyData} margin={{ top: 0, right: 0, bottom: 0, left: -20 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#fde8ef" />
            <XAxis dataKey="day" tick={{ fontSize: 10 }} axisLine={false} tickLine={false} />
            <YAxis domain={[0, 12]} tick={{ fontSize: 10 }} axisLine={false} tickLine={false} width={25} />
            <Bar dataKey="hours" fill="#f4a7b9" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="glass rounded-2xl p-4">
        <h3 className="text-sm font-semibold text-rose-dark mb-2">📈 各科时间分配</h3>
        <ResponsiveContainer width="100%" height={160}>
          <PieChart margin={{ top: 0, right: 0, bottom: 0, left: 0 }}>
            <Pie data={subjectData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={55} innerRadius={20}>
              {subjectData.map((entry, i) => (
                <Cell key={i} fill={entry.color} stroke="#fff" strokeWidth={1} />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
        <div className="flex justify-center gap-4 mt-1">
          {subjectData.map((s) => (
            <span key={s.name} className="text-xs text-text-secondary flex items-center gap-1">
              <span className="w-2 h-2 rounded-full inline-block" style={{ backgroundColor: s.color }} />
              {s.name}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}
