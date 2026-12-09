// Sends a WhatsApp message to the company's own number through CallMeBot (free, for notifying yourself).
// Setup once: see README (send "I allow callmebot to send me messages" to the bot, then set the two env vars).
export async function notifyWhatsApp(text) {
  const phone = String(process.env.WHATSAPP_NOTIFY_PHONE || '').replace(/[^\d+]/g, '');
  const apikey = process.env.CALLMEBOT_APIKEY;
  if (!phone || !apikey) return false;
  const url = `https://api.callmebot.com/whatsapp.php?phone=${encodeURIComponent(phone)}&apikey=${encodeURIComponent(apikey)}&text=${encodeURIComponent(text)}`;
  try {
    const res = await fetch(url, { signal: AbortSignal.timeout(8000) });
    if (!res.ok) console.error('WhatsApp notify failed:', res.status);
    return res.ok;
  } catch (e) {
    console.error('WhatsApp notify failed:', e.message);
    return false;
  }
}
