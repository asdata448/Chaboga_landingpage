"use client"

import { useState, useEffect } from "react"
import { Menu, X } from "lucide-react"
import Image from "next/image"

const navLinks = [
  { label: "Về Chúng Tôi", href: "#ve-chung-toi" },
  { label: "Sản Phẩm", href: "#san-pham" },
  { label: "Thư Viện Ảnh", href: "#gallery" },
  { label: "Quy Trình", href: "#quy-trinh" },
  { label: "Đánh Giá", href: "#danh-gia" },
  { label: "Liên Hệ", href: "#lien-he" },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener("scroll", onScroll)
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-white/95 backdrop-blur-md shadow-md" : "bg-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between h-16">
        {/* Logo */}
        <a href="#" className="flex items-center gap-1.5 shrink-0">
          <Image
            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/icon-rmxk4aw5WLDKcRNxnohw0jqiDaAGqX.jpg"
            alt="Chaboga logo"
            width={40}
            height={40}
            className="rounded-full object-cover"
            priority
          />
          <span className="font-extrabold text-xl text-primary tracking-tight">chaboga</span>
        </a>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-foreground/70 hover:text-primary transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* CTA */}
        <div className="hidden md:flex items-center gap-3">
          <a
            href="#lien-he"
            className="px-5 py-2 rounded-full bg-primary text-white text-sm font-semibold hover:bg-primary/90 transition-colors"
          >
            Đặt Hàng Ngay
          </a>
        </div>

        {/* Mobile menu toggle */}
        <button
          className="md:hidden p-2 rounded-lg text-foreground"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t border-border px-4 pb-4 pt-2">
          <nav className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="py-2 text-sm font-medium text-foreground/80 hover:text-primary transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#lien-he"
              onClick={() => setMenuOpen(false)}
              className="mt-2 px-5 py-2.5 rounded-full bg-primary text-white text-sm font-semibold text-center hover:bg-primary/90 transition-colors"
            >
              Đặt Hàng Ngay
            </a>
          </nav>
        </div>
      )}
    </header>
  )
}
