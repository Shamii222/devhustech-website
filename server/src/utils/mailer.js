import nodemailer from 'nodemailer';

let transport = null;

function getTransport() {
  if (!process.env.SMTP_HOST) return null;
  if (!transport) {
    transport = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT || 587),
      secure: String(process.env.SMTP_SECURE) === 'true',
      auth: process.env.SMTP_USER ? { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS } : undefined,
    });
  }
  return transport;
}

const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

// Sends a copy of a new quote request to the company inbox. Never throws: the quote is already saved.
export async function notifyNewQuote(q) {
  const t = getTransport();
  if (!t) return false;
  const rows = [
    ['Reference', q.reference],
    ['Name', q.name],
    ['Email', q.email],
    ['Phone', `${q.dialCode || ''} ${q.phone}`.trim()],
    ['Country', q.country],
    ['Company / business', q.company || '—'],
    ['Service', q.service || 'Not sure yet'],
    ['Billing', q.billing],
  ];
  try {
    await t.sendMail({
      from: process.env.MAIL_FROM || process.env.SMTP_USER,
      to: process.env.QUOTE_NOTIFY_TO || 'info@devhustech.com',
      replyTo: q.email,
      subject: `New quote request ${q.reference} — ${q.name}${q.company ? ` (${q.company})` : ''}`,
      text: `${rows.map(([k, v]) => `${k}: ${v}`).join('\n')}\n\nQuery:\n${q.message}`,
      html: `<table cellpadding="6" style="font-family:Arial,sans-serif;font-size:14px">${rows
        .map(([k, v]) => `<tr><td style="color:#666">${esc(k)}</td><td><b>${esc(v)}</b></td></tr>`)
        .join('')}</table><p style="font-family:Arial,sans-serif;font-size:14px;white-space:pre-wrap">${esc(q.message)}</p>`,
    });
    return true;
  } catch (e) {
    console.error('Quote email failed:', e.message);
    return false;
  }
}
