import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';

/**
 * VIEW LAYER (pure presentational component)
 * A circular button that flips the From/To currencies.
 */
export default function SwapButton({ onPress }) {
  return (
    <TouchableOpacity
      style={styles.button}
      onPress={onPress}
      activeOpacity={0.7}
      accessibilityLabel="Swap currencies"
    >
      <Text style={styles.icon}>⇅</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    alignSelf: 'center',
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#1E3A5F',
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 3,
  },
  icon: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '700',
  },
});
