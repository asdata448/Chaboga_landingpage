"use client"

import { useState, useCallback } from "react"
import { X, ChevronLeft, ChevronRight, ZoomIn } from "lucide-react"
import { GALLERY_IMAGES } from "@/lib/gallery-data"

const INITIAL_COUNT = 6

export default function Gallery() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)
  const [showAll, setShowAll] = useState(false)

  const visibleImages = showAll ? GALLERY_IMAGES : GALLERY_IMAGES.slice(0, INITIAL_COUNT)

  const openLightbox = (index: number) => setLightboxIndex(index)
  const closeLightbox = () => setLightboxIndex(null)

  const prev = useCallback(() => {
    setLightboxIndex((i) =>
      i === null ? null : (i - 1 + GALLERY_IMAGES.length) % GALLERY_IMAGES.length
    )
  }, [])

  const next = useCallback(() => {
    setLightboxIndex((i) =>
      i === null ? null : (i + 1) % GALLERY_IMAGES.length
    )
  }, [])

  return (
    <section id="gallery" className="py-12 sm:py-16 md:py-20 bg-secondary/40">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center mb-6 sm:mb-10 fade-in-up">
          <p className="text-xs sm:text-sm font-semibold text-primary uppercase tracking-widest mb-2">
            Thư Viện Ảnh
          </p>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-foreground text-balance">
            Hình Ảnh Thực Tế Sản Phẩm
          </h2>
          <p className="mt-2 sm:mt-3 text-muted-foreground max-w-md mx-auto text-sm sm:text-base">
            Tất cả hình ảnh đều là sản phẩm thật — không chỉnh sửa
          </p>
        </div>

        {/* Masonry Grid */}
        <div
          className="columns-2 md:columns-3 gap-2 sm:gap-3"
        >
          {visibleImages.map((img, i) => (
            <div
              key={i}
              className="mb-2 sm:mb-3 relative group cursor-pointer rounded-lg sm:rounded-xl overflow-hidden break-inside-avoid"
              onClick={() => openLightbox(i)}
            >
              <img
                src={img.src}
                alt={img.alt}
                loading="lazy"
                className="w-full block rounded-lg sm:rounded-xl transition-transform duration-300 group-hover:scale-[1.03]"
              />
              {/* Hover overlay */}
              <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/20 active:bg-primary/30 transition-all duration-300 rounded-lg sm:rounded-xl flex items-center justify-center">
                <ZoomIn
                  size={24}
                  className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 drop-shadow-lg sm:w-8 sm:h-8"
                />
              </div>
              {/* Orange glow border on hover */}
              <div className="absolute inset-0 rounded-lg sm:rounded-xl ring-0 group-hover:ring-2 ring-primary transition-all duration-300 pointer-events-none" />
            </div>
          ))}
        </div>

        {/* Load More */}
        {!showAll && GALLERY_IMAGES.length > INITIAL_COUNT && (
          <div className="flex justify-center mt-6 sm:mt-8">
            <button
              onClick={() => setShowAll(true)}
              className="px-6 sm:px-8 py-2.5 sm:py-3 rounded-full border-2 border-primary text-primary font-semibold text-sm hover:bg-primary hover:text-white transition-all active:scale-95"
            >
              Xem Thêm Ảnh ({GALLERY_IMAGES.length - INITIAL_COUNT} ảnh)
            </button>
          </div>
        )}
      </div>

      {/* Lightbox */}
      {lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center p-4"
          onClick={closeLightbox}
        >
          {/* Counter */}
          <div className="absolute top-4 left-1/2 -translate-x-1/2 bg-white/10 text-white text-sm px-4 py-1.5 rounded-full backdrop-blur-sm">
            {lightboxIndex + 1} / {GALLERY_IMAGES.length}
          </div>

          {/* Close */}
          <button
            className="absolute top-4 right-4 text-white bg-white/10 rounded-full p-2 hover:bg-white/20 transition-colors"
            onClick={closeLightbox}
            aria-label="Đóng"
          >
            <X size={22} />
          </button>

          {/* Prev */}
          <button
            className="absolute left-2 sm:left-6 text-white bg-white/10 rounded-full p-2 sm:p-3 hover:bg-white/20 transition-colors"
            onClick={(e) => { e.stopPropagation(); prev() }}
            aria-label="Ảnh trước"
          >
            <ChevronLeft size={26} />
          </button>

          {/* Image */}
          <div
            className="max-h-[85vh] max-w-[90vw] sm:max-w-3xl"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={GALLERY_IMAGES[lightboxIndex].src}
              alt={GALLERY_IMAGES[lightboxIndex].alt}
              className="max-h-[85vh] max-w-full object-contain rounded-xl shadow-2xl"
            />
            <p className="text-white/70 text-sm text-center mt-3">
              {GALLERY_IMAGES[lightboxIndex].alt}
            </p>
          </div>

          {/* Next */}
          <button
            className="absolute right-2 sm:right-6 text-white bg-white/10 rounded-full p-2 sm:p-3 hover:bg-white/20 transition-colors"
            onClick={(e) => { e.stopPropagation(); next() }}
            aria-label="Ảnh tiếp"
          >
            <ChevronRight size={26} />
          </button>
        </div>
      )}
    </section>
  )
}
