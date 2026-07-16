# Currency Converter App

A simple, functional React Native currency converter supporting **8 currencies**:
GHS, USD, EUR, JPY, GBP, NGN, ZAR, CAD — with live rates from
[Fawaz Ahmed's Currency API](https://github.com/fawazahmed0/currency-api) (free, no API key required).

## Features

- Select **From** / **To** currency via dropdowns
- Enter an amount and get an instant conversion
- **Swap** button to flip From ⇄ To in one tap
- Live exchange rates with automatic fallback between two CDN mirrors
- Loading and error states
- Manual "Refresh Rate" action

## Architecture (MVVM)

```
src/
  models/
    Currency.js                       # Data shapes + createConversionResult() helper
  constants/
    currencies.js                     # The 8 supported currencies
  services/
    CurrencyApiService.js             # All network calls to the Currency API
  viewmodels/
    useCurrencyConverterViewModel.js  # Business logic + state, as a custom hook
  views/
    CurrencyConverterScreen.js        # Container screen — wires ViewModel to UI
    components/
      CurrencyPicker.js               # Dropdown
      SwapButton.js                   # Flip From/To
      AmountInput.js                  # Numeric input
      ResultDisplay.js                # Shows result / loading / error
App.js                                # Entry point
```

**How the layers map to MVVM:**

| Layer | Files | Responsibility |
|---|---|---|
| **Model** | `models/`, `constants/` | Plain data shapes and static reference data. No logic, no I/O. |
| **Service** (Model's data source) | `services/CurrencyApiService.js` | Talks to the network. Nothing else in the app calls `fetch` directly. |
| **ViewModel** | `viewmodels/useCurrencyConverterViewModel.js` | A custom React hook holding all state (`amount`, `fromCurrency`, `toCurrency`, `isLoading`, `error`, `conversionResult`) and all actions (`swapCurrencies`, `updateAmount`, `refreshRate`). It calls the Service and shapes data via the Model, but knows nothing about how anything is drawn on screen. |
| **View** | `views/` | `CurrencyConverterScreen.js` is the only component that calls the ViewModel hook. Everything under `views/components/` is a "dumb" presentational component that only receives props — no state, no API calls, no business logic. |

This separation means you can, for example, swap `fetch` for `axios` inside
`CurrencyApiService.js`, or completely restyle the UI, without touching the
other layers at all.

## API used

[Fawaz Ahmed's Currency API](https://github.com/fawazahmed0/currency-api) is a
free, open-source, static JSON API (no key, no rate limit) mirrored on two
CDNs. The service layer calls the primary host and automatically falls back
to the secondary host if the first one is unreachable:

- Primary: `https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/{base}.json`
- Fallback: `https://latest.currency-api.pages.dev/v1/currencies/{base}.json`
- Historical: same paths prefixed with a date, e.g. `.../2024-01-01/v1/currencies/usd.json`

`fetchHistoricalRates()` is already included in `CurrencyApiService.js` if you
want to add a "rate on a specific date" feature later.

## Setup Instructions

### Prerequisites
- Node.js 18+
- A working React Native environment for the platform you're targeting:
  - **Android**: Android Studio + an emulator or device, JDK 17
  - **iOS** (macOS only): Xcode + CocoaPods
- Follow the official React Native environment setup guide once if you haven't
  before: https://reactnative.dev/docs/environment-setup ("React Native CLI Quickstart" tab)

### 1. Install dependencies
```bash
cd currency-converter-app
npm install
```

### 2. iOS only — install native pods
```bash
cd ios && pod install && cd ..
```
(This project doesn't ship an `ios/` or `android/` native folder since it was
generated as a source-only template. If you don't already have one, create it
in a fresh RN project shell first — see "Adding native folders" below.)

### 3. Run the app

**Android:**
```bash
npm run android
```

**iOS:**
```bash
npm run ios
```

**Metro bundler** (if it doesn't start automatically):
```bash
npm start
```

### Adding native folders (first-time setup only)

Because this codebase is source-only (`App.js`, `index.js`, `src/`), if you
don't already have `ios/` and `android/` native project folders, generate them
once via the community CLI in an empty scratch directory and copy them in:

```bash
npx @react-native-community/cli init CurrencyConverterAppScaffold --version 0.74.5
# then copy the generated ios/ and android/ folders into this project
```

After copying, make sure `android/app/src/main/java/.../MainActivity` and
`ios/*/AppDelegate` reference the app name `CurrencyConverterApp` (matching
`app.json`), then run step 3 above.

### 4. Install the currency picker dependency
Already listed in `package.json` (`@react-native-picker/picker`), installed by
`npm install` in step 1. For iOS, this needs `pod install` (step 2) since it
includes native code.

## Notes / possible next steps
- Add pull-to-refresh on the screen for a more native feel
- Cache the last-fetched rates in `AsyncStorage` so the app has something to
  show immediately on next launch, before the network call resolves
- Add a historical-rate chart using `fetchHistoricalRates()`, which is already
  implemented in the service layer
- Add unit tests for `createConversionResult()` (pure function, easy to test)
  and the ViewModel hook using `@testing-library/react-hooks`
