"use client"

import { Heart, Leaf, Award, Users } from "lucide-react"

const values = [
  {
    icon: Heart,
    title: "Tâm Huyết",
    description: "Mỗi mẻ chà bông được làm với tình yêu và sự tận tâm của người mẹ dành cho con.",
  },
  {
    icon: Leaf,
    title: "Nguyên Liệu Sạch",
    description: "100% thịt gà tươi, đường thốt nốt nguyên chất, mắm truyền thống không chất bảo quản.",
  },
  {
    icon: Award,
    title: "Chất Lượng",
    description: "Quy trình sản xuất nghiêm ngặt, đảm bảo vệ sinh an toàn thực phẩm.",
  },
  {
    icon: Users,
    title: "Cộng Đồng",
    description: "Hơn 10,000+ khách hàng tin tưởng, phản hồi tích cực từ khắp mọi miền.",
  },
]

export default function About() {
  return (
    <section id="ve-chung-toi" className="py-20 bg-card">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Avatar and intro */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left fade-in-up">
            <div className="relative mb-6">
              <div className="w-48 h-48 sm:w-56 sm:h-56 rounded-full bg-background border-4 border-primary/20 overflow-hidden shadow-xl">
                <img
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-supKR00JpG39yRYC63Io4NxTfdyDUF.png"
                  alt="Chaboga Homemade - Logo"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-2 -right-2 w-16 h-16 rounded-full bg-primary flex items-center justify-center text-white font-bold text-xs shadow-lg">
                Since<br />2020
              </div>
            </div>

            <p className="text-sm font-semibold text-primary uppercase tracking-widest mb-2">
              Về Chúng Tôi
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-foreground mb-4 text-balance">
              Chaboga Homemade
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-6 max-w-lg">
              Chaboga ra đời từ tình yêu của người mẹ dành cho con. Mỗi mẻ chà bông đều được làm thủ công, từ những nguyên liệu sạch nhất - thịt gà tươi, đường thốt nốt nguyên chất và mắm truyền thống. Chúng tôi tin rằng món ăn ngon nhất là món ăn được làm bằng cả tâm lòng.
            </p>
            <p className="text-muted-foreground leading-relaxed max-w-lg">
              Với hơn 4 năm kinh nghiệm và hàng nghìn khách hàng tin tưởng, Chaboga cam kết mang đến cho bạn và gia đình những sản phẩm chất lượng nhất, an toàn nhất - đặc biệt phù hợp cho cả bé nhỏ từ 6 tháng tuổi.
            </p>
          </div>

          {/* Values grid */}
          <div className="grid grid-cols-1 xs:grid-cols-2 gap-3 sm:gap-4 fade-in-up">
            {values.map((value, index) => (
              <div
                key={index}
                className="bg-background rounded-2xl p-4 sm:p-6 border border-border hover:border-primary/30 hover:shadow-lg transition-all duration-300 group active:scale-[0.98]"
              >
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-3 sm:mb-4 group-hover:bg-primary/20 transition-colors">
                  <value.icon size={20} className="text-primary sm:w-6 sm:h-6" />
                </div>
                <h3 className="font-bold text-foreground mb-1.5 sm:mb-2 text-sm sm:text-base">{value.title}</h3>
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
