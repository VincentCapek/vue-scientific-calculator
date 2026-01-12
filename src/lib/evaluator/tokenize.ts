import type { Token } from './types';
import { PRECEDENCE, CalculatorError } from './types';
import { mathFunctions } from './functions';

// Constants
const CONSTANTS: Record<string, number> = {
  π: Math.PI,
  pi: Math.PI,
  e: Math.E,
};

// Normalize operators
function normalizeOperator(op: string): string {
  const map: Record<string, string> = {
    '×': '*',
    '÷': '/',
    '−': '-',
  };
  return map[op] || op;
}

export function tokenize(expression: string): Token[] {
  const tokens: Token[] = [];
  let i = 0;
  const expr = expression.trim();

  while (i < expr.length) {
    const char = expr[i]!;

    // Skip whitespace
    if (/\s/.test(char)) {
      i++;
      continue;
    }

    // Numbers (including decimals)
    if (/\d/.test(char) || (char === '.' && /\d/.test(expr[i + 1] ?? ''))) {
      let num = '';
      let hasDecimal = false;

      while (i < expr.length) {
        const c = expr[i]!;
        if (/\d/.test(c)) {
          num += c;
          i++;
        } else if (c === '.' && !hasDecimal) {
          num += c;
          hasDecimal = true;
          i++;
        } else {
          break;
        }
      }

      tokens.push({ type: 'NUMBER', value: num });
      continue;
    }

    // Parentheses
    if (char === '(') {
      tokens.push({ type: 'LPAREN', value: '(' });
      i++;
      continue;
    }

    if (char === ')') {
      tokens.push({ type: 'RPAREN', value: ')' });
      i++;
      continue;
    }

    // Operators
    if (['+', '-', '*', '/', '^', '%', '×', '÷', '−'].includes(char)) {
      const op = normalizeOperator(char);

      // Check for unary minus
      const lastToken = tokens[tokens.length - 1];
      const isUnary =
        op === '-' &&
        (tokens.length === 0 ||
          lastToken?.type === 'OPERATOR' ||
          lastToken?.type === 'LPAREN');

      if (isUnary) {
        tokens.push({
          type: 'OPERATOR',
          value: 'unary-',
          precedence: PRECEDENCE['unary-'],
          rightAssociative: true,
        });
      } else {
        tokens.push({
          type: 'OPERATOR',
          value: op,
          precedence: PRECEDENCE[op as keyof typeof PRECEDENCE],
          rightAssociative: op === '^',
        });
      }
      i++;
      continue;
    }

    // Functions and constants (alphabetic, including function names with digits like pow10, log10)
    if (/[a-zA-Z]/.test(char) || char === 'π') {
      let name = '';

      if (char === 'π') {
        name = 'π';
        i++;
      } else {
        // Read alphabetic characters
        while (i < expr.length && /[a-zA-Z]/.test(expr[i]!)) {
          name += expr[i]!;
          i++;
        }
        // For specific functions, also read following digits (e.g., pow10, log10)
        const lowerName = name.toLowerCase();
        if (['pow', 'log'].includes(lowerName) && i < expr.length && /\d/.test(expr[i]!)) {
          while (i < expr.length && /\d/.test(expr[i]!)) {
            name += expr[i]!;
            i++;
          }
        }
      }

      const lowerName = name.toLowerCase();

      // Check if it's a constant
      if (CONSTANTS[lowerName] !== undefined) {
        tokens.push({ type: 'CONSTANT', value: String(CONSTANTS[lowerName]) });
        continue;
      }

      // Check if it's a function
      if (mathFunctions[lowerName as keyof typeof mathFunctions]) {
        tokens.push({ type: 'FUNCTION', value: lowerName });
        continue;
      }

      throw new CalculatorError(`Unknown function or constant: ${name}`);
    }

    throw new CalculatorError(`Invalid character: ${char}`);
  }

  return tokens;
}
