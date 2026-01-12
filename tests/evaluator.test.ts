import { describe, it, expect } from 'vitest';
import { evaluate, CalculatorError } from '../src/lib/evaluator';

describe('Evaluator', () => {
  describe('Basic arithmetic', () => {
    it('should evaluate simple addition', () => {
      expect(evaluate('2+3')).toBe(5);
    });

    it('should evaluate simple subtraction', () => {
      expect(evaluate('5-3')).toBe(2);
    });

    it('should evaluate simple multiplication', () => {
      expect(evaluate('4*3')).toBe(12);
    });

    it('should evaluate simple division', () => {
      expect(evaluate('12/4')).toBe(3);
    });

    it('should handle operator precedence', () => {
      expect(evaluate('2+3*4')).toBe(14);
    });

    it('should handle parentheses', () => {
      expect(evaluate('(2+3)*4')).toBe(20);
    });

    it('should handle nested parentheses', () => {
      expect(evaluate('((2+3)*4)/2')).toBe(10);
    });

    it('should handle decimal numbers', () => {
      expect(evaluate('2.5+3.5')).toBe(6);
    });

    it('should handle negative numbers with unary minus', () => {
      expect(evaluate('-5')).toBe(-5);
      expect(evaluate('2*-3')).toBe(-6);
      expect(evaluate('2+(-3)')).toBe(-1);
    });
  });

  describe('Power operator', () => {
    it('should evaluate simple power', () => {
      expect(evaluate('2^3')).toBe(8);
    });

    it('should handle right associativity', () => {
      // 2^3^2 should be 2^(3^2) = 2^9 = 512
      expect(evaluate('2^3^2')).toBe(512);
    });

    it('should handle power with parentheses', () => {
      expect(evaluate('(2^3)^2')).toBe(64);
    });
  });

  describe('Percent operator', () => {
    it('should convert percent to decimal', () => {
      expect(evaluate('50%')).toBeCloseTo(0.5, 5);
    });

    it('should handle percent in expressions', () => {
      expect(evaluate('100+20%')).toBeCloseTo(100.2, 5);
    });
  });

  describe('Constants', () => {
    it('should evaluate pi constant', () => {
      expect(evaluate('π')).toBeCloseTo(Math.PI, 10);
      expect(evaluate('pi')).toBeCloseTo(Math.PI, 10);
    });

    it('should evaluate e constant', () => {
      expect(evaluate('e')).toBeCloseTo(Math.E, 10);
    });

    it('should use constants in expressions', () => {
      expect(evaluate('2*π')).toBeCloseTo(2 * Math.PI, 10);
    });
  });

  describe('Functions', () => {
    it('should evaluate abs function', () => {
      expect(evaluate('abs(-5)')).toBe(5);
      expect(evaluate('abs(5)')).toBe(5);
    });

    it('should evaluate square function', () => {
      expect(evaluate('square(5)')).toBe(25);
    });

    it('should evaluate sqrt function', () => {
      expect(evaluate('sqrt(16)')).toBe(4);
      expect(evaluate('sqrt(2)')).toBeCloseTo(Math.sqrt(2), 10);
    });

    it('should evaluate factorial', () => {
      expect(evaluate('fact(5)')).toBe(120);
      expect(evaluate('fact(0)')).toBe(1);
      expect(evaluate('fact(3)')).toBe(6);
    });

    it('should evaluate pow10', () => {
      expect(evaluate('pow10(2)')).toBe(100);
      expect(evaluate('pow10(3)')).toBe(1000);
    });

    it('should evaluate exp', () => {
      expect(evaluate('exp(0)')).toBe(1);
      expect(evaluate('exp(1)')).toBeCloseTo(Math.E, 10);
    });

    it('should evaluate ln', () => {
      expect(evaluate('ln(e)')).toBeCloseTo(1, 10);
      expect(evaluate('ln(1)')).toBe(0);
    });

    it('should evaluate log10', () => {
      expect(evaluate('log10(100)')).toBe(2);
      expect(evaluate('log10(1000)')).toBe(3);
    });
  });

  describe('Trigonometric functions in DEG mode', () => {
    it('should evaluate sin in degrees', () => {
      expect(evaluate('sin(0)', 'DEG')).toBeCloseTo(0, 10);
      expect(evaluate('sin(30)', 'DEG')).toBeCloseTo(0.5, 10);
      expect(evaluate('sin(90)', 'DEG')).toBeCloseTo(1, 10);
    });

    it('should evaluate cos in degrees', () => {
      expect(evaluate('cos(0)', 'DEG')).toBeCloseTo(1, 10);
      expect(evaluate('cos(60)', 'DEG')).toBeCloseTo(0.5, 10);
      expect(evaluate('cos(90)', 'DEG')).toBeCloseTo(0, 10);
    });

    it('should evaluate tan in degrees', () => {
      expect(evaluate('tan(0)', 'DEG')).toBeCloseTo(0, 10);
      expect(evaluate('tan(45)', 'DEG')).toBeCloseTo(1, 10);
    });
  });

  describe('Trigonometric functions in RAD mode', () => {
    it('should evaluate sin in radians', () => {
      expect(evaluate('sin(0)', 'RAD')).toBeCloseTo(0, 10);
      expect(evaluate('sin(π/2)', 'RAD')).toBeCloseTo(1, 10);
    });

    it('should evaluate cos in radians', () => {
      expect(evaluate('cos(0)', 'RAD')).toBeCloseTo(1, 10);
      expect(evaluate('cos(π)', 'RAD')).toBeCloseTo(-1, 10);
    });

    it('should evaluate tan in radians', () => {
      expect(evaluate('tan(0)', 'RAD')).toBeCloseTo(0, 10);
      expect(evaluate('tan(π/4)', 'RAD')).toBeCloseTo(1, 10);
    });
  });

  describe('Inverse trigonometric functions', () => {
    it('should evaluate asin', () => {
      expect(evaluate('asin(0)', 'RAD')).toBeCloseTo(0, 10);
      expect(evaluate('asin(1)', 'RAD')).toBeCloseTo(Math.PI / 2, 10);
      expect(evaluate('asin(0.5)', 'DEG')).toBeCloseTo(30, 10);
    });

    it('should evaluate acos', () => {
      expect(evaluate('acos(1)', 'RAD')).toBeCloseTo(0, 10);
      expect(evaluate('acos(0)', 'RAD')).toBeCloseTo(Math.PI / 2, 10);
      expect(evaluate('acos(0.5)', 'DEG')).toBeCloseTo(60, 10);
    });

    it('should evaluate atan', () => {
      expect(evaluate('atan(0)', 'RAD')).toBeCloseTo(0, 10);
      expect(evaluate('atan(1)', 'DEG')).toBeCloseTo(45, 10);
    });
  });

  describe('Hyperbolic functions', () => {
    it('should evaluate sinh', () => {
      expect(evaluate('sinh(0)')).toBe(0);
      expect(evaluate('sinh(1)')).toBeCloseTo(Math.sinh(1), 10);
    });

    it('should evaluate cosh', () => {
      expect(evaluate('cosh(0)')).toBe(1);
      expect(evaluate('cosh(1)')).toBeCloseTo(Math.cosh(1), 10);
    });

    it('should evaluate tanh', () => {
      expect(evaluate('tanh(0)')).toBe(0);
      expect(evaluate('tanh(1)')).toBeCloseTo(Math.tanh(1), 10);
    });

    it('should evaluate asinh', () => {
      expect(evaluate('asinh(0)')).toBe(0);
      expect(evaluate('asinh(1)')).toBeCloseTo(Math.asinh(1), 10);
    });

    it('should evaluate acosh', () => {
      expect(evaluate('acosh(1)')).toBe(0);
      expect(evaluate('acosh(2)')).toBeCloseTo(Math.acosh(2), 10);
    });

    it('should evaluate atanh', () => {
      expect(evaluate('atanh(0)')).toBe(0);
      expect(evaluate('atanh(0.5)')).toBeCloseTo(Math.atanh(0.5), 10);
    });
  });

  describe('Error handling', () => {
    it('should throw error for division by zero', () => {
      expect(() => evaluate('5/0')).toThrow(CalculatorError);
      expect(() => evaluate('5/0')).toThrow('Division by zero');
    });

    it('should throw error for mismatched parentheses', () => {
      expect(() => evaluate('(2+3')).toThrow(CalculatorError);
      expect(() => evaluate('2+3)')).toThrow(CalculatorError);
      expect(() => evaluate('((2+3)')).toThrow(CalculatorError);
    });

    it('should throw error for invalid tokens', () => {
      expect(() => evaluate('2+&3')).toThrow(CalculatorError);
    });

    it('should throw error for factorial of non-integer', () => {
      expect(() => evaluate('fact(3.5)')).toThrow(CalculatorError);
    });

    it('should throw error for factorial of negative', () => {
      expect(() => evaluate('fact(-5)')).toThrow(CalculatorError);
    });

    it('should throw error for sqrt of negative', () => {
      expect(() => evaluate('sqrt(-4)')).toThrow(CalculatorError);
    });

    it('should throw error for ln of non-positive', () => {
      expect(() => evaluate('ln(0)')).toThrow(CalculatorError);
      expect(() => evaluate('ln(-5)')).toThrow(CalculatorError);
    });

    it('should throw error for tan(90°)', () => {
      expect(() => evaluate('tan(90)', 'DEG')).toThrow(CalculatorError);
    });

    it('should throw error for inverse trig domain errors', () => {
      expect(() => evaluate('asin(2)')).toThrow(CalculatorError);
      expect(() => evaluate('acos(2)')).toThrow(CalculatorError);
    });

    it('should throw error for acosh domain error', () => {
      expect(() => evaluate('acosh(0.5)')).toThrow(CalculatorError);
    });

    it('should throw error for atanh domain error', () => {
      expect(() => evaluate('atanh(1)')).toThrow(CalculatorError);
      expect(() => evaluate('atanh(-1)')).toThrow(CalculatorError);
    });

    it('should throw error for unknown function', () => {
      expect(() => evaluate('foo(5)')).toThrow(CalculatorError);
    });

    it('should throw error for empty expression', () => {
      expect(() => evaluate('')).toThrow(CalculatorError);
    });
  });

  describe('Complex expressions', () => {
    it('should handle complex nested expressions', () => {
      expect(evaluate('2^3+4*5-(6/2)')).toBe(8 + 20 - 3);
    });

    it('should handle functions in complex expressions', () => {
      expect(evaluate('sin(30)+cos(60)', 'DEG')).toBeCloseTo(1, 10);
    });

    it('should handle multiple functions', () => {
      expect(evaluate('abs(-5)+sqrt(16)')).toBe(9);
    });

    it('should handle nested functions', () => {
      expect(evaluate('sqrt(abs(-16))')).toBe(4);
    });
  });
});
