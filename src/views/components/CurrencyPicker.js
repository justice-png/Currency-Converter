import React from 'react';
import { View, Text, StyleSheet, Platform } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import { CURRENCIES } from '../../constants/currencies';

/**
 * VIEW LAYER (pure presentational component)
 * Renders a labeled dropdown for choosing one of the 8 supported
 * currencies. Receives everything via props — no state, no API calls.
 */
export default function CurrencyPicker({ label, selectedCode, onChange }) {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>
      <View style={styles.pickerWrapper}>
        <Picker
          selectedValue={selectedCode}
          onValueChange={onChange}
          style={styles.picker}
          dropdownIconColor="#1E3A5F"
        >
          {CURRENCIES.map((currency) => (
            <Picker.Item
              key={currency.code}
              label={`${currency.flag}  ${currency.code} - ${currency.name}`}
              value={currency.code}
            />
          ))}
        </Picker>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
    color: '#5A6B7A',
    marginBottom: 6,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  pickerWrapper: {
    backgroundColor: '#F2F5F8',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#DDE5EC',
    overflow: 'hidden',
    justifyContent: 'center',
  },
  picker: {
    color: '#1E3A5F',
    ...Platform.select({
      android: { height: 50 },
      ios: {},
    }),
  },
});
