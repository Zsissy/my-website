import { useState } from 'react'
import PhotoLightbox from './PhotoLightbox'

interface Photo {
  src: string
  alt: string
}

export default function HeartPhotoWall() {
  const [lightbox, setLightbox] = useState<Photo | null>(null)

  // Placeholder photos - replace with actual images
  const photos: Photo[] = Array.from({ length: 15 }, (_, i) => ({
    src: `https://picsum.photos/seed/love${i + 1}/300/300`,
    alt: `我们的照片 ${i + 1}`,
  }))

  // Heart shape positions using CSS grid
  const heartPositions = [
    [0, 0, 0, 1, 0, 0, 1, 0, 0],
    [0, 0, 1, 1, 0, 1, 1, 0, 0],
    [0, 1, 1, 1, 0, 1, 1, 1, 0],
    [0, 1, 1, 1, 1, 1, 1, 1, 0],
    [0, 1, 1, 1, 1, 1, 1, 1, 0],
    [0, 0, 1, 1, 1, 1, 1, 0, 0],
    [0, 0, 0, 1, 1, 1, 0, 0, 0],
    [0, 0, 0, 0, 1, 0, 0, 0, 0],
  ]

  let photoIdx = 0
  const cells: (Photo | null)[][] = heartPositions.map((row) =>
    row.map((cell) => (cell === 1 && photoIdx < photos.length ? photos[photoIdx++] : null))
  )

  return (
    <div className="flex justify-center py-6">
      <div className="inline-grid gap-1.5" style={{ gridTemplateColumns: `repeat(${heartPositions[0].length}, 1fr)` }}>
        {cells.map((row, ri) =>
          row.map((photo, ci) => (
            <div
              key={`${ri}-${ci}`}
              className="w-8 h-8 md:w-12 md:h-12 rounded-lg overflow-hidden"
              style={photo ? {} : { visibility: 'hidden' }}
            >
              {photo && (
                <img
                  src={photo.src}
                  alt={photo.alt}
                  className="w-full h-full object-cover cursor-pointer hover:scale-110 transition-transform duration-300"
                  onClick={() => setLightbox(photo)}
                  loading="lazy"
                />
              )}
            </div>
          ))
        )}
      </div>

      {lightbox && (
        <PhotoLightbox src={lightbox.src} alt={lightbox.alt} onClose={() => setLightbox(null)} />
      )}
    </div>
  )
}
