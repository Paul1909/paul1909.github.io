// Figures quoted in the video (asking prices and rents, October 2026, Immobiliare.it). €/m² and €/m² per month.
export const CITIES = {
  mi: { name: 'Milano', price: 5666, rent: 22.52 },
  rm: { name: 'Roma', price: 3895, rent: 19.75 },
  na: { name: 'Napoli', price: 3044, rent: 15.77 },
  ge: { name: 'Genova', price: 1891, rent: 11.26 },   // not in the video: same source, same month
};
// Results stated in the video after 20 years: [buyer, renter]. Rounded ones were rounded by the author.
export const VIDEO = { mi60: [514358, 303300], rm60: [416114, 154024], na60: [335000, 122631], mi85: [728000, 430000] };
export const BASE = { rate: 3.6, home: 2, etf: 6, maint: 0.8 };
export const YEARS = 20;
const RENT_GROWTH = 0.02, DOWN = 0.2, TAX = 0.26;
const AGENCY = 0.0366;                 // 3% + VAT, on buying and on selling
const ETF_COSTS = 0.4;                 // fund costs + stamp duty, % a year
const FEES_PCT = 0.0466, FEES_FIX = 4915; // agency, notary, taxes: matches the 88,749 € the video gives for Milan
export const fees = price => price * FEES_PCT + FEES_FIX;

// Two lives with the same monthly budget: whoever spends less that month invests the difference.
export function simulate({ price, rent, rate = 3.6, home = 2, etf = 6, maint = 0.8, invest = true }) {
  const n = YEARS * 12, loan = price * (1 - DOWN), i = rate / 1200;
  const pay = i ? loan * i / (1 - (1 + i) ** -n) : loan / n;
  const upfront = price * DOWN + fees(price), g = (1 + (etf - ETF_COSTS) / 100) ** (1 / 12);
  const net = (v, paid) => v - Math.max(0, v - paid) * TAX;
  let debt = loan, own = 0, ownPaid = 0, ren = upfront, renPaid = upfront;
  const rows = [{ year: 0, value: price, debt, equity: price - debt, savings: 0, buyer: price - debt, sold: price - debt - price * AGENCY, renter: ren }];
  for (let y = 0; y < YEARS; y++) {
    const r = rent * (1 + RENT_GROWTH) ** y, m = price * (1 + home / 100) ** y * maint / 1200;
    let interest = 0;
    for (let k = 0, d = debt; k < 12; k++) { interest += d * i; d -= pay - d * i; }
    const deduction = Math.min(interest, 4000) * 0.19 / 12;
    for (let k = 0; k < 12; k++) {
      debt -= pay - debt * i;
      const gap = pay + m - deduction - r;
      own *= g; ren *= g;
      if (gap < 0) { own -= gap; ownPaid -= gap; }
      else if (invest) { ren += gap; renPaid += gap; }
    }
    const value = price * (1 + home / 100) ** (y + 1), d = Math.max(0, debt), savings = net(own, ownPaid);
    rows.push({ year: y + 1, value, debt: d, equity: value - d, savings, buyer: value - d + savings, sold: value * (1 - AGENCY) - d + savings, renter: net(ren, renPaid) });
  }
  return { rows, pay, upfront, fees: fees(price), rent };
}
// First year from which buying stays ahead even after paying the agency to sell. null = never within 20 years.
export function firstYear(rows) {
  let y = null;
  for (let k = YEARS; k > 0 && rows[k].sold > rows[k].renter; k--) y = k;
  return y;
}
// Gross yearly return the renter needs to draw level after 20 years.
export function breakEven(p) {
  let a = -10, b = 40;
  for (let k = 0; k < 40; k++) { const m = (a + b) / 2, l = simulate({ ...p, etf: m }).rows[YEARS]; if (l.renter < l.buyer) a = m; else b = m; }
  return a;
}
