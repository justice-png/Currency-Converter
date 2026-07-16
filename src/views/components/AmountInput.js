import React from 'react';
import { View, Text, TextInput, StyleSheet } from 'react-native';

/**
 * VIEW LAYER (pure presentational component)
 * Numeric text field for entering the amount to convert.
 */
export default function AmountInput({ value, onChangeText, currencySymbol }) {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>Amount</Text>
      <View style={styles.inputWrapper}>
        <Text style={styles.symbol}>{currencySymbol}</Text>
        <TextInput
          style={styles.input}
          value={value}
          onChangeText={onChangeText}
          keyboardType="decimal-pad"
          placeholder="0.00"
          placeholderTextColor="#9AA7B2"
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 4,
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
    color: '#5A6B7A',
    marginBottom: 6,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F2F5F8',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#DDE5EC',
    paddingHorizontal: 14,
  },
  symbol: {
    fontSize: 20,
    color: '#1E3A5F',
    marginRight: 8,
    fontWeight: '600',
  },
  input: {
    flex: 1,
    fontSize: 24,
    paddingVertical: 12,
    color: '#1E3A5F',
    fontWeight: '600',
  },
});
