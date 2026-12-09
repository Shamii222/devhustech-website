import nodemailer from 'nodemailer';

let transport = null;

function getTransport() {
  // Only SMTP_USER + SMTP_PASS are required for Gmail (use a Gmail App password); other SMTP hosts can be set explicitly.
  const host = process.env.SMTP_HOST || (process.env.SMTP_USER ? 'smtp.gmail.com' : '');
  if (!host || !process.env.SMTP_USER || !process.env.SMTP_PASS) return null;
  if (!transport) {
    const port = Number(process.env.SMTP_PORT || 465);
    transport = nodemailer.createTransport({
      host,
      port,
      secure: process.env.SMTP_SECURE ? String(process.env.SMTP_SECURE) === 'true' : port === 465,
      auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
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
    ['Company / business', q.company || '-'],
    ['Service', q.service || 'Not sure yet'],
    ['Billing', { monthly: 'Per month', 'one-time': 'One time', 'not-sure': 'Not sure yet' }[q.billing] || q.billing],
  ];
  try {
    await t.sendMail({
      from: process.env.MAIL_FROM || `DevHusTech Website <${process.env.SMTP_USER}>`,
      to: (process.env.QUOTE_NOTIFY_TO || 'info@devhustech.com').split(',').map((x) => x.trim()).filter(Boolean),
      replyTo: q.email,
      subject: `New quote request ${q.reference}: ${q.name}${q.company ? ` (${q.company})` : ''}`,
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
