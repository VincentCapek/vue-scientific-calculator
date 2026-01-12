# Scientific Calculator - Casio fx-991EX Inspired

A fully-featured scientific calculator web application inspired by the Casio fx-991EX, built with Vue 3, Vite, and TypeScript.

![Calculator Preview](preview.png)

## Features

### Display
- **LCD-style display** with pale green background
- **Mode indicator** showing DEG/RAD for angle calculations
- **SHIFT indicator** that highlights when shift mode is active
- **Expression line** showing the current input
- **Result line** with large, monospace font
- Automatic scientific notation for very large/small numbers

### Calculator Functions

#### Basic Arithmetic
- Addition (`+`), Subtraction (`−`), Multiplication (`×`), Division (`÷`)
- Power operator (`^`) with **right-associativity** (e.g., `2^3^2 = 2^(3^2) = 512`)
- Percent (`%`): Converts to decimal (e.g., `50% = 0.5`)
- Parentheses for grouping expressions

#### Constants
- **π** (Pi): `3.14159...`
- **e** (Euler's number): `2.71828...`

#### Basic Functions
- **abs(x)**: Absolute value (`|x|` button)
- **square(x)**: Square (`x²` button)
- **sqrt(x)**: Square root (SHIFT + `x²`)
- **fact(x)**: Factorial (`x!` button) - integers ≥ 0 only
- **pow10(x)**: 10^x (`10^x` button)
- **log10(x)**: Base-10 logarithm (SHIFT + `10^x`)
- **exp(x)**: e^x (`e^x` button)
- **ln(x)**: Natural logarithm (SHIFT + `e^x`)

#### Trigonometric Functions
Support both **DEG** and **RAD** modes (toggle with MODE button):
- **sin, cos, tan**: Standard trigonometric functions
- **asin, acos, atan**: Inverse trig functions (SHIFT + trig button)

#### Hyperbolic Functions
- **sinh, cosh, tanh**: Hyperbolic functions
- **asinh, acosh, atanh**: Inverse hyperbolic functions (SHIFT + hyperbolic button)

#### Special Functions
- **RAN#**: Random number generator (0 to 1)
- **ANS**: Insert last answer
- **AC**: All Clear - reset calculator
- **DEL**: Delete last character/token

### Operator Precedence & Associativity

The calculator follows standard mathematical precedence rules:

1. **Unary operators** (unary minus, percent): Precedence 4
2. **Power** (`^`): Precedence 3, **right-associative**
3. **Multiplication, Division, Percent**: Precedence 2
4. **Addition, Subtraction**: Precedence 1

#### Right-Associativity of Power

The power operator is **right-associative**, meaning:
- `2^3^2` is evaluated as `2^(3^2) = 2^9 = 512`
- NOT as `(2^3)^2 = 8^2 = 64`

This matches the behavior of scientific calculators like the Casio fx-991EX.

### Percent Operator Rules

The percent operator (`%`) converts a number to its decimal equivalent:
- `50% = 0.5`
- `100+20% = 100.2` (adds 20% as 0.2)

**Implementation**: The `%` operator is treated as a **unary postfix operator** that divides the preceding number by 100.

### Keyboard Shortcuts

| Key | Action |
|-----|--------|
| `0-9` | Digits |
| `.` | Decimal point |
| `+` | Addition |
| `-` | Subtraction (also unary minus) |
| `*` | Multiplication |
| `/` | Division |
| `^` | Power |
| `%` | Percent |
| `(` `)` | Parentheses |
| `Enter` | Evaluate expression (`=`) |
| `Escape` | All Clear (`AC`) |
| `Backspace` | Delete last character (`DEL`) |

## Technology Stack

- **Vue 3** - Progressive JavaScript framework
- **Vite** - Fast build tool and dev server
- **TypeScript** - Type-safe JavaScript
- **Vitest** - Fast unit testing framework
- **Custom Math Evaluator** - No external math libraries like mathjs

## Architecture

### Project Structure

```
calculator-vue/
├── src/
│   ├── components/
│   │   ├── CalcButton.vue         # Reusable button component
│   │   ├── DisplayPanel.vue       # LCD display
│   │   ├── KeypadGrid.vue         # Calculator keypad layout
│   │   └── CalculatorShell.vue    # Main calculator shell
│   ├── composables/
│   │   └── useCalculator.ts       # Calculator state & logic
│   ├── lib/
│   │   └── evaluator/
│   │       ├── types.ts           # Type definitions
│   │       ├── functions.ts       # Math functions
│   │       ├── tokenize.ts        # Tokenizer
│   │       ├── toRpn.ts          # Shunting Yard algorithm
│   │       ├── evalRpn.ts        # RPN evaluator
│   │       └── index.ts          # Public API
│   ├── App.vue
│   └── main.ts
├── tests/
│   └── evaluator.test.ts         # Comprehensive test suite
├── vite.config.ts
├── package.json
└── README.md
```

### Custom Evaluator

The calculator uses a **custom mathematical expression evaluator** built from scratch:

1. **Tokenizer** ([tokenize.ts](src/lib/evaluator/tokenize.ts))
   - Converts input string into tokens
   - Handles numbers, operators, functions, constants
   - Supports function names with digits (e.g., `pow10`, `log10`)
   - Detects unary minus vs. binary minus

2. **Shunting Yard Algorithm** ([toRpn.ts](src/lib/evaluator/toRpn.ts))
   - Converts infix notation to Reverse Polish Notation (RPN)
   - Respects operator precedence and associativity
   - Handles parentheses and function calls

3. **RPN Evaluator** ([evalRpn.ts](src/lib/evaluator/evalRpn.ts))
   - Evaluates RPN tokens using a stack
   - Executes operators and functions
   - Handles angle mode (DEG/RAD) for trig functions

4. **Math Functions** ([functions.ts](src/lib/evaluator/functions.ts))
   - Implements all calculator functions
   - Angle conversion for trigonometry
   - Domain checking and error handling

## Testing

The project includes a comprehensive test suite with **57 tests** covering:

- Basic arithmetic operations
- Operator precedence
- Power operator right-associativity
- Constants (π, e)
- All mathematical functions (abs, sqrt, trig, hyperbolic, etc.)
- Angle mode conversions (DEG/RAD)
- Error handling (division by zero, domain errors, etc.)
- Complex nested expressions

### Run Tests

```bash
npm test           # Run all tests
npm run test:ui    # Run tests with UI
```

## Development

### Prerequisites

- Node.js 18+ and npm

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

### Development Server

```bash
npm run dev
```

The app will be available at `http://localhost:5173`

## Deployment to GitHub Pages

### Step 1: Configure `vite.config.ts`

The `base` path is already set to `'./'` for relative paths (configured in this project).

If you want to use a specific repository name as base:

```ts
export default defineConfig({
  base: '/calculator-vue/', // Replace with your repo name
  plugins: [vue()],
})
```

### Step 2: Build the Project

```bash
npm run build
```

This creates a `dist/` folder with the production build.

### Step 3: Deploy to GitHub Pages

#### Option A: Manual Deployment

```bash
# Build the project
npm run build

# Navigate to the dist folder
cd dist

# Initialize git and push to gh-pages branch
git init
git add -A
git commit -m 'Deploy'
git push -f git@github.com:USERNAME/calculator-vue.git main:gh-pages

# Go back
cd ..
```

#### Option B: Using gh-pages package

```bash
# Install gh-pages
npm install --save-dev gh-pages

# Add deployment script to package.json
"scripts": {
  "deploy": "npm run build && gh-pages -d dist"
}

# Deploy
npm run deploy
```

#### Option C: GitHub Actions (Recommended)

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches:
      - main

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3

      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '18'

      - name: Install dependencies
        run: npm ci

      - name: Build
        run: npm run build

      - name: Deploy to GitHub Pages
        uses: JamesIves/github-pages-deploy-action@v4
        with:
          folder: dist
          branch: gh-pages
```

### Step 4: Enable GitHub Pages

1. Go to your repository on GitHub
2. Navigate to Settings → Pages
3. Under "Source", select the `gh-pages` branch
4. Click Save

Your calculator will be available at: `https://USERNAME.github.io/calculator-vue/`

## Edge Cases & Error Handling

The calculator handles various edge cases:

- **Division by zero**: Displays "Error"
- **Invalid expressions**: Shows "Error" with message
- **Unmatched parentheses**: Detected and reported
- **Function domain errors**:
  - `sqrt(-4)` → Error (negative square root)
  - `ln(0)` → Error (log of non-positive)
  - `tan(90°)` → Error (undefined tangent)
  - `fact(3.5)` → Error (factorial of non-integer)
  - `asin(2)` → Error (inverse trig domain)
- **Display overflow**: Automatically switches to scientific notation
- **Very large numbers**: Limited to display precision

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## License

MIT License - feel free to use this project for learning and portfolio purposes.

## Acknowledgments

- Inspired by the Casio fx-991EX scientific calculator
- Built as a portfolio project demonstrating Vue 3, TypeScript, and algorithm implementation

---

**Built with ❤️ using Vue 3 + TypeScript**
