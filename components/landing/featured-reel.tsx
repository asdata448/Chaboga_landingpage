import { GALLERY_IMAGES } from "@/lib/gallery-data"

export default function FeaturedReel() {
  // Duplicate for infinite loop effect
  const doubled = [...GALLERY_IMAGES, ...GALLERY_IMAGES]

  return (
    <section className="py-12 bg-background overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 mb-6">
        <p className="text-center font-bold text-lg text-foreground tracking-wide">
          <span className="text-accent">✨</span> Khoảnh Khắc Sản Phẩm
        </p>
      </div>

      <div className="overflow-hidden">
        <div className="flex reel-track gap-3 w-max">
          {doubled.map((img, i) => (
            <div
              key={i}
              className="shrink-0 w-36 h-36 sm:w-44 sm:h-44 rounded-2xl overflow-hidden border-2 border-border hover:border-primary transition-colors"
            >
              <img
                src={img.src}
                alt={img.alt}
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
