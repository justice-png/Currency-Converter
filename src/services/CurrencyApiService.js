/**
 * SERVICE LAYER (part of the "Model" side of MVVM)
 * -------------------------------------------------
 * Wraps all network access to Fawaz Ahmed's free, open-source
 * Currency API: https://github.com/fawazahmed0/currency-api
 *
 * The API is a static JSON mirror served from two independent CDNs.
 * We try the primary host first and automatically fall back to the
 * secondary host if the first request fails (offline mirror, CDN
 * hiccup, etc.), which makes the app noticeably more reliable without
 * any extra work from the ViewModel.
 *
 * Endpoint shape:
 *   GET /v1/currencies/{base}.json           -> latest rates
 *   GET /v1/currencies/{base}.min.json       -> latest rates (minified)
 *   GET /{date}/v1/currencies/{base}.json    -> historical rates
 *
 * Response shape (example, base = "usd"):
 *   {
 *     "date": "2026-07-16",
 *     "usd": { "eur": 0.92, "jpy": 157.3, "ghs": 15.4, ... }
 *   }
 */

const PRIMARY_HOST = 'https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest';
const FALLBACK_HOST = 'https://latest.currency-api.pages.dev';

const REQUEST_TIMEOUT_MS = 8000;

/**
 * Fetch with a manual timeout, since React Native's fetch has no
 * built-in timeout option.
 */
async function fetchWithTimeout(url, timeoutMs = REQUEST_TIMEOUT_MS) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const response = await fetch(url, { signal: controller.signal });
    if (!response.ok) {
      throw new Error(`Request failed with status ${response.status}`);
    }
    return await response.json();
  } finally {
    clearTimeout(timer);
  }
}

/**
 * Tries the primary host, then the fallback host.
 * @param {string} path - e.g. "v1/currencies/usd.json" or "2026-01-01/v1/currencies/usd.json"
 */
async function fetchFromMirrors(path) {
  try {
    return await fetchWithTimeout(`${PRIMARY_HOST}/${path}`);
  } catch (primaryError) {
    try {
      return await fetchWithTimeout(`${FALLBACK_HOST}/${path}`);
    } catch (fallbackError) {
      throw new Error(
        `Unable to reach currency rate service (primary: ${primaryError.message}, fallback: ${fallbackError.message})`
      );
    }
  }
}

/**
 * Fetches the latest exchange rates for a given base currency.
 * @param {string} baseCurrencyCode - e.g. "USD"
 * @returns {Promise<{date: string, rates: Object.<string, number>}>}
 */
export async function fetchLatestRates(baseCurrencyCode) {
  const base = baseCurrencyCode.toLowerCase();
  const data = await fetchFromMirrors(`v1/currencies/${base}.json`);
  return {
    date: data.date,
    rates: data[base],
  };
}

/**
 * Fetches historical exchange rates for a given base currency on a
 * specific date.
 * @param {string} baseCurrencyCode - e.g. "USD"
 * @param {string} date - "YYYY-MM-DD"
 * @returns {Promise<{date: string, rates: Object.<string, number>}>}
 */
export async function fetchHistoricalRates(baseCurrencyCode, date) {
  const base = baseCurrencyCode.toLowerCase();
  const data = await fetchFromMirrors(`${date}/v1/currencies/${base}.json`);
  return {
    date: data.date,
    rates: data[base],
  };
}

/**
 * Convenience helper: fetches just the single from->to rate.
 * @param {string} fromCode
 * @param {string} toCode
 * @returns {Promise<{date: string, rate: number}>}
 */
export async function fetchRate(fromCode, toCode) {
  const { date, rates } = await fetchLatestRates(fromCode);
  const rate = rates[toCode.toLowerCase()];
  if (rate === undefined) {
    throw new Error(`No rate available for ${fromCode} -> ${toCode}`);
  }
  return { date, rate };
}
