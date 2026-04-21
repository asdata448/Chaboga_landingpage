import type { Metadata } from 'next'
import { Be_Vietnam_Pro } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const beVietnamPro = Be_Vietnam_Pro({
  subsets: ['latin', 'vietnamese'],
  weight: ['300', '400', '500', '600', '700', '800'],
  variable: '--font-be-vietnam-pro',
})

export const metadata: Metadata = {
  title: 'Chaboga Homemade — Chà Bông Gà Béo Mềm Chuẩn Vị Truyền Thống',
  description: 'Chà bông gà homemade làm từ thịt gà tươi, đường thốt nốt và mắm nguyên chất. Vị béo mềm hài hòa, phù hợp cho cả bé nhỏ. Giao hàng toàn quốc.',
  generator: 'v0.app',
  keywords: ['chà bông gà', 'chà bông homemade', 'chaboga', 'ruốc gà', 'đặc sản'],
  icons: {
    icon: [
      { url: '/icon-light-32x32.png', media: '(prefers-color-scheme: light)' },
      { url: '/icon-dark-32x32.png', media: '(prefers-color-scheme: dark)' },
      { url: '/icon.svg', type: 'image/svg+xml' },
    ],
    apple: '/apple-icon.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="vi">
      <body className={`${beVietnamPro.variable} font-sans antialiased`}>
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
