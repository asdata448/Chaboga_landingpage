import { Star, ShoppingCart } from "lucide-react"

const reviews = [
  {
    initials: "BA",
    name: "Mẹ Bảo An",
    city: "Q. Bình Thạnh, TP.HCM",
    stars: 5,
    text: "Chà bông nhà Chaboga mềm thật sự! Con mình 2 tuổi ăn được luôn, không lo mặn. Ăn với cháo là cả nhà mê ngay!",
    color: "bg-orange-100 text-orange-700",
  },
  {
    initials: "TH",
    name: "Thanh Hương",
    city: "Bình Dương",
    stars: 5,
    text: "Vị béo ngậy, thơm mùi mắm truyền thống. Ăn với cơm nóng là đỉnh! Lần này mua 500g mà ăn hết trong 3 ngày.",
    color: "bg-amber-100 text-amber-700",
  },
  {
    initials: "HN",
    name: "Hoàng Nam",
    city: "Hà Nội",
    stars: 5,
    text: "Mua làm quà biếu Tết, ai cũng khen. Gói đẹp, hàng ngon! Người nhà ở xa rất thích vì tiện bảo quản.",
    color: "bg-red-100 text-red-700",
  },
  {
    initials: "BT",
    name: "Bảo Thy",
    city: "Đà Nẵng",
    stars: 5,
    text: "Đường thốt nốt tạo vị ngọt thanh rất đặc biệt, không giống chà bông thông thường. Sẽ mua lại thường xuyên!",
    color: "bg-yellow-100 text-yellow-700",
  },
  {
    initials: "KY",
    name: "Kim Yến",
    city: "Cần Thơ",
    stars: 5,
    text: "Shop tư vấn nhiệt tình, giao nhanh, hàng đúng như hình! Chà bông cay đặc biệt ngon hơn mình nghĩ.",
    color: "bg-rose-100 text-rose-700",
  },
  {
    initials: "MT",
    name: "Minh Trí",
    city: "Vũng Tàu",
    stars: 5,
    text: "Lần đầu thử chà bông gà mà đã ghiền. Mỗi sáng ăn với bánh mì là không cần thêm gì nữa. Cảm ơn shop!",
    color: "bg-orange-100 text-orange-700",
  },
]

function StarRow({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <Star key={i} size={14} className="fill-accent text-accent" />
      ))}
    </div>
  )
}

export default function Reviews() {
  const doubled = [...reviews, ...reviews]

  return (
    <section id="danh-gia" className="py-12 sm:py-16 md:py-20 bg-secondary/40 overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-6 sm:mb-10 fade-in-up">
          <p className="text-xs sm:text-sm font-semibold text-primary uppercase tracking-widest mb-2">
            Khách Hàng Nói Gì
          </p>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-foreground text-balance">
            Đánh Giá Từ Khách Hàng
          </h2>
          <p className="mt-2 sm:mt-3 text-muted-foreground max-w-md mx-auto leading-relaxed text-sm sm:text-base">
            Hàng trăm đơn hàng mỗi tháng — niềm tin từ từng gia đình.
          </p>
        </div>
      </div>

      {/* Auto-scroll carousel */}
      <div className="overflow-hidden">
        <div className="flex reviews-track gap-3 sm:gap-4 w-max py-2 px-4">
          {doubled.map((r, i) => (
            <div
              key={i}
              className="shrink-0 w-64 sm:w-72 md:w-80 bg-card rounded-xl sm:rounded-2xl p-4 sm:p-5 shadow-sm border border-border flex flex-col gap-2.5 sm:gap-3"
            >
              <div className="flex items-center gap-2.5 sm:gap-3">
                <div
                  className={`w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center font-bold text-xs sm:text-sm shrink-0 ${r.color}`}
                >
                  {r.initials}
                </div>
                <div className="min-w-0">
                  <p className="font-bold text-xs sm:text-sm text-foreground truncate">{r.name}</p>
                  <p className="text-[10px] sm:text-xs text-muted-foreground truncate">{r.city}</p>
                </div>
              </div>
              <StarRow count={r.stars} />
              <p className="text-xs sm:text-sm text-foreground/80 leading-relaxed line-clamp-4">{r.text}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="flex justify-center mt-6 sm:mt-10 px-4">
        <a
          href="#lien-he"
          className="flex items-center gap-2 px-6 sm:px-8 py-3 sm:py-3.5 rounded-full bg-primary text-white font-bold text-sm sm:text-base hover:bg-primary/90 transition-all shadow-lg shadow-primary/25 active:scale-95 w-full sm:w-auto justify-center"
        >
          <ShoppingCart size={18} />
          Đặt Hàng Ngay
        </a>
      </div>
    </section>
  )
}
