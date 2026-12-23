import nodemailer from 'nodemailer';

let transport = null;

function getTransport() {
  // Only SMTP_USER + SMTP_PASS are required for Gmail (use a Gmail App password); other SMTP hosts can be set explicitly.
  // info@devhustech.com is a Hostinger mailbox, so it defaults to Hostinger's SMTP server.
  const user = process.env.SMTP_USER || '';
  const host = process.env.SMTP_HOST || (user ? (/@devhustech\.com$/i.test(user) ? 'smtp.hostinger.com' : 'smtp.gmail.com') : '');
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
      to: (process.env.QUOTE_NOTIFY_TO || 'devhustech@gmail.com').split(',').map((x) => x.trim()).filter(Boolean),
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

const SITE_URL = 'https://devhustech.vercel.app';
const WHATSAPP = 'https://wa.me/27792974487';
const INSTAGRAM = 'https://www.instagram.com/dev_hustech/';
const LINKEDIN = 'https://www.linkedin.com/in/devhus-tech-447981457/';

// Thank-you email to the person who filled in the quote form, sent from info@devhustech.com. Never throws.
export async function sendQuoteThanks(q) {
  const t = getTransport();
  if (!t || !q.email) return false;
  const first = q.firstName || String(q.name || '').split(' ')[0] || 'there';
  const billing = { monthly: 'Per month', 'one-time': 'One time', 'not-sure': 'Not sure yet' }[q.billing] || 'Not sure yet';
  const service = q.service || 'Not sure yet';
  const brief = String(q.message || '').slice(0, 500) + (String(q.message || '').length > 500 ? '…' : '');
  const wa = `${WHATSAPP}?text=${encodeURIComponent(`Hi DevHusTech, I just sent quote request ${q.reference}.`)}`;
  const replyTo = process.env.REPLY_TO || 'info@devhustech.com';
  const text = [
    `Hi ${first},`,
    '',
    'Thank you for reaching out to DevHusTech. We have received your quote request and our team is already looking at it.',
    '',
    `Reference: ${q.reference}`,
    `Service: ${service}`,
    `Billing: ${billing}`,
    '',
    'What happens next:',
    '1. We review your brief.',
    '2. We reply to this email with a clear scope and price.',
    '3. Once you are happy, we start building.',
    '',
    `Want to add anything? Just reply to this email, or message us on WhatsApp: ${wa}`,
    '',
    'Kind regards,',
    'The DevHusTech team',
    `${SITE_URL} · info@devhustech.com`,
  ].join('\n');
  const row = (k, v) => `<tr><td style="padding:6px 0;color:#8b93a7;font-size:13px;width:110px">${esc(k)}</td><td style="padding:6px 0;color:#ffffff;font-size:14px;font-weight:600">${esc(v)}</td></tr>`;
  const step = (n, s) => `<tr><td style="padding:6px 12px 6px 0;vertical-align:top"><div style="width:24px;height:24px;border-radius:12px;background:#1f2433;color:#a78bfa;font-size:12px;font-weight:700;line-height:24px;text-align:center">${n}</div></td><td style="padding:6px 0;color:#c9cfdc;font-size:14px;line-height:1.5">${s}</td></tr>`;
  const html = `<!doctype html><html><body style="margin:0;padding:0;background:#07080c">
<table width="100%" cellpadding="0" cellspacing="0" role="presentation" style="background:#07080c;padding:32px 12px;font-family:Arial,Helvetica,sans-serif">
<tr><td align="center">
<table width="100%" cellpadding="0" cellspacing="0" role="presentation" style="max-width:560px;background:#0e1018;border:1px solid #1f2433;border-radius:16px;overflow:hidden">
<tr><td style="height:4px;background:linear-gradient(90deg,#6366f1,#a855f7,#ec4899);background-color:#8b5cf6"></td></tr>
<tr><td style="padding:28px 32px 8px">
<div style="font-size:20px;font-weight:800;letter-spacing:1px;color:#ffffff">DEVHUS<span style="color:#a78bfa">TECH</span></div>
<div style="font-size:12px;color:#8b93a7;margin-top:4px">Websites for every level</div>
</td></tr>
<tr><td style="padding:16px 32px 0">
<h1 style="margin:0;font-size:24px;line-height:1.3;color:#ffffff">Thanks, ${esc(first)}. We've got your request.</h1>
<p style="margin:14px 0 0;color:#c9cfdc;font-size:15px;line-height:1.6">Thank you for reaching out to DevHusTech. We have received your quote request and our team is already looking at it.</p>
</td></tr>
<tr><td style="padding:20px 32px 0">
<table width="100%" cellpadding="0" cellspacing="0" role="presentation" style="background:#141826;border:1px solid #1f2433;border-radius:12px;padding:14px 18px">
${row('Reference', q.reference)}${row('Service', service)}${row('Billing', billing)}
</table>
${brief ? `<p style="margin:12px 0 0;color:#8b93a7;font-size:13px;line-height:1.5;white-space:pre-wrap"><b style="color:#c9cfdc">Your brief:</b> ${esc(brief)}</p>` : ''}
</td></tr>
<tr><td style="padding:22px 32px 0">
<div style="color:#ffffff;font-size:15px;font-weight:700;margin-bottom:6px">What happens next</div>
<table cellpadding="0" cellspacing="0" role="presentation">
${step(1, 'We review your brief.')}${step(2, 'We reply to this email with a clear scope and price.')}${step(3, 'Once you are happy, we start building.')}
</table>
</td></tr>
<tr><td style="padding:22px 32px 0">
<p style="margin:0 0 14px;color:#c9cfdc;font-size:14px;line-height:1.6">Want to add anything? Just reply to this email, or message us on WhatsApp.</p>
<a href="${wa}" style="display:inline-block;background:#8b5cf6;color:#ffffff;text-decoration:none;font-weight:700;font-size:14px;padding:12px 22px;border-radius:10px">Message us on WhatsApp</a>
<a href="${SITE_URL}/services" style="display:inline-block;color:#a78bfa;text-decoration:none;font-weight:700;font-size:14px;padding:12px 10px">See our packages &rarr;</a>
</td></tr>
<tr><td style="padding:28px 32px 26px">
<p style="margin:0;color:#c9cfdc;font-size:14px;line-height:1.6">Kind regards,<br><b style="color:#ffffff">The DevHusTech team</b></p>
<div style="border-top:1px solid #1f2433;margin-top:22px;padding-top:16px;font-size:12px;color:#6b7280;line-height:1.7">
<a href="${SITE_URL}" style="color:#8b93a7;text-decoration:none">devhustech.vercel.app</a> &nbsp;·&nbsp;
<a href="mailto:info@devhustech.com" style="color:#8b93a7;text-decoration:none">info@devhustech.com</a> &nbsp;·&nbsp;
<a href="${INSTAGRAM}" style="color:#8b93a7;text-decoration:none">Instagram</a> &nbsp;·&nbsp;
<a href="${LINKEDIN}" style="color:#8b93a7;text-decoration:none">LinkedIn</a><br>
You are getting this email because you asked for a quote on our website.
</div>
</td></tr>
</table>
</td></tr></table></body></html>`;
  try {
    await t.sendMail({
      from: process.env.THANKS_FROM || `DevHusTech <${process.env.SMTP_USER}>`,
      to: q.email,
      replyTo,
      subject: `Thanks for your quote request, ${first} (${q.reference})`,
      text,
      html,
    });
    return true;
  } catch (e) {
    console.error('Thank-you email failed:', e.message);
    return false;
  }
}
