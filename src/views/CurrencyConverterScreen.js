import React from 'react';
import {
  SafeAreaView,
  ScrollView,
  View,
  Text,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  TouchableOpacity,
} from 'react-native';
import { useCurrencyConverterViewModel } from '../viewmodels/useCurrencyConverterViewModel';
import { getCurrencyByCode } from '../constants/currencies';
import CurrencyPicker from './components/CurrencyPicker';
import SwapButton from './components/SwapButton';
import AmountInput from './components/AmountInput';
import ResultDisplay from './components/ResultDisplay';

/**
 * VIEW LAYER (screen / container component)
 * -------------------------------------------
 * This is the ONLY component that talks to the ViewModel. It reads
 * state and actions from useCurrencyConverterViewModel() and passes
 * plain props down to dumb presentational components. It contains no
 * business logic and no direct API calls of its own.
 */
export default function CurrencyConverterScreen() {
  const {
    fromCurrency,
    toCurrency,
    amount,
    isLoading,
    error,
    conversionResult,
    setFromCurrency,
    setToCurrency,
    updateAmount,
    swapCurrencies,
    refreshRate,
  } = useCurrencyConverterViewModel();

  const fromCurrencyInfo = getCurrencyByCode(fromCurrency);

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.flex}
      >
        <ScrollView contentContainerStyle={styles.scrollContent}>
          <Text style={styles.title}>Currency Converter</Text>
          <Text style={styles.subtitle}>
            Live rates powered by Fawaz Ahmed's Currency API
          </Text>

          <View style={styles.card}>
            <AmountInput
              value={amount}
              onChangeText={updateAmount}
              currencySymbol={fromCurrencyInfo?.symbol}
            />

            <View style={styles.pickerRow}>
              <CurrencyPicker
                label="From"
                selectedCode={fromCurrency}
                onChange={setFromCurrency}
              />
            </View>

            <SwapButton onPress={swapCurrencies} />

            <View style={styles.pickerRow}>
              <CurrencyPicker
                label="To"
                selectedCode={toCurrency}
                onChange={setToCurrency}
              />
            </View>

            <ResultDisplay
              result={conversionResult}
              isLoading={isLoading}
              error={error}
            />

            <TouchableOpacity
              style={styles.refreshButton}
              onPress={refreshRate}
              disabled={isLoading}
            >
              <Text style={styles.refreshButtonText}>
                Refresh Rate
              </Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  flex: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    padding: 20,
    paddingTop: 30,
  },
  title: {
    fontSize: 26,
    fontWeight: '700',
    color: '#1E3A5F',
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 12,
    color: '#8298AA',
    textAlign: 'center',
    marginTop: 4,
    marginBottom: 24,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 4,
  },
  pickerRow: {
    marginBottom: 4,
  },
  refreshButton: {
    marginTop: 16,
    alignSelf: 'center',
    paddingVertical: 8,
    paddingHorizontal: 16,
  },
  refreshButtonText: {
    color: '#1E3A5F',
    fontSize: 13,
    fontWeight: '600',
    textDecorationLine: 'underline',
  },
});
