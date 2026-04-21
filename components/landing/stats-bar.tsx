const stats = [
  { icon: "🐔", label: "100% Thịt Gà Tươi" },
  { icon: "🌿", label: "Đường Thốt Nốt" },
  { icon: "👶", label: "An Toàn Cho Bé" },
  { icon: "📦", label: "500+ Đơn / Tháng" },
]

export default function StatsBar() {
  return (
    <section className="bg-primary text-white py-3 sm:py-4">
      <div className="max-w-6xl mx-auto px-3 sm:px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2 sm:gap-4">
          {stats.map((s) => (
            <div
              key={s.label}
              className="flex items-center justify-center gap-1.5 sm:gap-2 py-1.5 sm:py-2"
            >
              <span className="text-lg sm:text-xl">{s.icon}</span>
              <span className="font-semibold text-xs sm:text-sm md:text-base text-white/95 text-center leading-tight">
                {s.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
