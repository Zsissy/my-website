import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

const STORAGE_KEY = 'heart-photos'

interface Photo {
  id: number
  src: string
  alt: string
}

// Refined 9x9 heart pattern - much smoother shape
const HEART = [
  [0, 0, 1, 1, 0, 1, 1, 0, 0],
  [0, 1, 1, 1, 1, 1, 1, 1, 0],
  [1, 1, 1, 1, 1, 1, 1, 1, 1],
  [1, 1, 1, 1, 1, 1, 1, 1, 1],
  [1, 1, 1, 1, 1, 1, 1, 1, 1],
  [0, 1, 1, 1, 1, 1, 1, 1, 0],
  [0, 0, 1, 1, 1, 1, 1, 0, 0],
  [0, 0, 0, 1, 1, 1, 0, 0, 0],
  [0, 0, 0, 0, 1, 0, 0, 0, 0],
]

export default function HeartPhotoWall() {
  const [photos, setPhotos] = useState<Photo[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      return saved ? JSON.parse(saved) : []
    } catch {
      return []
    }
  })
  const [lightbox, setLightbox] = useState<Photo | null>(null)
  const [adding, setAdding] = useState(false)
  const [newUrl, setNewUrl] = useState('')
  const [newAlt, setNewAlt] = useState('')

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(photos))
  }, [photos])

  const addPhoto = () => {
    if (!newUrl.trim()) return
    setPhotos((prev) => [
      ...prev,
      { id: Date.now(), src: newUrl.trim(), alt: newAlt.trim() || `照片 ${prev.length + 1}` },
    ])
    setNewUrl('')
    setNewAlt('')
    setAdding(false)
  }

  const removePhoto = (id: number, e: React.MouseEvent) => {
    e.stopPropagation()
    setPhotos((prev) => prev.filter((p) => p.id !== id))
  }

  const cellsNeeded = HEART.flat().filter(Boolean).length

  // Pad or slice photos to fit heart cells
  const filledPhotos: (Photo | null)[] = Array.from({ length: cellsNeeded }, (_, i) =>
    i < photos.length ? photos[i] : null
  )

  let photoIdx = 0
  const grid = HEART.map((row) =>
    row.map((cell) => {
      if (cell === 1) {
        const photo = photoIdx < filledPhotos.length ? filledPhotos[photoIdx] : null
        photoIdx++
        return photo
      }
      return null
    })
  )

  return (
    <div className="py-4">
      {/* Add photo button */}
      <div className="flex justify-center mb-4 gap-2">
        {!adding ? (
          <button
            onClick={() => setAdding(true)}
            className="px-4 py-2 rounded-xl glass text-rose-dark text-sm font-medium hover:bg-rose-light/60 transition-colors"
          >
            + 添加照片
          </button>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass rounded-2xl p-4 flex flex-wrap items-center gap-3"
          >
            <input
              type="text"
              placeholder="图片链接"
              value={newUrl}
              onChange={(e) => setNewUrl(e.target.value)}
              className="px-3 py-1.5 rounded-xl border border-rose-light bg-white text-sm text-text-primary outline-none focus:ring-2 focus:ring-rose-primary w-48"
            />
            <input
              type="text"
              placeholder="描述（可选）"
              value={newAlt}
              onChange={(e) => setNewAlt(e.target.value)}
              className="px-3 py-1.5 rounded-xl border border-rose-light bg-white text-sm text-text-primary outline-none focus:ring-2 focus:ring-rose-primary w-32"
            />
            <button onClick={addPhoto} className="px-4 py-1.5 rounded-xl bg-rose-dark text-white text-sm">
              确认
            </button>
            <button onClick={() => setAdding(false)} className="text-text-secondary text-sm hover:text-rose-dark">
              取消
            </button>
          </motion.div>
        )}
        {photos.length > 0 && (
          <span className="text-text-secondary text-xs self-center">
            {photos.length} 张照片，点击照片管理
          </span>
        )}
      </div>

      {/* Heart grid */}
      <div className="flex justify-center">
        <div
          className="inline-grid gap-1"
          style={{ gridTemplateColumns: `repeat(${HEART[0].length}, 1fr)` }}
        >
          {grid.map((row, ri) =>
            row.map((photo, ci) => (
              <div
                key={`${ri}-${ci}`}
                className={`w-7 h-7 md:w-9 md:h-9 rounded-md overflow-hidden transition-transform duration-200 ${
                  photo ? 'hover:scale-125 hover:z-10 hover:shadow-lg cursor-pointer' : ''
                }`}
                style={{
                  visibility: HEART[ri][ci] === 0 ? 'hidden' : 'visible',
                  backgroundColor: photo ? undefined : '#fde8ef',
                  border: '1px solid rgba(244,167,185,0.3)',
                }}
                onClick={() => photo && setLightbox(photo)}
              >
                {photo ? (
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    className="w-full h-full object-cover"
                    loading="lazy"
                    onError={(e) => {
                      (e.target as HTMLImageElement).style.display = 'none'
                    }}
                  />
                ) : HEART[ri][ci] === 1 ? (
                  <div className="w-full h-full flex items-center justify-center text-rose-primary/30 text-xs">
                    ♥
                  </div>
                ) : null}
              </div>
            ))
          )}
        </div>
      </div>

      {/* Lightbox with delete */}
      {lightbox && (
        <div
          className="fixed inset-0 z-50 bg-black/80 flex flex-col items-center justify-center p-4"
          onClick={() => setLightbox(null)}
        >
          <motion.img
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            src={lightbox.src}
            alt={lightbox.alt}
            className="max-w-full max-h-[80vh] rounded-2xl object-contain"
            onClick={(e) => e.stopPropagation()}
            onError={(e) => {
              (e.target as HTMLImageElement).src = 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200"><rect fill="%23fde8ef" width="200" height="200"/><text x="100" y="110" text-anchor="middle" font-size="60">🖼️</text></svg>'
            }}
          />
          <div className="flex gap-4 mt-4">
            <button
              onClick={() => setLightbox(null)}
              className="px-4 py-2 rounded-xl bg-white/10 text-white hover:bg-white/20"
            >
              关闭
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation()
                removePhoto(lightbox.id, e as unknown as React.MouseEvent)
                setLightbox(null)
              }}
              className="px-4 py-2 rounded-xl bg-red-500/80 text-white hover:bg-red-500"
            >
              删除
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
