import { Resend } from 'resend';

const TO_EMAIL = process.env.CONTACT_TO_EMAIL || 'yedidya779@gmail.com';
const FROM_EMAIL = process.env.RESEND_FROM || 'Yedidya Financial <onboarding@resend.dev>';

function isEmailConfigured() {
  return Boolean(process.env.RESEND_API_KEY);
}

export async function sendContactEmail({ name, phone, message }) {
  if (!isEmailConfigured()) {
    return {
      sent: false,
      reason: 'Resend not configured — set RESEND_API_KEY in server/.env',
    };
  }

  const resend = new Resend(process.env.RESEND_API_KEY);
  // English subject — Hebrew subjects from onboarding@resend.dev often land in spam
  const subject = `[Yedidya Financial] New contact from ${name}`;
  const html = `
    <div dir="rtl" style="font-family: Arial, sans-serif; line-height: 1.6;">
      <h2>פנייה חדשה מהאתר</h2>
      <p><strong>שם:</strong> ${escapeHtml(name)}</p>
      <p><strong>טלפון:</strong> ${escapeHtml(phone)}</p>
      <p><strong>הודעה:</strong></p>
      <p>${escapeHtml(message).replace(/\n/g, '<br>')}</p>
    </div>
  `;

  const { data, error } = await resend.emails.send({
    from: FROM_EMAIL,
    to: [TO_EMAIL],
    replyTo: TO_EMAIL,
    subject,
    html,
    text: `שם: ${name}\nטלפון: ${phone}\n\n${message}`,
  });

  if (error) {
    throw new Error(error.message);
  }

  return { sent: true, id: data?.id };
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export { isEmailConfigured, TO_EMAIL };
