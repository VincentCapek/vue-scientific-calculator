import type { AngleMode } from './types';
import { CalculatorError } from './types';

// Convert angle from degrees to radians
export function toRadians(degrees: number): number {
  return (degrees * Math.PI) / 180;
}

// Convert angle from radians to degrees
export function toDegrees(radians: number): number {
  return (radians * 180) / Math.PI;
}

// Factorial function (integers >= 0 only)
export function factorial(n: number): number {
  if (!Number.isInteger(n) || n < 0) {
    throw new CalculatorError('Factorial requires non-negative integer');
  }
  if (n > 170) {
    throw new CalculatorError('Factorial overflow');
  }
  let result = 1;
  for (let i = 2; i <= n; i++) {
    result *= i;
  }
  return result;
}

// Math functions with angle mode support
export const mathFunctions = {
  // Basic functions
  abs: (x: number) => Math.abs(x),
  sqrt: (x: number) => {
    if (x < 0) throw new CalculatorError('Square root of negative number');
    return Math.sqrt(x);
  },
  square: (x: number) => x * x,
  pow10: (x: number) => Math.pow(10, x),
  exp: (x: number) => Math.exp(x),
  ln: (x: number) => {
    if (x <= 0) throw new CalculatorError('Logarithm of non-positive number');
    return Math.log(x);
  },
  log10: (x: number) => {
    if (x <= 0) throw new CalculatorError('Logarithm of non-positive number');
    return Math.log10(x);
  },
  fact: factorial,

  // Trigonometric functions (with angle mode)
  sin: (x: number, mode: AngleMode = 'RAD') => {
    const rad = mode === 'DEG' ? toRadians(x) : x;
    return Math.sin(rad);
  },
  cos: (x: number, mode: AngleMode = 'RAD') => {
    const rad = mode === 'DEG' ? toRadians(x) : x;
    return Math.cos(rad);
  },
  tan: (x: number, mode: AngleMode = 'RAD') => {
    const rad = mode === 'DEG' ? toRadians(x) : x;
    const result = Math.tan(rad);
    // Check for tan(90°) and similar cases where result is extremely large or infinite
    if (!isFinite(result) || Math.abs(result) > 1e15) {
      throw new CalculatorError('Math error (tan undefined)');
    }
    return result;
  },

  // Inverse trigonometric functions
  asin: (x: number, mode: AngleMode = 'RAD') => {
    if (x < -1 || x > 1) throw new CalculatorError('Inverse trig domain error');
    const rad = Math.asin(x);
    return mode === 'DEG' ? toDegrees(rad) : rad;
  },
  acos: (x: number, mode: AngleMode = 'RAD') => {
    if (x < -1 || x > 1) throw new CalculatorError('Inverse trig domain error');
    const rad = Math.acos(x);
    return mode === 'DEG' ? toDegrees(rad) : rad;
  },
  atan: (x: number, mode: AngleMode = 'RAD') => {
    const rad = Math.atan(x);
    return mode === 'DEG' ? toDegrees(rad) : rad;
  },

  // Hyperbolic functions
  sinh: (x: number) => Math.sinh(x),
  cosh: (x: number) => Math.cosh(x),
  tanh: (x: number) => Math.tanh(x),

  // Inverse hyperbolic functions
  asinh: (x: number) => Math.asinh(x),
  acosh: (x: number) => {
    if (x < 1) throw new CalculatorError('acosh domain error (x < 1)');
    return Math.acosh(x);
  },
  atanh: (x: number) => {
    if (x <= -1 || x >= 1) throw new CalculatorError('atanh domain error');
    return Math.atanh(x);
  },
};

export type MathFunctionName = keyof typeof mathFunctions;
