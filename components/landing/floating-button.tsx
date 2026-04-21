"use client"

import { Phone } from "lucide-react"

export default function FloatingButton() {
  return (
    <a
      href="tel:0909062359"
      aria-label="Đặt hàng ngay — gọi điện"
      className="pulse-btn fixed bottom-4 right-4 sm:bottom-6 sm:right-5 z-50 flex items-center gap-2 bg-primary text-white font-bold text-sm px-4 sm:px-5 py-3 sm:py-3 rounded-full shadow-xl hover:bg-primary/90 transition-all active:scale-95 min-h-[48px]"
    >
      <Phone size={18} className="shrink-0" />
      <span className="hidden sm:inline">Đặt Hàng Ngay</span>
      <span className="sm:hidden">Gọi Ngay</span>
    </a>
  )
}
