import React from 'react';
import { StatusBar } from 'react-native';
import CurrencyConverterScreen from './src/views/CurrencyConverterScreen';

export default function App() {
  return (
    <>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />
      <CurrencyConverterScreen />
    </>
  );
}
