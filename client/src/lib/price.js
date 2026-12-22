// Price helpers shared by the services cards.
export const BILLING = { monthly: 'monthly', oneTime: 'oneTime' };

export function formatMoney(amount, currency = 'ZAR') {
  try {
    return new Intl.NumberFormat(currency === 'ZAR' ? 'en-ZA' : 'en', { style: 'currency', currency, maximumFractionDigits: 0 }).format(amount);
  } catch {
    return `${currency} ${Math.round(amount).toLocaleString()}`;
  }
}

// → { state: 'price' | 'custom' | 'unavailable', text, prefix, suffix, setup, note }
export function priceFor(service, billing, discount = 0) {
  const p = service?.pricing?.[billing];
  if (!p || p.enabled === false) {
    const other = billing === 'monthly' ? 'oneTime' : 'monthly';
    const o = service?.pricing?.[other];
    return { state: 'unavailable', text: o && o.enabled !== false ? (billing === 'monthly' ? 'One-time only' : 'Monthly only') : 'On request' };
  }
  if (p.amount === null || p.amount === undefined || p.amount === '') return { state: 'custom', text: 'Custom quote', note: p.note };
  const cur = service.currency || 'ZAR';
  const pct = Math.max(0, Math.min(90, Number(discount) || 0));
  const amount = Number(p.amount);
  return {
    state: 'price',
    prefix: p.from ? 'From' : '',
    text: formatMoney(pct ? Math.round(amount * (100 - pct) / 100) : amount, cur),
    was: pct && amount > 0 ? formatMoney(amount, cur) : '',
    discount: pct && amount > 0 ? pct : 0,
    suffix: billing === 'monthly' ? '/ month' : 'once-off',
    setup: billing === 'monthly' && p.setup !== null && p.setup !== undefined && p.setup !== '' ? formatMoney(Number(p.setup), service.currency || 'ZAR') : '',
    note: p.note,
  };
}
