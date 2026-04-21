"use client"

import { useState } from "react"
import { ShoppingCart } from "lucide-react"

type Weight = "100g" | "200g" | "500g"

const PRICE_MAP: Record<Weight, number> = {
  "100g": 55000,
  "200g": 99000,
  "500g": 229000,
}

const products = [
  {
    id: 1,
    name: "Chà Bông Gà Béo Mềm",
    subtitle: "Vị Nguyên Bản",
    tag: "Bán Chạy Nhất",
    tagColor: "bg-primary",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image.png-FBSq62phw2brajF6hrQhvdLCTgGugU.jpeg",
    description: "Vị hài hòa, béo mềm tự nhiên. Phù hợp cho cả gia đình.",
  },
  {
    id: 2,
    name: "Chà Bông Gà Cay Đặc Biệt",
    subtitle: "Vị Cay",
    tag: "Mới",
    tagColor: "bg-accent",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-GGOGqVE4fyjt6YcmdwiRfbh5e4nr00.png",
    description: "Cay đậm đà, thơm ớt tươi. Dành cho người thích cay.",
  },
  {
    id: 3,
    name: "Combo Chà Bông Gà Đôi",
    subtitle: "1 Nguyên Bản + 1 Cay",
    tag: "Tiết Kiệm",
    tagColor: "bg-green-500",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-ekERvi9mXVnDQ4B3RKDPLUtRXbhopi.png",
    description: "Combo 2 túi — thử đủ 2 vị, giá ưu đãi hơn mua lẻ.",
  },
]

function formatVND(n: number) {
  return n.toLocaleString("vi-VN") + "đ"
}

function ProductCard({ product }: { product: typeof products[0] }) {
  const [weight, setWeight] = useState<Weight>("200g")

  return (
    <div className="group bg-card rounded-xl sm:rounded-2xl overflow-hidden shadow-sm border border-border hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col active:scale-[0.99]">
      {/* Image */}
      <div className="relative overflow-hidden aspect-[4/3]">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        <span className={`absolute top-2 left-2 sm:top-3 sm:left-3 ${product.tagColor} text-white text-[10px] sm:text-xs font-bold px-2 sm:px-3 py-0.5 sm:py-1 rounded-full`}>
          {product.tag}
        </span>
      </div>

      {/* Content */}
      <div className="p-4 sm:p-5 flex flex-col gap-2.5 sm:gap-3 flex-1">
        <div>
          <p className="text-[10px] sm:text-xs font-semibold text-muted-foreground uppercase tracking-wide">
            {product.subtitle}
          </p>
          <h3 className="font-bold text-base sm:text-lg text-foreground mt-0.5">{product.name}</h3>
          <p className="text-xs sm:text-sm text-muted-foreground mt-1 leading-relaxed line-clamp-2">{product.description}</p>
        </div>

        {/* Weight toggle */}
        <div className="flex gap-1.5 sm:gap-2">
          {(["100g", "200g", "500g"] as Weight[]).map((w) => (
            <button
              key={w}
              onClick={() => setWeight(w)}
              className={`px-2.5 sm:px-3 py-1.5 sm:py-1 rounded-full text-xs sm:text-sm font-medium border transition-all active:scale-95 ${
                weight === w
                  ? "bg-primary text-white border-primary"
                  : "border-border text-muted-foreground hover:border-primary hover:text-primary"
              }`}
            >
              {w}
            </button>
          ))}
        </div>

        <div className="flex items-center justify-between mt-auto pt-2 border-t border-border gap-2">
          <span className="text-lg sm:text-xl font-extrabold text-primary">{formatVND(PRICE_MAP[weight])}</span>
          <a
            href="#lien-he"
            className="flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 rounded-full bg-primary text-white text-xs sm:text-sm font-semibold hover:bg-primary/90 transition-all active:scale-95 shrink-0"
          >
            <ShoppingCart size={14} className="sm:w-4 sm:h-4" />
            <span className="hidden xs:inline">Đặt Hàng</span>
            <span className="xs:hidden">Đặt</span>
          </a>
        </div>
      </div>
    </div>
  )
}

export default function Products() {
  return (
    <section id="san-pham" className="py-12 sm:py-16 md:py-20 bg-background">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-8 sm:mb-12 fade-in-up">
          <p className="text-xs sm:text-sm font-semibold text-primary uppercase tracking-widest mb-2">Thực Đơn</p>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-foreground text-balance">
            Sản Phẩm Của Chúng Tôi
          </h2>
          <p className="mt-2 sm:mt-3 text-muted-foreground max-w-md mx-auto leading-relaxed text-sm sm:text-base">
            Mỗi mẻ được làm thủ công, kiểm soát chất lượng từ đầu đến cuối.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {products.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </div>
    </section>
  )
}
