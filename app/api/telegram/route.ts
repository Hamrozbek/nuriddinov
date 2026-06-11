// app/api/telegram/route.ts

import { NextResponse } from 'next/server';

export async function POST(request: Request) {
    try {
        const { name, emailOrPhone, message } = await request.json();

        const token = process.env.TELEGRAM_BOT_TOKEN;
        const chatId = process.env.TELEGRAM_CHAT_ID;

        const text = `
<b>🔔 Yangi xabar portfoliodan!</b>

👤 <b>Ism:</b> ${name}
📞 <b>Aloqa:</b> ${emailOrPhone}
✉️  <b>Xabar:</b> ${message}
        `.trim();

        const url = `https://api.telegram.org/bot${token}/sendMessage`;

        const telegramResponse = await fetch(url, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                chat_id: chatId,
                text: text,
                parse_mode: 'HTML',
            }),
        });

        if (!telegramResponse.ok) {
            const errorData = await telegramResponse.json();
            console.error("Telegram API xatosi:", errorData);
            return NextResponse.json({ error: errorData.description || "Telegramga yuborishda xatolik." }, { status: 400 });
        }

        return NextResponse.json({ success: true }, { status: 200 });
    } catch (error: any) {
        console.error("Kutilmagan backend xatoligi:", error);
        return NextResponse.json({ error: error.message || "Tizim xatoligi." }, { status: 500 });
    }
}