import { useMemo } from 'react'
import { useData } from '../hooks/useData'
import LoveSubPage from '../components/LoveSubPage'

interface Expense {
  id: number
  date: string
  category: string
  amount: number
  description: string
}

const categoryIcons: Record<string, string> = {
  '约会': '🍽️',
  '礼物': '🎁',
  '日常': '🛒',
}

export default function LoveExpenses() {
  const expenses = useData<Expense[]>('/my-website/data/love/expenses.json')

  const total = useMemo(
    () => expenses.data?.reduce((sum, e) => sum + e.amount, 0) ?? 0,
    [expenses.data]
  )

  return (
    <LoveSubPage title="消费日记" icon="💳">
      {expenses.loading ? (
        <div className="text-center text-text-secondary py-12">加载中...</div>
      ) : (
        <>
          {/* Total */}
          <div className="glass rounded-2xl p-5 text-center mb-6">
            <p className="text-text-secondary text-sm mb-1">累计消费</p>
            <p className="text-3xl font-bold text-rose-dark">¥{total}</p>
          </div>

          <div className="space-y-3">
            {expenses.data?.map((e) => (
              <div key={e.id} className="glass rounded-2xl p-4 flex items-center gap-4 card-hover">
                <div className="text-2xl">{categoryIcons[e.category] || '📌'}</div>
                <div className="flex-1">
                  <p className="font-medium">{e.description}</p>
                  <div className="flex gap-2 mt-1">
                    <span className="bg-rose-light text-rose-dark px-2 py-0.5 rounded text-xs">{e.category}</span>
                    <span className="text-text-secondary text-xs">{e.date}</span>
                  </div>
                </div>
                <span className="text-lg font-semibold text-rose-dark">¥{e.amount}</span>
              </div>
            ))}
          </div>
        </>
      )}
    </LoveSubPage>
  )
}
