import type { Token, AngleMode } from './types';
import { CalculatorError } from './types';
import type { MathFunctionName } from './functions';
import { mathFunctions } from './functions';

/**
 * Evaluate RPN (Reverse Polish Notation) tokens
 */
export function evalRpn(tokens: Token[], angleMode: AngleMode = 'DEG'): number {
  const stack: number[] = [];

  for (const token of tokens) {
    switch (token.type) {
      case 'NUMBER':
      case 'CONSTANT': {
        const value = parseFloat(token.value);
        if (isNaN(value)) {
          throw new CalculatorError(`Invalid number: ${token.value}`);
        }
        stack.push(value);
        break;
      }

      case 'OPERATOR': {
        if (token.value === 'unary-') {
          // Unary minus
          if (stack.length < 1) {
            throw new CalculatorError('Insufficient operands for unary -');
          }
          const operand = stack.pop()!;
          stack.push(-operand);
        } else if (token.value === '%') {
          // Percent: x% = x/100 (unary postfix operator)
          if (stack.length < 1) {
            throw new CalculatorError('Insufficient operands for %');
          }
          const operand = stack.pop()!;
          const result = operand / 100;
          if (!isFinite(result)) {
            throw new CalculatorError('Math error (overflow or undefined)');
          }
          stack.push(result);
        } else {
          // Binary operators
          if (stack.length < 2) {
            throw new CalculatorError(`Insufficient operands for ${token.value}`);
          }
          const b = stack.pop()!;
          const a = stack.pop()!;

          let result: number;
          switch (token.value) {
            case '+':
              result = a + b;
              break;
            case '-':
              result = a - b;
              break;
            case '*':
              result = a * b;
              break;
            case '/':
              if (b === 0) {
                throw new CalculatorError('Division by zero');
              }
              result = a / b;
              break;
            case '^':
              result = Math.pow(a, b);
              break;
            default:
              throw new CalculatorError(`Unknown operator: ${token.value}`);
          }

          if (!isFinite(result)) {
            throw new CalculatorError('Math error (overflow or undefined)');
          }

          stack.push(result);
        }
        break;
      }

      case 'FUNCTION': {
        if (stack.length < 1) {
          throw new CalculatorError(`Insufficient operands for ${token.value}`);
        }
        const arg = stack.pop()!;
        const funcName = token.value as MathFunctionName;
        const func = mathFunctions[funcName];

        if (!func) {
          throw new CalculatorError(`Unknown function: ${token.value}`);
        }

        try {
          let result: number;
          // Functions that need angle mode
          if (['sin', 'cos', 'tan', 'asin', 'acos', 'atan'].includes(funcName)) {
            result = (func as (x: number, mode: AngleMode) => number)(arg, angleMode);
          } else {
            result = (func as (x: number) => number)(arg);
          }

          if (!isFinite(result)) {
            throw new CalculatorError('Math error (overflow or undefined)');
          }

          stack.push(result);
        } catch (err) {
          if (err instanceof CalculatorError) {
            throw err;
          }
          throw new CalculatorError(`Error in ${token.value}: ${err}`);
        }
        break;
      }

      default:
        throw new CalculatorError(`Unexpected token type: ${token.type}`);
    }
  }

  if (stack.length !== 1) {
    throw new CalculatorError('Invalid expression');
  }

  return stack[0];
}
