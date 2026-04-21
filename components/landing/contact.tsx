"use client"

import { useState, useTransition } from "react"
import { Phone, Clock, Facebook, Send, CheckCircle2, AlertCircle, MapPin } from "lucide-react"
import { sendOrderEmail } from "@/app/actions/send-order"

const productOptions = [
  "Chà Bông Gà Béo Mềm - Nguyên Bản",
  "Chà Bông Gà Cay Đặc Biệt",
  "Combo Đôi (Nguyên Bản + Cay)",
]

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    address: "",
    product: productOptions[0],
    qty: "1",
    note: "",
  })
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [isPending, startTransition] = useTransition()

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)

    startTransition(async () => {
      const result = await sendOrderEmail(form)
      
      if (result.success) {
        setSubmitted(true)
        setForm({
          name: "",
          phone: "",
          address: "",
          product: productOptions[0],
          qty: "1",
          note: "",
        })
      } else {
        setError(result.error || "Co loi xay ra. Vui long thu lai.")
      }
    })
  }

  return (
    <section id="lien-he" className="py-20 bg-background">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-8 sm:mb-12 fade-in-up">
          <p className="text-sm font-semibold text-primary uppercase tracking-widest mb-2">
            Liên Hệ
          </p>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-foreground text-balance">
            Đặt Hàng Ngay Hôm Nay
          </h2>
          <p className="mt-3 text-muted-foreground max-w-md mx-auto leading-relaxed text-sm sm:text-base">
            Chúng tôi phản hồi trong vòng 30 phút. Giao hàng toàn quốc.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-10 items-start">
          {/* Contact info card */}
          <div className="bg-card rounded-2xl border border-border p-5 sm:p-8 flex flex-col gap-5 sm:gap-6 shadow-sm fade-in-up">
            <div>
              <h3 className="font-bold text-lg sm:text-xl text-foreground mb-3 sm:mb-4">Thông Tin Liên Hệ</h3>
              <div className="flex flex-col gap-4 sm:gap-5">
                <a
                  href="tel:0909062359"
                  className="flex items-center gap-3 sm:gap-4 group active:scale-[0.98] transition-transform"
                >
                  <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary/20 transition-colors">
                    <Phone size={18} className="text-primary sm:w-5 sm:h-5" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground font-medium uppercase tracking-wide">Điện thoại</p>
                    <p className="font-bold text-xl sm:text-2xl text-primary">090 906 23 59</p>
                  </div>
                </a>

                <a
                  href="https://facebook.com/chabogahomemade"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 sm:gap-4 group active:scale-[0.98] transition-transform"
                >
                  <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-blue-50 flex items-center justify-center shrink-0 group-hover:bg-blue-100 transition-colors">
                    <Facebook size={18} className="text-blue-600 sm:w-5 sm:h-5" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground font-medium uppercase tracking-wide">Facebook</p>
                    <p className="font-semibold text-foreground text-sm sm:text-base break-all">facebook.com/chabogahomemade</p>
                  </div>
                </a>

                <div className="flex items-center gap-3 sm:gap-4">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                    <Clock size={18} className="text-primary sm:w-5 sm:h-5" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground font-medium uppercase tracking-wide">Giờ làm việc</p>
                    <p className="font-semibold text-foreground text-sm sm:text-base">8:00 - 22:00 hàng ngày</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Hero thumbnail */}
            <div className="rounded-xl overflow-hidden aspect-video">
              <img
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-S8ituiQpjfJqQkQmYpxE27GABieVpw.png"
                alt="Cha bong ga Chaboga"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Order form */}
          <div className="bg-card rounded-2xl border border-border p-5 sm:p-8 shadow-sm fade-in-up">
            {submitted ? (
              <div className="flex flex-col items-center justify-center gap-4 py-8 sm:py-12 text-center">
                <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-green-100 flex items-center justify-center">
                  <CheckCircle2 size={32} className="text-green-600 sm:w-9 sm:h-9" />
                </div>
                <h3 className="font-bold text-lg sm:text-xl text-foreground">Đã Gửi Đơn Hàng!</h3>
                <p className="text-muted-foreground leading-relaxed text-sm sm:text-base">
                  Cảm ơn bạn đã đặt hàng! Chúng tôi sẽ liên hệ xác nhận trong{" "}
                  <span className="font-semibold text-primary">30 phút</span>.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-2 px-6 py-2.5 rounded-full border-2 border-primary text-primary font-semibold text-sm hover:bg-primary hover:text-white transition-all active:scale-[0.98]"
                >
                  Đặt Đơn Khác
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-3 sm:gap-4">
                <h3 className="font-bold text-lg sm:text-xl text-foreground mb-1">Gửi Đơn Hàng</h3>

                {error && (
                  <div className="flex items-center gap-2 p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm">
                    <AlertCircle size={18} />
                    <span>{error}</span>
                  </div>
                )}

                <div>
                  <label className="text-sm font-medium text-foreground/80 mb-1.5 block">
                    Họ tên <span className="text-primary">*</span>
                  </label>
                  <input
                    required
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Nguyễn Thị A"
                    className="w-full px-4 py-3 sm:py-2.5 rounded-xl border border-border focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all bg-background text-foreground text-base sm:text-sm"
                    disabled={isPending}
                  />
                </div>

                <div>
                  <label className="text-sm font-medium text-foreground/80 mb-1.5 block">
                    Số điện thoại <span className="text-primary">*</span>
                  </label>
                  <input
                    required
                    type="tel"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="0909 123 456"
                    className="w-full px-4 py-3 sm:py-2.5 rounded-xl border border-border focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all bg-background text-foreground text-base sm:text-sm"
                    disabled={isPending}
                  />
                </div>

                <div>
                  <label className="text-sm font-medium text-foreground/80 mb-1.5 block">
                    Địa chỉ giao hàng <span className="text-primary">*</span>
                  </label>
                  <div className="relative">
                    <MapPin size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                    <input
                      required
                      type="text"
                      value={form.address}
                      onChange={(e) => setForm({ ...form, address: e.target.value })}
                      placeholder="123 Đường ABC, Quận 1, TP.HCM"
                      className="w-full pl-10 pr-4 py-3 sm:py-2.5 rounded-xl border border-border focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all bg-background text-foreground text-base sm:text-sm"
                      disabled={isPending}
                    />
                  </div>
                </div>

                <div>
                  <label className="text-sm font-medium text-foreground/80 mb-1.5 block">
                    Sản phẩm
                  </label>
                  <select
                    value={form.product}
                    onChange={(e) => setForm({ ...form, product: e.target.value })}
                    className="w-full px-4 py-3 sm:py-2.5 rounded-xl border border-border focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all bg-background text-foreground text-base sm:text-sm"
                    disabled={isPending}
                  >
                    {productOptions.map((p) => (
                      <option key={p} value={p}>{p}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="text-sm font-medium text-foreground/80 mb-1.5 block">
                    Số lượng
                  </label>
                  <input
                    type="number"
                    min="1"
                    value={form.qty}
                    onChange={(e) => setForm({ ...form, qty: e.target.value })}
                    className="w-full px-4 py-3 sm:py-2.5 rounded-xl border border-border focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all bg-background text-foreground text-base sm:text-sm"
                    disabled={isPending}
                  />
                </div>

                <div>
                  <label className="text-sm font-medium text-foreground/80 mb-1.5 block">
                    Ghi chú (tùy chọn)
                  </label>
                  <textarea
                    rows={3}
                    value={form.note}
                    onChange={(e) => setForm({ ...form, note: e.target.value })}
                    placeholder="Ví dụ: giao buổi sáng, cần gấp..."
                    className="w-full px-4 py-3 sm:py-2.5 rounded-xl border border-border focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all resize-none bg-background text-foreground text-base sm:text-sm"
                    disabled={isPending}
                  />
                </div>

                <button
                  type="submit"
                  disabled={isPending}
                  className="flex items-center justify-center gap-2 w-full py-4 sm:py-3.5 rounded-xl bg-primary text-white font-bold text-base hover:bg-primary/90 transition-all shadow-lg shadow-primary/25 active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed mt-1"
                >
                  {isPending ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Đang gửi...
                    </>
                  ) : (
                    <>
                      <Send size={18} />
                      Gửi Đơn Hàng
                    </>
                  )}
                </button>

                <p className="text-xs text-center text-muted-foreground">
                  Phản hồi trong 30 phút - Giao hàng toàn quốc
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
