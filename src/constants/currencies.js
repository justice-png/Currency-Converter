/**
 * The 8 currencies supported by this app.
 *
 * Chosen set: GHS (required home currency), USD, EUR, JPY (required),
 * plus GBP, NGN, ZAR, CAD — all confirmed available on Fawaz Ahmed's
 * Currency API, and a mix likely to be relevant to a Ghana-based user
 * (NGN, ZAR = regional African currencies; GBP, CAD = major trading
 * partners).
 */
export const CURRENCIES = [
  { code: 'GHS', name: 'Ghanaian Cedi', symbol: 'GH₵', flag: '🇬🇭' },
  { code: 'USD', name: 'US Dollar', symbol: '$', flag: '🇺🇸' },
  { code: 'EUR', name: 'Euro', symbol: '€', flag: '🇪🇺' },
  { code: 'JPY', name: 'Japanese Yen', symbol: '¥', flag: '🇯🇵' },
  { code: 'GBP', name: 'British Pound', symbol: '£', flag: '🇬🇧' },
  { code: 'NGN', name: 'Nigerian Naira', symbol: '₦', flag: '🇳🇬' },
  { code: 'ZAR', name: 'South African Rand', symbol: 'R', flag: '🇿🇦' },
  { code: 'CAD', name: 'Canadian Dollar', symbol: 'CA$', flag: '🇨🇦' },
];

export const DEFAULT_FROM_CURRENCY = 'USD';
export const DEFAULT_TO_CURRENCY = 'GHS';

export function getCurrencyByCode(code) {
  return CURRENCIES.find((c) => c.code === code.toUpperCase());
}
