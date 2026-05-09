import { useData } from '../hooks/useData'
import LoveSubPage from '../components/LoveSubPage'

interface Travel {
  id: number
  name: string
  status: 'done' | 'planning' | 'wish'
  date: string
  notes: string
}

const statusConfig: Record<string, { label: string; color: string; icon: string }> = {
  done: { label: '已打卡', color: 'bg-emerald-100 text-emerald-700', icon: '✅' },
  planning: { label: '计划中', color: 'bg-amber-100 text-amber-700', icon: '📋' },
  wish: { label: '想去', color: 'bg-purple-100 text-purple-700', icon: '💭' },
}

export default function LoveTravel() {
  const travels = useData<Travel[]>('/my-website/data/love/travel.json')

  return (
    <LoveSubPage title="旅行计划" icon="✈️">
      {travels.loading ? (
        <div className="text-center text-text-secondary py-12">加载中...</div>
      ) : (
        <div className="space-y-4">
          {travels.data?.map((t) => {
            const st = statusConfig[t.status]
            return (
              <div key={t.id} className="glass rounded-2xl p-5 flex items-start gap-4 card-hover">
                <div className="text-2xl mt-1">{st.icon}</div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-semibold">{t.name}</h3>
                    <span className={`px-2 py-0.5 rounded text-xs ${st.color}`}>{st.label}</span>
                  </div>
                  {t.date && <p className="text-text-secondary text-sm">{t.date}</p>}
                  {t.notes && <p className="text-text-secondary text-sm mt-1">{t.notes}</p>}
                </div>
              </div>
            )
          })}
        </div>
      )}
    </LoveSubPage>
  )
}
