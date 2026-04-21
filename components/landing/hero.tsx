"use client"

import { useEffect, useRef } from "react"
import { ShoppingCart, ImageIcon, CheckCircle2, Star } from "lucide-react"

const trustItems = [
  "Không phụ gia",
  "Đường thốt nốt",
  "Phù hợp cho bé",
  "Giao toàn quốc",
]

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    setTimeout(() => {
      el.querySelectorAll(".fade-in-up").forEach((node, i) => {
        setTimeout(() => (node as HTMLElement).classList.add("visible"), i * 120)
      })
    }, 100)
  }, [])

  return (
    <section
      ref={ref}
      className="relative min-h-screen flex items-center overflow-hidden bg-background pt-16"
    >
      {/* Decorative warm blob */}
      <div
        className="absolute right-0 top-0 w-1/2 h-full pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 80% 80% at 80% 40%, rgba(247,168,50,0.18) 0%, transparent 70%)",
        }}
      />
      <div
        className="absolute right-[-80px] top-[-60px] w-[480px] h-[480px] rounded-full pointer-events-none"
        style={{ background: "rgba(232,66,10,0.07)" }}
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 w-full grid md:grid-cols-2 gap-8 md:gap-10 items-center py-10 sm:py-16">
        {/* Left content */}
        <div className="flex flex-col gap-4 sm:gap-5 z-10 text-center md:text-left items-center md:items-start">
          <span className="fade-in-up inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 rounded-full bg-primary/10 text-primary text-xs sm:text-sm font-semibold w-fit">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            Chà Bông Gà Homemade
          </span>

          <h1 className="fade-in-up text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-foreground leading-tight text-balance">
            Chà Bông Gà{" "}
            <span className="text-primary">Béo Mềm</span>
            <br />
            Chuẩn Vị Truyền Thống
          </h1>

          <p className="fade-in-up text-sm sm:text-base md:text-lg text-muted-foreground leading-relaxed max-w-md">
            Làm từ thịt gà tươi, đường thốt nốt và mắm nguyên chất. Vị hài
            hòa, béo mềm tan trong miệng — phù hợp cho cả bé nhỏ lẫn người lớn.
          </p>

          <div className="fade-in-up flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
            <a
              href="#lien-he"
              className="flex items-center justify-center gap-2 px-6 sm:px-7 py-3.5 sm:py-3 rounded-full bg-primary text-white font-bold text-base hover:bg-primary/90 transition-all shadow-lg shadow-primary/30 active:scale-95"
            >
              <ShoppingCart size={18} />
              Mua Ngay
            </a>
            <a
              href="#gallery"
              className="flex items-center justify-center gap-2 px-6 sm:px-7 py-3.5 sm:py-3 rounded-full border-2 border-primary text-primary font-bold text-base hover:bg-primary/5 transition-all active:scale-95"
            >
              <ImageIcon size={18} />
              Xem Thư Viện Ảnh
            </a>
          </div>

          {/* Trust row */}
          <div className="fade-in-up flex flex-wrap justify-center md:justify-start gap-x-4 gap-y-2 mt-1">
            {trustItems.map((item) => (
              <span
                key={item}
                className="flex items-center gap-1.5 text-xs sm:text-sm font-medium text-foreground/70"
              >
                <CheckCircle2 size={14} className="text-primary sm:w-4 sm:h-4" />
                {item}
              </span>
            ))}
          </div>
        </div>

        {/* Right image */}
        <div className="relative flex justify-center items-center fade-in-up z-10 order-first md:order-last">
          <div className="relative w-full max-w-[320px] sm:max-w-[400px] md:max-w-[480px] aspect-[4/5] rounded-2xl sm:rounded-3xl overflow-hidden shadow-xl sm:shadow-2xl">
            <img
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-S8ituiQpjfJqQkQmYpxE27GABieVpw.png"
              alt="Chà bông gà Chaboga Homemade trên nia tre với lá chuối"
              className="w-full h-full object-cover"
            />
            {/* Floating rating badge */}
            <div className="absolute bottom-3 left-3 sm:bottom-5 sm:left-5 bg-white/90 backdrop-blur-sm rounded-xl sm:rounded-2xl px-3 sm:px-4 py-2 sm:py-2.5 shadow-lg flex items-center gap-1.5 sm:gap-2">
              <div className="flex">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star key={s} size={12} className="fill-accent text-accent sm:w-3.5 sm:h-3.5" />
                ))}
              </div>
              <span className="font-bold text-foreground text-xs sm:text-sm">4.9/5</span>
              <span className="text-muted-foreground text-[10px] sm:text-xs hidden xs:inline">— 500+ đánh giá</span>
            </div>
          </div>

          {/* Decorative ring - hidden on mobile */}
          <div className="absolute -bottom-6 -right-6 w-32 sm:w-48 h-32 sm:h-48 rounded-full border-4 border-accent/20 pointer-events-none hidden sm:block" />
          <div className="absolute -top-6 -left-6 w-20 sm:w-28 h-20 sm:h-28 rounded-full border-4 border-primary/10 pointer-events-none hidden sm:block" />
        </div>
      </div>
    </section>
  )
}
