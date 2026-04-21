import { Phone, Facebook } from "lucide-react"
import Image from "next/image"

export default function Footer() {
  return (
    <footer className="bg-[#1A0A00] text-white py-10 sm:py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8 pb-6 sm:pb-8 border-b border-white/10">
          {/* Brand */}
          <div className="text-center sm:text-left">
            <div className="flex items-center gap-2 mb-3 justify-center sm:justify-start">
              <Image
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/icon-rmxk4aw5WLDKcRNxnohw0jqiDaAGqX.jpg"
                alt="Chaboga logo"
                width={36}
                height={36}
                className="rounded-full object-cover"
              />
              <span className="font-extrabold text-xl text-white tracking-tight">chaboga</span>
            </div>
            <p className="text-white/60 text-sm leading-relaxed">
              Chà Bông Gà Béo Mềm Chuẩn Vị — Homemade thủ công từng mẻ, làm với tâm huyết.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-bold text-white/90 mb-4 text-sm uppercase tracking-widest">Điều Hướng</h4>
            <nav className="flex flex-col gap-2">
              {[
                ["Sản Phẩm", "#san-pham"],
                ["Thư Viện Ảnh", "#gallery"],
                ["Quy Trình", "#quy-trinh"],
                ["Đánh Giá", "#danh-gia"],
                ["Liên Hệ", "#lien-he"],
              ].map(([label, href]) => (
                <a
                  key={href}
                  href={href}
                  className="text-white/60 hover:text-white text-sm transition-colors"
                >
                  {label}
                </a>
              ))}
            </nav>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold text-white/90 mb-4 text-sm uppercase tracking-widest">Liên Hệ</h4>
            <div className="flex flex-col gap-3">
              <a
                href="tel:0909062359"
                className="flex items-center gap-2 text-white/60 hover:text-white text-sm transition-colors"
              >
                <Phone size={15} />
                090 906 23 59
              </a>
              <a
                href="https://facebook.com/chabogahomemade"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-white/60 hover:text-white text-sm transition-colors"
              >
                <Facebook size={15} />
                facebook.com/chabogahomemade
              </a>
              <p className="text-white/40 text-sm">8:00 – 22:00 hàng ngày</p>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-white/40 text-xs">
            © 2024 Chaboga Homemade. All rights reserved.
          </p>
          <p className="text-white/30 text-xs">
            Chà Bông Gà Béo Mềm — Vị Ngon Từ Tâm
          </p>
        </div>
      </div>
    </footer>
  )
}
