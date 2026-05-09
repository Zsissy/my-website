import { useData } from '../hooks/useData'
import LoveSubPage from '../components/LoveSubPage'

interface Note {
  id: number
  date: string
  title: string
  content: string
}

export default function LoveNotes() {
  const notes = useData<Note[]>('/my-website/data/love/notes.json')

  return (
    <LoveSubPage title="恋爱心语" icon="💌">
      {notes.loading ? (
        <div className="text-center text-text-secondary py-12">加载中...</div>
      ) : (
        <div className="space-y-4">
          {notes.data?.map((note) => (
            <div key={note.id} className="glass rounded-2xl p-6 card-hover">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-lg font-semibold text-rose-dark">{note.title}</h3>
                <span className="text-text-secondary text-xs">{note.date}</span>
              </div>
              <p className="text-text-secondary leading-relaxed">{note.content}</p>
            </div>
          ))}
        </div>
      )}
    </LoveSubPage>
  )
}
