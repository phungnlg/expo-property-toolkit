# expo-property-toolkit

Utility app pattern for Italian property buyers (DolceRight-style scope). 5-tab nav, three interactive calculators, a branching permit decision tree, a Prima Casa deadline countdown and a Google Sheets-backed professional directory with region filtering.

## Stack

- Expo (managed) + Expo Router + TypeScript
- 5-tab navigation (`(tabs)/`)
- PapaParse to consume a published Google Sheet CSV
- Pure-function calculator + decision-tree modules under `src/`
- Zustand draft store for calculator inputs (so users don't lose progress on tab switch)

## What's inside

### Calculators
- **IMU property tax** - rendita catastale × 1.05 × 1.6 × aliquota (with Prima vs Seconda Casa branching)
- **Milestone payment builder** - reservation / preliminare / rogito splits with running balance
- **Piano Casa volume** - existing volume × bonus % per region, cap-aware

### Decision tree
- **Permit selector** - 3 yes/no nodes → CILA / SCIA / Permesso di Costruire

### Deadline tracker
- Prima Casa 18-month countdown with date input, days/weeks display

### Directory
- Loads published Google Sheet (`docs.google.com/spreadsheets/d/{id}/export?format=csv`)
- Region filter chips, search by name/profession
- Offline fallback to last cached CSV

## Layout

```
app/(tabs)/_layout.tsx          5 tabs
app/(tabs)/index.tsx            home
app/(tabs)/calculators.tsx
app/(tabs)/permits.tsx          decision tree
app/(tabs)/deadlines.tsx
app/(tabs)/directory.tsx
app/calc/imu.tsx, milestone.tsx, piano-casa.tsx
src/calc/imu.ts, milestone.ts, piano-casa.ts
src/tree/permits.ts
src/sheet/sheet.ts              Google Sheet CSV loader
```

## Keywords

React Native, Expo, TypeScript, iOS, Android, Cross-platform, Expo Router, Property, Real Estate, Italy, DolceRight-style, Calculator, IMU, Property Tax, Milestone Payment, Piano Casa, Decision Tree, Branching Logic, Permit Selector, CILA, SCIA, Permesso di Costruire, Deadline Countdown, Prima Casa, Google Sheets, Glide-like, CSV Import, papaparse, Directory, Region Filter, Zustand, AsyncStorage, Offline Cache, Mobile
