# 🎰 Lottery Number Generator

An intelligent lottery number generator built with React, TypeScript, and Vite. This application generates optimized number combinations using statistical analysis to potentially improve your odds of winning.

## Features

### 🎯 Smart Number Generation

- Generates 5 unique numbers (1-50) and 2 Euro numbers (1-12)
- Uses advanced probability logic to filter combinations
- Multiple validation rules based on historical winning patterns

### 📊 Statistical Optimization

The generator applies five key filters to each combination:

1. **Even/Odd Balance** - Avoids all even or all odd numbers
2. **Consecutive Number Limits** - Prevents too many consecutive numbers
3. **High/Low Distribution** - Ensures mix from both ranges (1-25 and 26-50)
4. **Number Spread** - Prevents clustering in same decade
5. **Sum Optimization** - Targets historically favorable sum ranges (75-175)

### 🔢 Multiple Combinations

- Generate 1-10 combinations at once
- Easy dropdown selector for combination count
- Each combination displayed in its own card

### ⚙️ Auto-Generation Mode

- Toggle automatic generation every 2 seconds
- Watch numbers generate continuously
- Perfect for exploring different combinations

### 📈 Real-Time Statistics

- Track how many combinations are displayed
- Count total generations
- Live updates as numbers change

## Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

## Usage

1. **Select Combinations**: Choose how many combinations you want (1-10)
2. **Generate**: Click "Generate New Numbers" for instant results
3. **Auto-Generate**: Enable continuous generation to explore more options
4. **Review**: Each combination is validated against statistical filters

## Technology Stack

- **React 19** - UI framework
- **TypeScript** - Type safety
- **Vite** - Fast build tool
- **CSS3** - Modern styling with animations

## How It Works

The generator creates combinations and validates them against statistical patterns found in historical lottery data. While all combinations have equal mathematical probability, this approach:

- Avoids patterns that rarely appear in actual draws
- Reduces commonly played combinations (fewer people to share jackpot with)
- Ensures balanced, well-distributed number selections

## Note

This is a tool for entertainment and statistical exploration. Lottery games are games of chance, and no system can guarantee winning. Play responsibly.

## License

MIT
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
globalIgnores(['dist']),
{
files: ['**/*.{ts,tsx}'],
extends: [
// Other configs...
// Enable lint rules for React
reactX.configs['recommended-typescript'],
// Enable lint rules for React DOM
reactDom.configs.recommended,
],
languageOptions: {
parserOptions: {
project: ['./tsconfig.node.json', './tsconfig.app.json'],
tsconfigRootDir: import.meta.dirname,
},
// other options...
},
},
])

```

```
