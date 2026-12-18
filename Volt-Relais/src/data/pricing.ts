import stock from './stock.json';

export type Offer = typeof stock[number];
export const fleetSize = stock.reduce((total, offer) => total + offer.fleet, 0);
export function offerFor(id: number) {
  const row = stock.find(offer => offer.id === id);
  if (!row) throw new Error('Référence absente de la grille tarifaire');
  return row;
}
export function fcfa(amount: number) {
  return new Intl.NumberFormat('fr-FR').format(amount).replace(/[\u00a0\u202f]/g, ' ') + ' FCFA';
}
export function estimate(id: number, buy: boolean, days = 1) {
  const offer = offerFor(id);
  if (buy) return offer.sale;
  if (!Number.isInteger(days) || days < 1 || days > 365) return null;
  return offer.daily * days;
}
