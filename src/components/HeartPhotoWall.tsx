import { useState, useEffect, useRef, useCallback } from 'react'
import { motion } from 'framer-motion'

const STORAGE_KEY = 'heart-photos'
const MAX_SIZE = 300
const JPEG_QUALITY = 0.7

interface Photo {
  id: number
  src: string
  alt: string
}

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

function resizeImage(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => {
      const img = new Image()
      img.onload = () => {
        const scale = Math.min(MAX_SIZE / img.width, MAX_SIZE / img.height, 1)
        const w = Math.round(img.width * scale)
        const h = Math.round(img.height * scale)
        const canvas = document.createElement('canvas')
        canvas.width = w
        canvas.height = h
        const ctx = canvas.getContext('2d')!
        ctx.drawImage(img, 0, 0, w, h)
        resolve(canvas.toDataURL('image/jpeg', JPEG_QUALITY))
      }
      img.onerror = reject
      img.src = reader.result as string
    }
    reader.onerror = reject
    reader.readAsDataURL(file)
  })
}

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
  const [dragOver, setDragOver] = useState(false)
  const [processing, setProcessing] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(photos))
    } catch {
      // localStorage full — silently ignore
    }
  }, [photos])

  const processFiles = useCallback(async (files: FileList) => {
    setProcessing(true)
    const imageFiles = Array.from(files).filter((f) => f.type.startsWith('image/'))
    for (const file of imageFiles) {
      try {
        const src = await resizeImage(file)
        setPhotos((prev) => [
          ...prev,
          { id: Date.now() + Math.random(), src, alt: file.name },
        ])
      } catch {
        // skip broken files
      }
    }
    setProcessing(false)
  }, [])

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault()
      setDragOver(false)
      if (e.dataTransfer.files.length > 0) {
        processFiles(e.dataTransfer.files)
      }
    },
    [processFiles]
  )

  const handleFileSelect = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      if (e.target.files?.length) {
        processFiles(e.target.files)
        e.target.value = ''
      }
    },
    [processFiles]
  )

  const removePhoto = (id: number, e: React.MouseEvent) => {
    e.stopPropagation()
    setPhotos((prev) => prev.filter((p) => p.id !== id))
  }

  const cellsNeeded = HEART.flat().filter(Boolean).length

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
      {/* Actions */}
      <div className="flex justify-center items-center gap-3 mb-4">
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          multiple
          className="hidden"
          onChange={handleFileSelect}
        />
        <button
          onClick={() => fileInputRef.current?.click()}
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-rose-dark text-white text-sm font-medium hover:bg-rose-primary transition-colors shadow-md"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
          </svg>
          上传照片
        </button>
        {photos.length > 0 && (
          <span className="text-text-secondary text-xs">
            {photos.length} 张照片 · 支持拖拽上传
          </span>
        )}
        {processing && (
          <span className="text-rose-dark text-xs animate-pulse">处理中...</span>
        )}
      </div>

      {/* Heart grid with drop zone */}
      <div className="flex justify-center">
        <div
          className={`inline-grid gap-1 p-4 rounded-3xl transition-all duration-300 ${
            dragOver
              ? 'bg-rose-light/40 border-2 border-dashed border-rose-dark scale-105'
              : 'border-2 border-dashed border-transparent'
          }`}
          style={{ gridTemplateColumns: `repeat(${HEART[0].length}, 1fr)` }}
          onDragOver={(e) => { e.preventDefault(); setDragOver(true) }}
          onDragLeave={() => setDragOver(false)}
          onDrop={handleDrop}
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

          {/* Drag overlay hint */}
          {dragOver && (
            <div
              className="absolute inset-0 flex items-center justify-center pointer-events-none"
              style={{ gridColumn: `1 / -1`, gridRow: `1 / -1` }}
            >
              <span className="text-rose-dark text-lg font-medium bg-white/80 px-4 py-2 rounded-xl">
                松开以上传照片
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Lightbox */}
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
