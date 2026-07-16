import React from 'react';
import { View, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { getCurrencyByCode } from '../../constants/currencies';

/**
 * VIEW LAYER (pure presentational component)
 * Displays the converted amount, the current rate, loading spinner,
 * or an error message — driven entirely by props from the ViewModel.
 */
export default function ResultDisplay({ result, isLoading, error }) {
  if (isLoading) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="small" color="#1E3A5F" />
        <Text style={styles.loadingText}>Fetching latest rate…</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={[styles.container, styles.errorContainer]}>
        <Text style={styles.errorText}>⚠ {error}</Text>
      </View>
    );
  }

  if (!result) return null;

  const toCurrency = getCurrencyByCode(result.to);
  const fromCurrency = getCurrencyByCode(result.from);

  return (
    <View style={styles.container}>
      <Text style={styles.resultAmount}>
        {toCurrency?.symbol} {formatNumber(result.convertedAmount)}
      </Text>
      <Text style={styles.rateText}>
        1 {result.from} = {result.rate} {result.to}
        {fromCurrency ? ` (${fromCurrency.name})` : ''}
      </Text>
      {result.date ? (
        <Text style={styles.dateText}>Rate date: {result.date}</Text>
      ) : null}
    </View>
  );
}

function formatNumber(value) {
  return value.toLocaleString(undefined, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 4,
  });
}

const styles = StyleSheet.create({
  container: {
    marginTop: 20,
    padding: 20,
    borderRadius: 16,
    backgroundColor: '#1E3A5F',
    alignItems: 'center',
    minHeight: 100,
    justifyContent: 'center',
  },
  resultAmount: {
    fontSize: 32,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  rateText: {
    marginTop: 8,
    fontSize: 13,
    color: '#B8C6D4',
  },
  dateText: {
    marginTop: 4,
    fontSize: 11,
    color: '#8298AA',
  },
  loadingText: {
    marginTop: 8,
    color: '#FFFFFF',
    fontSize: 13,
  },
  errorContainer: {
    backgroundColor: '#5F2A2A',
  },
  errorText: {
    color: '#FFD9D9',
    fontSize: 14,
    textAlign: 'center',
  },
});
