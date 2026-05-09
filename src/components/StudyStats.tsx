import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts'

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
  { name: '英语', value: 15, color: '#e87890' },
  { name: '数学', value: 10, color: '#d4a0b0' },
  { name: '专业课', value: 8, color: '#c9b1ba' },
]

export default function StudyStats() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div className="glass rounded-2xl p-6">
        <h3 className="text-lg font-semibold mb-4">📊 本周学习时长</h3>
        <ResponsiveContainer width="100%" height={250}>
          <BarChart data={weeklyData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#fde8ef" />
            <XAxis dataKey="day" tick={{ fontSize: 12 }} />
            <YAxis domain={[0, 12]} />
            <Tooltip />
            <Bar dataKey="hours" fill="#f4a7b9" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="glass rounded-2xl p-6">
        <h3 className="text-lg font-semibold mb-4">📈 各科时间分配</h3>
        <ResponsiveContainer width="100%" height={250}>
          <PieChart>
            <Pie data={subjectData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={90} label>
              {subjectData.map((entry, i) => (
                <Cell key={i} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
