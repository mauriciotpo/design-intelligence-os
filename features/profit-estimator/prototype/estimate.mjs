// Profit Estimator calculation for the synthetic fixture. Rules follow the Figma tooltip copy:
// total cost = bid incl. VAT + BCA fee + government fees + transport;
// potential profit = resale low and high estimates − total cost.

const group = (value, separator) => String(Math.trunc(Math.abs(value))).replace(/\B(?=(\d{3})+(?!\d))/g, separator);
const sign = value => (value < 0 ? '−' : '');

// The Figma reference mixes number formats. Each formatter reproduces one of them so the format
// can be unified in a single place once the owner decides.
export const format = {
  // Headline tiles and tooltips: €16.470
  headline: value => `${sign(value)}€${group(Math.round(value), '.')}`,
  // Breakdown rows: €11,650.00
  amount: value => {
    const cents = Math.round(Math.abs(value) * 100);
    return `${sign(value)}€${group(Math.trunc(cents / 100), ',')}.${String(cents % 100).padStart(2, '0')}`;
  },
  // Entered values follow the VDP current bid: €60.000
  entered: value => `€${group(value, '.')}`,
  // Profit tiles: €3.5k
  compact: value => `${sign(value)}€${(Math.round(Math.abs(value) / 100) / 10).toFixed(1)}k`
};

export const profitRange = profit => `${format.compact(profit.low)} ~ ${format.compact(profit.high)}`;

// Live input mask for euro amounts: keeps digits only (max 9), drops leading zeros and shows
// "€" with dot thousands, like the VDP current bid. Returns the masked text and the caret
// position that keeps the same number of digits to its left.
export function maskEuro(raw, caret = raw.length) {
  const digitsBefore = raw.slice(0, caret).replace(/\D/g, '').length;
  const digits = raw.replace(/\D/g, '').replace(/^0+(?=\d)/, '').slice(0, 9);
  if (!digits || /^0+$/.test(digits)) return {text: digits ? '€0' : '', caret: digits ? 2 : 0, value: digits ? 0 : null};
  const text = `€${digits.replace(/\B(?=(\d{3})+(?!\d))/g, '.')}`;
  let seen = 0, position = 1;
  const wanted = Math.min(digitsBefore, digits.length);
  while (position < text.length && seen < wanted) { if (/\d/.test(text[position])) seen += 1; position += 1; }
  return {text, caret: wanted === 0 ? 1 : position, value: Number(digits)};
}

// Accepts "60000", "60,000", "60.000" or "€ 60 000". Returns a positive whole number of euros or null.
export function parseEuro(text) {
  if (typeof text !== 'string') return null;
  const cleaned = text.replace(/[€\s]/g, '');
  if (!/^\d{1,3}([.,]\d{3})*$|^\d+$/.test(cleaned)) return null;
  const value = Number(cleaned.replace(/[.,]/g, ''));
  return Number.isSafeInteger(value) && value > 0 ? value : null;
}

export function estimate(fixture, {country = fixture.defaultCountry, transport = 'bca', ownTransport = 0} = {}) {
  const destination = fixture.countries[country];
  if (!destination) throw new Error(`No fixture values for delivery country ${country}`);
  if (!['bca', 'own'].includes(transport)) throw new Error('Transport must be bca or own');
  if (transport === 'own' && !(Number.isFinite(ownTransport) && ownTransport >= 0)) throw new Error('Own transport must be zero or more');
  const {bidExclVat, vat, currentBidInclVat} = fixture.lot;
  if (bidExclVat + vat !== currentBidInclVat) throw new Error('Fixture bid excl. VAT and VAT must add up to the current bid');
  const transportCost = transport === 'bca' ? destination.bcaTransport : ownTransport;
  const lines = [
    {id: 'bid', label: 'Bid excl. VAT', amount: bidExclVat},
    {id: 'vat', label: 'VAT', amount: vat},
    {id: 'fee', label: 'BCA fee', amount: fixture.bcaFee},
    {id: 'government', label: 'Government fees (example)', amount: destination.governmentFees},
    {id: 'transport', label: transport === 'bca' ? 'BCA transport (example)' : 'Your transport cost', amount: transportCost}
  ];
  const total = lines.reduce((sum, line) => sum + line.amount, 0);
  return {country: destination.name, transport, lines, total,
    profit: {low: fixture.resale.low - total, high: fixture.resale.high - total}};
}
