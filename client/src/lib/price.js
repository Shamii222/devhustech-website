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
export function priceFor(service, billing) {
  const p = service?.pricing?.[billing];
  if (!p || p.enabled === false) {
    const other = billing === 'monthly' ? 'oneTime' : 'monthly';
    const o = service?.pricing?.[other];
    return { state: 'unavailable', text: o && o.enabled !== false ? (billing === 'monthly' ? 'One-time only' : 'Monthly only') : 'On request' };
  }
  if (p.amount === null || p.amount === undefined || p.amount === '') return { state: 'custom', text: 'Custom quote', note: p.note };
  return {
    state: 'price',
    prefix: p.from ? 'From' : '',
    text: formatMoney(Number(p.amount), service.currency || 'ZAR'),
    suffix: billing === 'monthly' ? '/ month' : 'once-off',
    setup: billing === 'monthly' && p.setup !== null && p.setup !== undefined && p.setup !== '' ? formatMoney(Number(p.setup), service.currency || 'ZAR') : '',
    note: p.note,
  };
}
