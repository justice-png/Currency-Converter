import { useState, useCallback, useEffect, useMemo, useRef } from 'react';
import { fetchLatestRates } from '../services/CurrencyApiService';
import { createConversionResult } from '../models/Currency';
import {
  DEFAULT_FROM_CURRENCY,
  DEFAULT_TO_CURRENCY,
} from '../constants/currencies';

/**
 * VIEWMODEL LAYER
 * ---------------
 * In React, a custom hook is the idiomatic equivalent of an MVVM
 * ViewModel: it owns all mutable state and business logic, exposes a
 * plain data/action interface to the View, and has zero knowledge of
 * how anything is actually rendered. The View (screen component) only
 * ever calls functions and reads values returned from here — it never
 * touches the API service or does math directly.
 *
 * Responsibilities:
 *  - Hold the current from/to currency, amount, and result
 *  - Fetch rates from the Service layer and cache them per base currency
 *  - Recompute the conversion whenever an input changes
 *  - Expose loading / error state so the View can render feedback
 */
export function useCurrencyConverterViewModel() {
  const [fromCurrency, setFromCurrency] = useState(DEFAULT_FROM_CURRENCY);
  const [toCurrency, setToCurrency] = useState(DEFAULT_TO_CURRENCY);
  const [amount, setAmount] = useState('1');
  const [rateDate, setRateDate] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  // Cache of { [BASE_CODE]: { date, rates } } so swapping/re-typing an
  // amount doesn't trigger a redundant network call.
  const rateCache = useRef({});

  const [currentRate, setCurrentRate] = useState(null);

  const loadRateFor = useCallback(async (baseCode) => {
    const cached = rateCache.current[baseCode];
    if (cached) return cached;

    const result = await fetchLatestRates(baseCode);
    rateCache.current[baseCode] = result;
    return result;
  }, []);

  const refreshRate = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const { date, rates } = await loadRateFor(fromCurrency);
      const rate = rates[toCurrency.toLowerCase()];
      if (rate === undefined) {
        throw new Error(`No rate found for ${fromCurrency} → ${toCurrency}`);
      }
      setCurrentRate(rate);
      setRateDate(date);
    } catch (err) {
      setError(err.message || 'Failed to fetch exchange rate.');
      setCurrentRate(null);
    } finally {
      setIsLoading(false);
    }
  }, [fromCurrency, toCurrency, loadRateFor]);

  // Re-fetch whenever the currency pair changes.
  useEffect(() => {
    refreshRate();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fromCurrency, toCurrency]);

  const conversionResult = useMemo(() => {
    if (currentRate === null) return null;
    return createConversionResult(
      fromCurrency,
      toCurrency,
      amount,
      currentRate,
      rateDate
    );
  }, [fromCurrency, toCurrency, amount, currentRate, rateDate]);

  const swapCurrencies = useCallback(() => {
    setFromCurrency((prevFrom) => {
      setToCurrency(prevFrom);
      return toCurrency;
    });
  }, [toCurrency]);

  const updateAmount = useCallback((text) => {
    // Allow empty string, digits, and a single decimal point only.
    const sanitized = text.replace(/[^0-9.]/g, '');
    const parts = sanitized.split('.');
    const normalized =
      parts.length > 2 ? `${parts[0]}.${parts.slice(1).join('')}` : sanitized;
    setAmount(normalized);
  }, []);

  return {
    // State
    fromCurrency,
    toCurrency,
    amount,
    isLoading,
    error,
    conversionResult,
    rateDate,

    // Actions
    setFromCurrency,
    setToCurrency,
    updateAmount,
    swapCurrencies,
    refreshRate,
  };
}
