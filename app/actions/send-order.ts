"use server"

import { Resend } from "resend"

const resend = new Resend(process.env.RESEND_API_KEY)

interface OrderData {
  name: string
  phone: string
  address: string
  product: string
  qty: string
  note: string
}

export async function sendOrderEmail(data: OrderData) {
  const { name, phone, address, product, qty, note } = data

  // Validate required fields
  if (!name || !phone || !address) {
    return { success: false, error: "Vui long dien day du thong tin bat buoc." }
  }

  // Validate phone number (Vietnamese format)
  const phoneRegex = /^(0|\+84)[0-9]{9,10}$/
  if (!phoneRegex.test(phone.replace(/\s/g, ""))) {
    return { success: false, error: "So dien thoai khong hop le." }
  }

  const orderDate = new Date().toLocaleString("vi-VN", {
    timeZone: "Asia/Ho_Chi_Minh",
    dateStyle: "full",
    timeStyle: "short",
  })

  const emailHtml = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <style>
        body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; background: #FFF8F0; padding: 20px; }
        .container { max-width: 600px; margin: 0 auto; background: white; border-radius: 16px; overflow: hidden; box-shadow: 0 4px 20px rgba(0,0,0,0.1); }
        .header { background: linear-gradient(135deg, #E8420A 0%, #F7A832 100%); color: white; padding: 30px; text-align: center; }
        .header h1 { margin: 0; font-size: 24px; }
        .content { padding: 30px; }
        .order-table { width: 100%; border-collapse: collapse; margin: 20px 0; }
        .order-table th, .order-table td { padding: 12px 16px; text-align: left; border-bottom: 1px solid #F5D9C0; }
        .order-table th { background: #FEF0E0; color: #1A0A00; font-weight: 600; width: 35%; }
        .order-table td { color: #1A0A00; }
        .highlight { color: #E8420A; font-weight: 700; }
        .footer { background: #1A0A00; color: #FFF8F0; padding: 20px; text-align: center; font-size: 14px; }
        .badge { display: inline-block; background: #E8420A; color: white; padding: 4px 12px; border-radius: 20px; font-size: 12px; font-weight: 600; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>Don Hang Moi Tu Chaboga</h1>
          <p style="margin: 10px 0 0 0; opacity: 0.9;">${orderDate}</p>
        </div>
        <div class="content">
          <p style="margin-bottom: 20px;">Ban vua nhan duoc don hang moi tu website:</p>
          
          <table class="order-table">
            <tr>
              <th>Ho ten</th>
              <td class="highlight">${name}</td>
            </tr>
            <tr>
              <th>So dien thoai</th>
              <td><a href="tel:${phone}" style="color: #E8420A; text-decoration: none; font-weight: 600;">${phone}</a></td>
            </tr>
            <tr>
              <th>Dia chi</th>
              <td>${address}</td>
            </tr>
            <tr>
              <th>San pham</th>
              <td><span class="badge">${product}</span></td>
            </tr>
            <tr>
              <th>So luong</th>
              <td class="highlight">${qty} hu</td>
            </tr>
            ${note ? `
            <tr>
              <th>Ghi chu</th>
              <td style="font-style: italic;">${note}</td>
            </tr>
            ` : ""}
          </table>
          
          <p style="margin-top: 20px; padding: 16px; background: #FEF0E0; border-radius: 8px; border-left: 4px solid #E8420A;">
            <strong>Luu y:</strong> Vui long lien he khach hang trong vong 30 phut de xac nhan don hang.
          </p>
        </div>
        <div class="footer">
          <p style="margin: 0;">Chaboga Homemade - Cha Bong Ga Beo Mem</p>
          <p style="margin: 8px 0 0 0; opacity: 0.7;">Email tu dong tu website chaboga.vn</p>
        </div>
      </div>
    </body>
    </html>
  `

  try {
    const { error } = await resend.emails.send({
      from: "Chaboga Orders <orders@resend.dev>",
      to: "mmoversion1@gmail.com",
      subject: `[Don Hang Moi] ${name} - ${product} x${qty}`,
      html: emailHtml,
      replyTo: "mmoversion1@gmail.com",
    })

    if (error) {
      console.error("Email send error:", error)
      return { success: false, error: "Khong the gui email. Vui long thu lai." }
    }

    return { success: true }
  } catch (err) {
    console.error("Email exception:", err)
    return { success: false, error: "Co loi xay ra. Vui long thu lai sau." }
  }
}
