const steps = [
  {
    icon: "🐔",
    title: "Chọn thịt gà tươi nguyên chất",
    desc: "Gà tươi đạt chuẩn, không qua đông lạnh, chọn lọc kỹ từng mẻ.",
  },
  {
    icon: "🌿",
    title: "Ướp đường thốt nốt + mắm truyền thống",
    desc: "Hương vị đặc trưng đến từ đường thốt nốt tự nhiên và mắm nguyên chất.",
  },
  {
    icon: "🔥",
    title: "Sấy thủ công đúng nhiệt",
    desc: "Kiểm soát nhiệt độ cẩn thận để giữ vị béo mềm chuẩn, không bị cháy.",
  },
  {
    icon: "✅",
    title: "Kiểm tra độ mềm béo chuẩn vị",
    desc: "Mỗi mẻ đều được nếm thử và kiểm soát chất lượng trước khi đóng gói.",
  },
  {
    icon: "📦",
    title: "Đóng gói kín — giao tận tay",
    desc: "Hút chân không, bảo quản tốt, giao hàng nhanh toàn quốc.",
  },
]

export default function ProductionProcess() {
  return (
    <section id="quy-trinh" className="py-12 sm:py-16 md:py-20 bg-background">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-8 sm:mb-12 fade-in-up">
          <p className="text-xs sm:text-sm font-semibold text-primary uppercase tracking-widest mb-2">
            Minh Bạch
          </p>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-foreground text-balance">
            Quy Trình Sản Xuất
          </h2>
          <p className="mt-2 sm:mt-3 text-muted-foreground max-w-md mx-auto leading-relaxed text-sm sm:text-base">
            Từ nguyên liệu đến tay bạn — mỗi bước đều thủ công, tâm huyết.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 sm:gap-8 md:gap-10 items-start">
          {/* Video */}
          <div className="fade-in-up">
            <div
              className="rounded-xl sm:rounded-2xl overflow-hidden border-2 border-primary/30 shadow-lg"
              style={{ boxShadow: "0 0 32px rgba(232,66,10,0.12)" }}
            >
              <video
                controls
                playsInline
                className="w-full aspect-video object-cover"
                poster="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-S8ituiQpjfJqQkQmYpxE27GABieVpw.png"
              >
                <source
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/quytrinh-wwPfuttDo2ost1OLQKheOI9vRijkvJ.mp4"
                  type="video/mp4"
                />
                Trình duyệt của bạn không hỗ trợ video.
              </video>
            </div>
            <p className="mt-2 sm:mt-3 text-xs sm:text-sm text-center text-muted-foreground">
              Video quy trình sản xuất thực tế tại bếp Chaboga
            </p>
          </div>

          {/* Steps */}
          <div className="flex flex-col gap-3 sm:gap-4 md:gap-5 fade-in-up">
            {steps.map((step, i) => (
              <div key={i} className="flex gap-3 sm:gap-4 items-start group">
                <div className="shrink-0 w-10 h-10 sm:w-12 sm:h-12 rounded-lg sm:rounded-xl bg-primary/10 flex items-center justify-center text-lg sm:text-2xl group-hover:bg-primary/20 transition-colors">
                  {step.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-0.5">
                    <span className="text-[10px] sm:text-xs font-bold text-primary/60">
                      BƯỚC {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className="font-bold text-foreground text-sm sm:text-base">{step.title}</h3>
                  <p className="text-xs sm:text-sm text-muted-foreground mt-0.5 leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
